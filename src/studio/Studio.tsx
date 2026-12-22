'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArticleBody } from '../components/Article'
import ThemeToggle from '../components/ThemeToggle'
import { BrandMark } from '../components/ui'
import type { Block } from '../data/articles'
import { api, ApiError, previewOf, saveCollection, withPreviews, type Content } from './api'
import { FieldGrid, ImageField, inputCls, moveItem } from './Fields'
import { checkCollection, checkFields, COLLECTIONS, draftErrors, tidy, type Collection, type CollectionId, type Errors, type Item } from './schema'

const primary = 'rounded-lg bg-brand px-4 py-2.5 text-[15px] font-medium text-snow transition-colors hover:bg-brand-600 disabled:pointer-events-none disabled:opacity-50'
const secondary = 'rounded-lg border border-neutral-300 px-4 py-2.5 text-[15px] font-medium transition-colors hover:border-brand hover:text-brand disabled:pointer-events-none disabled:opacity-50'
const quiet = 'rounded-md px-2.5 py-1.5 text-[14px] font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-ink disabled:pointer-events-none disabled:opacity-30'

type ImageSlots = Record<string, { label: string; where: string; src: string }>
type Editing = { item: Item; /** Its address when opened; null for a new entry */ was: string | null }
type Notice = { text: string; bad?: boolean; href?: string }

const nameOf = (x: Item) => String(x.title || x.name || 'Untitled')
const toSlug = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f’'"]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70).replace(/-+$/, '')

export default function Studio() {
  const [state, setState] = useState<'loading' | 'setup' | 'out' | 'in'>('loading')
  const [content, setContent] = useState<Content | null>(null)
  const [problem, setProblem] = useState('')
  const [tab, setTab] = useState<CollectionId>('blog')
  const [editing, setEditing] = useState<Editing | null>(null)
  const [dirty, setDirty] = useState(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState<Notice | null>(null)

  const load = useCallback(async () => {
    setProblem('')
    try {
      setContent(await api<Content>('content'))
    } catch (e) {
      if ((e as ApiError).status === 401) setState('out')
      else setProblem((e as Error).message)
    }
  }, [])

  useEffect(() => {
    api<{ ready: boolean; signedIn: boolean }>('session')
      .then((s) => {
        setState(!s.ready ? 'setup' : s.signedIn ? 'in' : 'out')
        if (s.signedIn) load()
      })
      .catch((e) => {
        setProblem((e as Error).message)
        setState('setup')
      })
  }, [load])

  // Ask before closing the tab with unsaved work.
  useEffect(() => {
    if (!dirty) return
    const stop = (e: BeforeUnloadEvent) => e.preventDefault()
    addEventListener('beforeunload', stop)
    return () => removeEventListener('beforeunload', stop)
  }, [dirty])

  const leave = (then: () => void) => {
    if (dirty && !confirm('Leave without saving your changes?')) return
    setDirty(false)
    setEditing(null)
    setNotice(null)
    then()
  }

  /** Publishes a section. Returns true when it worked; anything typed stays put when it didn't. */
  const publish = async (id: CollectionId, data: unknown, message: string, done: Notice) => {
    const wrong = checkCollection(id, data, content![id].data)
    if (wrong) {
      setNotice({ text: wrong, bad: true })
      return false
    }
    setBusy(true)
    setNotice(null)
    try {
      const sha = await saveCollection(id, content![id].sha, data, message)
      setContent((c) => ({ ...c!, [id]: { sha, data } }))
      setDirty(false)
      setNotice(done)
      return true
    } catch (e) {
      if ((e as ApiError).status === 401) setState('out')
      setNotice({ text: (e as Error).message, bad: true })
      return false
    } finally {
      setBusy(false)
    }
  }

  if (state === 'loading') return <Centre>Opening the studio…</Centre>
  if (state === 'setup')
    return (
      <Centre>
        <h1 className="text-[22px] font-semibold text-ink">The studio isn’t connected yet</h1>
        <p className="mt-2">{problem || 'Finish the setup in Cloudflare, redeploy the site, then reload this page.'}</p>
      </Centre>
    )
  const login = state === 'out' && (
    <Login
      over={!!content}
      onDone={() => {
        setState('in')
        setNotice(null)
        if (!content) load()
      }}
    />
  )
  if (!content)
    return (
      login || (
        <Centre>
          {problem ? (
            <>
              <p role="alert">{problem}</p>
              <button type="button" onClick={load} className={`${secondary} mt-4`}>
                Try again
              </button>
            </>
          ) : (
            'Loading your content…'
          )}
        </Centre>
      )
    )

  const tabs: { id: CollectionId; label: string }[] = [...Object.values(COLLECTIONS).map((c) => ({ id: c.id, label: c.label })), { id: 'images', label: 'Site images' }]
  const c = tab === 'images' ? null : COLLECTIONS[tab]
  const list = c ? (content[c.id].data as Item[]) : []

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[230px_minmax(0,1fr)]">
      {login}
      <aside className="border-b border-neutral-200 bg-muted p-4 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:border-r lg:border-b-0">
        <div className="flex items-center gap-2.5 px-2 font-semibold">
          <BrandMark className="w-7" /> Studio
          <ThemeToggle className="ml-auto" />
        </div>
        <nav aria-label="Sections" className="mt-4 flex gap-1 overflow-x-auto lg:flex-col">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-current={tab === t.id ? 'page' : undefined}
              onClick={() => leave(() => setTab(t.id))}
              className="shrink-0 rounded-lg px-3 py-2 text-left text-[15px] font-medium text-neutral-600 transition-colors hover:bg-neutral-200/60 aria-[current]:bg-brand aria-[current]:text-snow"
            >
              {t.label}
            </button>
          ))}
        </nav>
        <div className="mt-3 flex gap-1 lg:mt-auto lg:flex-col lg:items-start">
          <a href="/" target="_blank" rel="noreferrer" className={quiet}>
            Open the website
          </a>
          <button
            type="button"
            className={quiet}
            onClick={() =>
              leave(async () => {
                await api('logout', {}).catch(() => {})
                setContent(null)
                setState('out')
              })
            }
          >
            Sign out
          </button>
        </div>
      </aside>

      <main className="mx-auto w-full max-w-[860px] px-4 py-8 sm:px-8">
        {notice && (
          <div
            role={notice.bad ? 'alert' : 'status'}
            className={`mb-6 flex items-start justify-between gap-4 rounded-xl border px-4 py-3 text-[15px] ${notice.bad ? 'border-[#dc2626]/40 bg-[#dc2626]/8' : 'border-[#16a34a]/40 bg-[#16a34a]/8'}`}
          >
            <p>
              {notice.text}{' '}
              {notice.href && (
                <a href={notice.href} target="_blank" rel="noreferrer" className="font-medium underline underline-offset-4">
                  Open the page
                </a>
              )}
            </p>
            <button type="button" onClick={() => setNotice(null)} className="shrink-0 text-[14px] font-medium text-neutral-600 hover:text-ink">
              Dismiss
            </button>
          </div>
        )}

        {!c ? (
          <Images
            key={content.images.sha}
            saved={content.images.data as ImageSlots}
            busy={busy}
            onDirty={setDirty}
            onSave={(data) => publish('images', data, 'Update site images', { text: 'Images saved. They’ll be on the site in about a minute.' })}
          />
        ) : editing ? (
          <Editor
            key={editing.was ?? 'new'}
            c={c}
            start={editing}
            others={list.filter((x) => x.slug !== editing.was)}
            busy={busy}
            onDirty={() => setDirty(true)}
            onBack={() => leave(() => {})}
            onSave={async (item) => {
              const old = editing.was
              let next = old === null ? [item, ...list] : list.map((x) => (x.slug === old ? item : x))
              // Only one post can lead the blog.
              if (item.featured) next = next.map((x) => (x !== item && x.featured ? { ...x, featured: undefined } : x))
              const ok = await publish(c.id, next, `${old === null ? 'Add' : 'Update'} ${c.one}: ${nameOf(item)}`, {
                text: item.draft ? 'Draft saved. It’s not on the site.' : 'Saved. It’ll be on the site in about a minute.',
                href: item.draft ? undefined : `${c.path}/${item.slug}`,
              })
              if (ok) setEditing(null)
              scrollTo({ top: 0 })
            }}
          />
        ) : (
          <>
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-[28px] font-semibold tracking-tight">{c.label}</h1>
              <button
                type="button"
                className={primary}
                onClick={() => {
                  setNotice(null)
                  setEditing({ item: c.empty(), was: null })
                }}
              >
                New {c.one}
              </button>
            </div>
            <ul className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
              {(c.ordered ? list : [...list].sort((a, b) => String(b.date).localeCompare(String(a.date)))).map((x, i) => (
                <li key={String(x.slug)} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3.5">
                  <button
                    type="button"
                    className="min-w-0 flex-1 basis-[260px] text-left hover:text-brand"
                    onClick={() => {
                      setNotice(null)
                      setEditing({ item: x, was: String(x.slug) })
                    }}
                  >
                    <span className="block font-medium">
                      {nameOf(x)}
                      {x.draft === true && <span className="ml-2 rounded-full bg-neutral-200 px-2 py-0.5 text-[12px] text-neutral-700">Draft</span>}
                      {x.featured === true && <span className="ml-2 rounded-full bg-brand-50 px-2 py-0.5 text-[12px] text-brand-700">Featured</span>}
                    </span>
                    <span className="mt-0.5 block truncate text-[14px] text-neutral-500">{String(c.ordered ? (x.tagline ?? x.title ?? '') : `${x.date} · ${x.category || 'No category'}`)}</span>
                  </button>
                  {c.ordered && (
                    <span>
                      {[-1, 1].map((d) => (
                        <button
                          key={d}
                          type="button"
                          disabled={busy || !list[i + d]}
                          aria-label={`Move ${nameOf(x)} ${d < 0 ? 'up' : 'down'}`}
                          className={quiet}
                          onClick={() => publish(c.id, moveItem(list, i, i + d), `Reorder ${c.label.toLowerCase()}`, { text: 'Order saved. It’ll be on the site in about a minute.' })}
                        >
                          {d < 0 ? '↑' : '↓'}
                        </button>
                      ))}
                    </span>
                  )}
                  <button
                    type="button"
                    disabled={busy}
                    aria-label={`Delete ${nameOf(x)}`}
                    className={`${quiet} hover:text-[#dc2626]`}
                    onClick={() => {
                      if (!confirm(`Delete “${nameOf(x)}” from the website?`)) return
                      publish(c.id, list.filter((o) => o !== x), `Delete ${c.one}: ${nameOf(x)}`, { text: `Deleted “${nameOf(x)}”. It’ll be gone from the site in about a minute.` })
                    }}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </div>
  )
}

function Centre({ children }: { children: ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center text-neutral-600">
      <div className="max-w-[420px]">{children}</div>
    </main>
  )
}

/** Sign in. Also shown on top of unsaved work if the session runs out, so nothing is lost. */
function Login({ over, onDone }: { over: boolean; onDone: () => void }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  return (
    <div className={`grid min-h-screen place-items-center px-6 ${over ? 'fixed inset-0 z-50 bg-black/60' : ''}`}>
      <form
        className="w-full max-w-[360px] rounded-2xl border border-neutral-200 bg-white p-7"
        onSubmit={async (e) => {
          e.preventDefault()
          setBusy(true)
          setError('')
          try {
            await api('login', { password })
            onDone()
          } catch (err) {
            setError((err as Error).message)
            setBusy(false)
          }
        }}
      >
        <BrandMark className="w-10" />
        <h1 className="mt-4 text-[22px] font-semibold">Studio</h1>
        {over && <p className="mt-1 text-[14px] text-neutral-600">You were signed out. Your unsaved work is still here.</p>}
        <input type="text" name="username" autoComplete="username" value="studio" readOnly hidden />
        <label htmlFor="studio-password" className="mt-5 mb-1.5 block text-[14px] font-medium">
          Password
        </label>
        <input id="studio-password" type="password" autoComplete="current-password" autoFocus required value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={error ? true : undefined} className={inputCls} />
        {error && (
          <p role="alert" className="mt-2 text-[14px] font-medium text-[#dc2626] dark:text-[#f87171]">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className={`${primary} mt-5 w-full`}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  )
}

function Editor({ c, start, others, busy, onDirty, onBack, onSave }: { c: Collection; start: Editing; others: Item[]; busy: boolean; onDirty: () => void; onBack: () => void; onSave: (item: Item) => void }) {
  const [item, setItem] = useState(start.item)
  const [errors, setErrors] = useState<Errors>({})
  const [preview, setPreview] = useState(false)
  const slugTouched = useRef(start.was !== null)
  const form = useRef<HTMLDivElement>(null)
  const isArticle = c.id === 'blog' || c.id === 'security'
  // Series articles share the series artwork, so their own cover fields do nothing.
  const fields = item.series ? c.fields.filter((f) => f.key !== 'image' && f.key !== 'cover') : c.fields

  const change = (next: Item) => {
    if (next.slug !== item.slug) slugTouched.current = true
    const title = next.title && isArticle ? next.title : next.name
    if (!slugTouched.current && title) next = { ...next, slug: toSlug(String(title)) }
    setItem(next)
    // Once problems are showing, clear each one as it's fixed.
    if (Object.keys(errors).length) {
      const now = checkFields(c.fields, tidy(c.fields, next))
      setErrors(Object.fromEntries(Object.keys(errors).flatMap((k) => (now[k] ? [[k, now[k]]] : []))))
    }
    onDirty()
  }

  const save = (draft: boolean) => {
    const out = tidy(c.fields, item)
    if (draft) out.draft = true
    else delete out.draft
    const found = draft ? draftErrors(out) : checkFields(c.fields, out)
    if (!found.slug && others.some((x) => x.slug === out.slug)) found.slug = 'Something else already uses this address.'
    setErrors(found)
    setPreview(false)
    if (Object.keys(found).length) {
      requestAnimationFrame(() => form.current?.querySelector('[data-error]')?.scrollIntoView({ block: 'center', behavior: 'smooth' }))
      return
    }
    onSave(out)
  }

  const wasLive = start.was !== null && !start.item.draft
  const count = Object.keys(errors).length
  return (
    <div>
      <button type="button" onClick={onBack} className={`${quiet} -ml-2.5`}>
        ← {c.label}
      </button>
      <div className="mt-2 mb-7 flex items-center justify-between gap-4">
        <h1 className="text-[28px] leading-tight font-semibold tracking-tight">{start.was === null ? `New ${c.one}` : nameOf(start.item)}</h1>
        {isArticle && (
          <button type="button" aria-pressed={preview} onClick={() => setPreview(!preview)} className={`${secondary} shrink-0`}>
            {preview ? 'Back to editing' : 'Preview'}
          </button>
        )}
      </div>

      {preview ? (
        <article className="pb-10">
          {!item.series && typeof item.image === 'string' && item.image && <img src={previewOf(item.image)} alt="" className="mb-8 w-full rounded-2xl" />}
          <h2 className="text-[32px] leading-tight font-semibold tracking-tight">{nameOf(item)}</h2>
          <p className="mt-4 mb-8 text-[18px] text-neutral-600">{String(item.excerpt ?? '')}</p>
          <ArticleBody blocks={withPreviews(item.blocks as Item[]) as unknown as Block[]} />
        </article>
      ) : (
        <div ref={form}>
          <FieldGrid fields={fields} value={item} onChange={change} errors={errors} />
        </div>
      )}

      <div className="sticky bottom-0 -mx-4 mt-8 flex flex-wrap items-center gap-3 border-t border-neutral-200 bg-white px-4 py-4 sm:-mx-8 sm:px-8">
        <button type="button" disabled={busy} onClick={() => save(false)} className={primary}>
          {busy ? 'Saving…' : wasLive ? 'Save changes' : 'Publish'}
        </button>
        {isArticle && (
          <button type="button" disabled={busy} onClick={() => save(true)} className={secondary}>
            {wasLive ? 'Unpublish to drafts' : 'Save draft'}
          </button>
        )}
        {count > 0 && (
          <p role="alert" className="text-[14px] font-medium text-[#dc2626] dark:text-[#f87171]">
            {count === 1 ? 'One thing needs fixing above.' : `${count} things need fixing above.`}
          </p>
        )}
      </div>
    </div>
  )
}

function Images({ saved, busy, onDirty, onSave }: { saved: ImageSlots; busy: boolean; onDirty: (d: boolean) => void; onSave: (data: ImageSlots) => void }) {
  const [slots, setSlots] = useState(saved)
  const changed = Object.keys(slots).filter((k) => slots[k].src !== saved[k].src)
  return (
    <div>
      <h1 className="text-[28px] font-semibold tracking-tight">Site images</h1>
      <p className="mt-2 text-[15px] text-neutral-600">
        Use a new image with a similar shape to the one it replaces. Product, case study and post images are changed inside each one.
      </p>
      <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {Object.entries(slots).map(([k, s]) => (
          <li key={k}>
            <p className="font-medium">{s.label}</p>
            <p className="mb-2 text-[14px] text-neutral-500">{s.where}</p>
            <ImageField
              label={s.label}
              value={s.src}
              onChange={(src) => {
                setSlots((now) => ({ ...now, [k]: { ...now[k], src } }))
                onDirty(true)
              }}
            />
          </li>
        ))}
      </ul>
      <div className="sticky bottom-0 -mx-4 mt-8 flex items-center gap-3 border-t border-neutral-200 bg-white px-4 py-4 sm:-mx-8 sm:px-8">
        <button type="button" disabled={busy || !changed.length} onClick={() => onSave(slots)} className={primary}>
          {busy ? 'Saving…' : changed.length > 1 ? `Save ${changed.length} images` : 'Save image'}
        </button>
        {changed.length > 0 && (
          <button
            type="button"
            className={secondary}
            onClick={() => {
              setSlots(saved)
              onDirty(false)
            }}
          >
            Undo changes
          </button>
        )}
      </div>
    </div>
  )
}
