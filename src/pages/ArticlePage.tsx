import { useEffect, useRef, useState, type RefObject } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArticleBody, ArticleCard, ArticleCover, ArticleMeta, partLabel } from '../components/Article'
import Cta from '../components/Cta'
import { ArrowLeft, Reveal } from '../components/ui'
import { collectionName, collectionPath, slugify, type Collection } from '../data/articles'
import { blogArticles } from '../data/blog'
import { BRAND_NAME } from '../data/content'
import { securityArticles } from '../data/security'

const sources = { blog: blogArticles, security: securityArticles }

/** Thin bar at the very top that fills as you read. */
function ReadingProgress({ target }: { target: RefObject<HTMLElement | null> }) {
  const [p, setP] = useState(0)
  const [top, setTop] = useState(0)
  useEffect(() => {
    // Sit right under the sticky site header so the bar is always visible.
    const header = document.querySelector('header')
    const measure = () => setTop(header?.getBoundingClientRect().bottom ?? 0)
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])
  useEffect(() => {
    const onScroll = () => {
      const el = target.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight * 0.6
      setP(Math.min(Math.max(-r.top / Math.max(total, 1), 0), 1))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [target])
  return (
    <div className="fixed inset-x-0 z-[60] h-[3px] bg-transparent" style={{ top }} aria-hidden>
      <div className="h-full origin-left bg-brand transition-transform duration-150" style={{ transform: `scaleX(${p})` }} />
    </div>
  )
}

/** Table of contents that highlights the section you're reading. */
function Toc({ headings }: { headings: string[] }) {
  const [active, setActive] = useState(headings[0])
  useEffect(() => {
    const els = headings.map((h) => document.getElementById(slugify(h))).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.textContent ?? '')
      },
      { rootMargin: '-120px 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [headings])

  if (headings.length < 2) return null
  return (
    <nav aria-label="On this page" className="sticky top-32">
      <p className="text-[12px] font-semibold tracking-wider text-neutral-400 uppercase">On this page</p>
      <ul className="mt-4 space-y-1 border-l border-neutral-200">
        {headings.map((h) => (
          <li key={h}>
            <a
              href={`#${slugify(h)}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(slugify(h))?.scrollIntoView({ behavior: 'smooth' })
              }}
              className={`-ml-px block border-l-2 py-1.5 pl-4 text-[14px] leading-snug transition-colors ${
                active === h ? 'border-brand font-medium text-ink' : 'border-transparent text-neutral-500 hover:text-ink'
              }`}
            >
              {h}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function CopyLink() {
  const [copied, setCopied] = useState(false)
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href)
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        } catch {
          /* clipboard unavailable */
        }
      }}
      className="rounded-full border border-neutral-200 px-4 py-2 text-[13px] transition-colors hover:border-brand hover:text-brand"
    >
      {copied ? 'Link copied ✓' : 'Copy link'}
    </button>
  )
}

export default function ArticlePage({ collection }: { collection: Collection }) {
  const { slug } = useParams()
  const list = sources[collection]
  const article = list.find((a) => a.slug === slug)
  const bodyRef = useRef<HTMLElement>(null)

  useEffect(() => {
    document.title = article ? `${article.title} — ${BRAND_NAME}` : `${collectionName[collection]} — ${BRAND_NAME}`
    return () => {
      document.title = `${BRAND_NAME} — Design partner for founders`
    }
  }, [article, collection])

  const back = (
    <Link to={collectionPath[collection]} className="group inline-flex items-center gap-2 text-[14px] text-neutral-500 transition-colors hover:text-brand">
      <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
      {collection === 'blog' ? 'All articles' : 'All Breach to Patch guides'}
    </Link>
  )

  if (!article) {
    return (
      <section className="container-page py-32 text-center">
        <h1 className="heading-lg">We couldn’t find that article.</h1>
        <p className="mt-4 text-neutral-600">It may have moved. Have a look at everything we’ve written instead.</p>
        <div className="mt-8">{back}</div>
      </section>
    )
  }

  const headings = article.blocks.filter((b) => b.t === 'h2').map((b) => (b as { text: string }).text)
  const idx = list.indexOf(article)
  const related = [...list.slice(idx + 1), ...list.slice(0, idx)].slice(0, 3)

  return (
    <>
      <ReadingProgress target={bodyRef} />
      <article ref={bodyRef} className="pt-10 md:pt-14">
        <header className="container-page max-w-[900px]">
          <div className="word-up">{back}</div>
          <div className="word-up mt-8" style={{ animationDelay: '80ms' }}>
            <ArticleMeta article={article} />
          </div>
          <h1
            className="word-up mt-4 text-[clamp(2.1rem,5vw,3.6rem)] leading-[1.05] font-semibold tracking-tight text-balance"
            style={{ animationDelay: '140ms' }}
          >
            {article.title}
          </h1>
          <p className="word-up mt-5 max-w-[680px] text-[19px] leading-relaxed text-neutral-600" style={{ animationDelay: '220ms' }}>
            {article.excerpt}
          </p>
          <div className="word-up mt-6 flex flex-wrap items-center justify-between gap-4" style={{ animationDelay: '280ms' }}>
            <p className="text-[14px] text-neutral-500">
              By the <span className="font-medium text-ink">{BRAND_NAME} team</span>
            </p>
            <CopyLink />
          </div>
        </header>

        <div className="word-up container-page mt-10 max-w-[1100px]" style={{ animationDelay: '340ms' }}>
          <ArticleCover cover={article.cover} collection={collection} image={article.image} badge={partLabel(article)} size="lg" className={`rounded-3xl ${article.image ? 'aspect-[2000/1266]' : 'aspect-[16/9] md:aspect-[21/9]'}`} />
        </div>

        <div className="container-page mt-12 grid max-w-[1100px] gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          <aside className="hidden lg:block">
            <Toc headings={headings} />
          </aside>
          <div className="min-w-0 max-w-[680px]">
            <ArticleBody blocks={article.blocks} currentSlug={article.slug} />
            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-200 p-6">
              <p className="text-[15px] text-neutral-600">
                Found this useful? Share it with someone who’s building something.
              </p>
              <CopyLink />
            </div>
          </div>
        </div>
      </article>

      <section className="mt-20 bg-muted py-20 md:mt-28 md:py-24">
        <div className="container-page">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-[30px] leading-tight font-semibold tracking-tight md:text-[38px]">Keep reading</h2>
            <Link to={collectionPath[collection]} className="text-[14px] font-medium hover:text-brand">
              See all →
            </Link>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a, i) => (
              <Reveal key={a.slug} delay={i * 100}>
                <ArticleCard article={a} collection={collection} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  )
}
