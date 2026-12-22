'use client'

import { useId, useRef, useState, type ReactNode } from 'react'
import { addImage, previewOf } from './api'
import { BLOCKS, type Errors, type Field, type Item } from './schema'

export const inputCls =
  'w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-[15px] text-ink outline-none transition-colors placeholder:text-neutral-400 focus:border-brand focus:ring-3 focus:ring-brand/15 aria-invalid:border-[#dc2626]'
const smallBtn =
  'rounded-md px-2 py-1 text-[13px] font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-ink disabled:pointer-events-none disabled:opacity-30'

type Props = { field: Field; value: unknown; onChange: (v: unknown) => void; errors: Errors; at: string }

function Label({ field, id, error, children }: { field: Field; id?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[14px] font-medium">
        {field.label}
        {!field.required && field.type !== 'bool' && <span className="font-normal text-neutral-500"> (optional)</span>}
      </label>
      {children}
      {error ? (
        <p data-error className="mt-1.5 text-[13px] font-medium text-[#dc2626] dark:text-[#f87171]">{error}</p>
      ) : (
        field.help && <p className="mt-1.5 text-[13px] text-neutral-500">{field.help}</p>
      )}
    </div>
  )
}

/** Every field of an entry, two to a row where they're marked as halves. */
export function FieldGrid({ fields, value, onChange, errors, at = '' }: { fields: Field[]; value: Item; onChange: (v: Item) => void; errors: Errors; at?: string }) {
  return (
    <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
      {fields.map((f) => (
        <div key={f.key} className={f.half ? '' : 'sm:col-span-2'}>
          {f.type === 'table' ? (
            <TableField value={value} onChange={onChange} error={errors[at + f.key]} />
          ) : (
            <FieldInput field={f} value={value[f.key]} onChange={(v) => onChange({ ...value, [f.key]: v })} errors={errors} at={at + f.key} />
          )}
        </div>
      ))}
    </div>
  )
}

function FieldInput({ field: f, value, onChange, errors, at }: Props) {
  const id = useId()
  const error = errors[at]
  const str = typeof value === 'string' ? value : ''
  const common = { id, 'aria-invalid': error ? true : undefined }

  if (f.type === 'list') return <ListField field={f} value={value} onChange={onChange} errors={errors} at={at} />
  if (f.type === 'blocks') return <BlocksField field={f} value={value} onChange={onChange} errors={errors} at={at} />
  if (f.type === 'group')
    return (
      <fieldset className="min-w-0 rounded-xl border border-neutral-200 p-4">
        <legend className="px-1.5 text-[14px] font-medium">{f.label}</legend>
        <FieldGrid fields={f.fields!} value={(value as Item) ?? {}} onChange={onChange} errors={errors} at={`${at}.`} />
      </fieldset>
    )
  if (f.type === 'bool')
    return (
      <label className="flex items-center gap-2.5 text-[15px]">
        <input type="checkbox" checked={value === true} onChange={(e) => onChange(e.target.checked)} className="size-4 accent-brand" />
        {f.label}
      </label>
    )

  let control: ReactNode
  if (f.type === 'area' || f.type === 'rich')
    control = <textarea {...common} rows={3} value={str} onChange={(e) => onChange(e.target.value)} className={`${inputCls} [field-sizing:content] min-h-[84px] leading-relaxed`} />
  else if (f.type === 'lines')
    control = (
      <textarea
        {...common}
        rows={4}
        value={Array.isArray(value) ? value.join('\n') : ''}
        onChange={(e) => onChange(e.target.value === '' ? [] : e.target.value.split('\n'))}
        className={`${inputCls} [field-sizing:content] min-h-[84px] leading-relaxed`}
      />
    )
  else if (f.type === 'select')
    control = (
      <select
        {...common}
        value={value === undefined ? '' : String(value)}
        onChange={(e) => onChange(f.options!.find((o) => String(o.value) === e.target.value)?.value)}
        className={`${inputCls} h-[46px]`}
      >
        {value === undefined && <option value="">Choose…</option>}
        {f.options!.map((o) => (
          <option key={o.value} value={String(o.value)}>
            {o.label}
          </option>
        ))}
      </select>
    )
  else if (f.type === 'color')
    control = (
      <div className="flex gap-2">
        <input type="color" aria-label={`Pick: ${f.label}`} value={/^#[0-9a-f]{6}$/i.test(str) ? str : '#000000'} onChange={(e) => onChange(e.target.value)} className="h-[46px] w-14 shrink-0 cursor-pointer rounded-lg border border-neutral-300 bg-white p-1" />
        <input {...common} value={str} onChange={(e) => onChange(e.target.value)} className={`${inputCls} font-mono`} />
      </div>
    )
  else if (f.type === 'image') control = <ImageField id={id} label={f.label} value={str} onChange={onChange} removable={!f.required} />
  else
    control = (
      <input
        {...common}
        type={f.type === 'date' ? 'date' : f.type === 'url' ? 'url' : 'text'}
        value={str}
        placeholder={f.type === 'url' ? 'https://' : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputCls} ${f.type === 'slug' ? 'font-mono text-[14px]' : ''}`}
      />
    )
  return (
    <Label field={f} id={id} error={error}>
      {control}
    </Label>
  )
}

export function ImageField({ id, label, value, onChange, removable }: { id?: string; label: string; value: string; onChange: (src: string) => void; removable?: boolean }) {
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')
  const choose = async (file?: File) => {
    if (!file) return
    setBusy(true)
    setProblem('')
    try {
      onChange(await addImage(file))
    } catch (e) {
      setProblem((e as Error).message)
    }
    setBusy(false)
  }
  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault()
        choose(e.dataTransfer.files[0])
      }}
      className="rounded-lg border border-dashed border-neutral-300 p-3"
    >
      <div className="flex items-center gap-4">
        <div className="grid h-20 w-28 shrink-0 place-items-center overflow-hidden rounded-md bg-[repeating-conic-gradient(#e5e5e5_0_25%,#fafafa_0_50%)] bg-[length:16px_16px]">
          {value && <img src={previewOf(value)} alt="" className="max-h-20 max-w-28 object-contain" />}
        </div>
        <div className="min-w-0">
          <button type="button" disabled={busy} onClick={() => input.current?.click()} className="rounded-lg border border-neutral-300 px-3.5 py-2 text-[14px] font-medium transition-colors hover:border-brand hover:text-brand disabled:opacity-50">
            {busy ? 'Preparing…' : value ? 'Replace image' : 'Choose image'}
          </button>
          {removable && value && (
            <button type="button" onClick={() => onChange('')} className={`${smallBtn} ml-2`}>
              Remove
            </button>
          )}
          <p className="mt-1.5 truncate text-[13px] text-neutral-500">{value ? value.split('/').pop() : 'or drop one here'}</p>
        </div>
      </div>
      {problem && <p className="mt-2 text-[13px] font-medium text-[#dc2626] dark:text-[#f87171]">{problem}</p>}
      <input
        ref={input}
        id={id}
        type="file"
        aria-label={label}
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => {
          choose(e.target.files?.[0])
          e.target.value = ''
        }}
      />
    </div>
  )
}

/** Up, down and remove, for anything in a list. */
function RowTools({ i, count, name, move, remove }: { i: number; count: number; name: string; move: (to: number) => void; remove: () => void }) {
  return (
    <div className="flex shrink-0 items-center">
      <button type="button" disabled={i === 0} onClick={() => move(i - 1)} aria-label={`Move ${name} up`} className={smallBtn}>
        ↑
      </button>
      <button type="button" disabled={i === count - 1} onClick={() => move(i + 1)} aria-label={`Move ${name} down`} className={smallBtn}>
        ↓
      </button>
      <button type="button" onClick={remove} aria-label={`Remove ${name}`} className={`${smallBtn} hover:text-[#dc2626]`}>
        Remove
      </button>
    </div>
  )
}

export function moveItem<T>(list: T[], from: number, to: number) {
  const next = [...list]
  next.splice(to, 0, ...next.splice(from, 1))
  return next
}

function ListField({ field: f, value, onChange, errors, at }: Props) {
  const list = (Array.isArray(value) ? value : []) as Item[]
  const item = f.item!
  return (
    <Label field={f} error={errors[at]}>
      <div className="space-y-3">
        {list.map((x, i) => (
          <div key={i} className="rounded-xl border border-neutral-200 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[13px] font-medium text-neutral-500 first-letter:uppercase">
                {item} {i + 1}
              </span>
              <RowTools i={i} count={list.length} name={`${item} ${i + 1}`} move={(to) => onChange(moveItem(list, i, to))} remove={() => onChange(list.filter((_, n) => n !== i))} />
            </div>
            <FieldGrid fields={f.fields!} value={x} onChange={(v) => onChange(list.map((o, n) => (n === i ? v : o)))} errors={errors} at={`${at}.${i}.`} />
          </div>
        ))}
        <button type="button" onClick={() => onChange([...list, {}])} className="rounded-lg border border-neutral-300 px-3.5 py-2 text-[14px] font-medium transition-colors hover:border-brand hover:text-brand">
          Add {item}
        </button>
      </div>
    </Label>
  )
}

/* ---------- The body of a post ---------- */

function AddBlock({ onAdd, quiet }: { onAdd: (b: Item) => void; quiet?: boolean }) {
  return (
    <select
      aria-label="Add a section"
      value=""
      onChange={(e) => onAdd(structuredClone(BLOCKS[e.target.value].empty))}
      className={
        quiet
          ? 'h-7 cursor-pointer rounded-md bg-transparent px-1 text-[13px] text-neutral-500 outline-none hover:text-brand focus-visible:ring-2 focus-visible:ring-brand'
          : `${inputCls} h-[46px] cursor-pointer font-medium`
      }
    >
      <option value="">{quiet ? '+ Insert here' : '+ Add a section…'}</option>
      {Object.entries(BLOCKS).map(([k, b]) => (
        <option key={k} value={k}>
          {b.label}
        </option>
      ))}
    </select>
  )
}

function BlocksField({ field: f, value, onChange, errors, at }: Props) {
  const list = (Array.isArray(value) ? value : []) as Item[]
  const insert = (i: number, b: Item) => onChange([...list.slice(0, i), b, ...list.slice(i)])
  return (
    <Label field={f} error={errors[at]}>
      <div>
        {list.map((b, i) => {
          const kind = BLOCKS[b.t as string]
          return (
            <div key={i}>
              {i > 0 && (
                <div className="flex justify-center py-1">
                  <AddBlock quiet onAdd={(n) => insert(i, n)} />
                </div>
              )}
              <div className="rounded-xl border border-neutral-200 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[13px] font-medium text-neutral-500">{kind?.label ?? 'Unknown section'}</span>
                  <RowTools i={i} count={list.length} name={kind?.label ?? 'section'} move={(to) => onChange(moveItem(list, i, to))} remove={() => onChange(list.filter((_, n) => n !== i))} />
                </div>
                {errors[`${at}.${i}`] && <p data-error className="text-[13px] text-[#dc2626]">{errors[`${at}.${i}`]}</p>}
                {b.t === 'series' ? (
                  <p className="text-[14px] text-neutral-600">Shows links to every part of the Shipping Without a Shield series.</p>
                ) : (
                  kind && <FieldGrid fields={kind.fields} value={b} onChange={(v) => onChange(list.map((o, n) => (n === i ? v : o)))} errors={errors} at={`${at}.${i}.`} />
                )}
              </div>
            </div>
          )
        })}
        <div className="mt-4">
          <AddBlock onAdd={(b) => insert(list.length, b)} />
        </div>
      </div>
    </Label>
  )
}

function TableField({ value, onChange, error }: { value: Item; onChange: (v: Item) => void; error?: string }) {
  const head = value.head as string[]
  const rows = value.rows as string[][]
  const set = (h: string[], r: string[][]) => onChange({ ...value, head: h, rows: r })
  const cell = 'w-full min-w-[150px] rounded-md border border-neutral-300 bg-white px-2.5 py-2 text-[14px] outline-none focus:border-brand [field-sizing:content]'
  return (
    <div>
      <div className="overflow-x-auto pb-2">
        <table className="w-full border-separate border-spacing-1">
          <thead>
            <tr>
              {head.map((h, c) => (
                <th key={c} className="text-left align-top font-normal">
                  <input aria-label={`Title of column ${c + 1}`} placeholder={`Column ${c + 1}`} value={h} onChange={(e) => set(head.map((x, n) => (n === c ? e.target.value : x)), rows)} className={`${cell} font-medium`} />
                  {head.length > 1 && (
                    <button type="button" aria-label={`Remove column ${c + 1}`} onClick={() => set(head.filter((_, n) => n !== c), rows.map((r) => r.filter((_, n) => n !== c)))} className={smallBtn}>
                      Remove column
                    </button>
                  )}
                </th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((x, c) => (
                  <td key={c} className="align-top">
                    <textarea rows={1} aria-label={`Row ${i + 1}, column ${c + 1}`} value={x} onChange={(e) => set(head, rows.map((o, n) => (n === i ? o.map((y, m) => (m === c ? e.target.value : y)) : o)))} className={cell} />
                  </td>
                ))}
                <td className="align-top">
                  <button type="button" aria-label={`Remove row ${i + 1}`} onClick={() => set(head, rows.filter((_, n) => n !== i))} className={smallBtn}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button type="button" onClick={() => set(head, [...rows, head.map(() => '')])} className={smallBtn}>
        + Row
      </button>
      <button type="button" onClick={() => set([...head, ''], rows.map((r) => [...r, '']))} className={smallBtn}>
        + Column
      </button>
      {error && <p data-error className="mt-1.5 text-[13px] font-medium text-[#dc2626] dark:text-[#f87171]">{error}</p>}
    </div>
  )
}
