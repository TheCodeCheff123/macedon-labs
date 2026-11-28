import { ArticleCard, FeaturedArticleCard } from '../components/Article'
import SeriesSpotlight from '../components/SeriesSpotlight'
import Cta from '../components/Cta'
import { AnimatedWords, Reveal } from '../components/ui'
import { guideArticles } from '../data/security'

/** Terminal that "finds" problems and then "patches" them, on a loop. */
const lines: { text: string; tone: 'cmd' | 'bad' | 'work' | 'good' }[] = [
  { text: '$ audit --team acme --quick', tone: 'cmd' },
  { text: '✗  3 accounts without MFA', tone: 'bad' },
  { text: '✗  API key found in repo history', tone: 'bad' },
  { text: '✗  2 ex-contractors still have access', tone: 'bad' },
  { text: '→  patching…', tone: 'work' },
  { text: '✓  MFA enforced for everyone', tone: 'good' },
  { text: '✓  key rotated, secret scanning on', tone: 'good' },
  { text: '✓  access cleaned up', tone: 'good' },
]
const toneClass = { cmd: 'text-white', bad: 'text-[#f87171]', work: 'text-brand-300', good: 'text-[#4ade80]' }

function Terminal() {
  return (
    <div className="w-full max-w-[460px] overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d12]/90 shadow-[0_40px_80px_-30px_rgb(150_56_245/0.5)] backdrop-blur">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[11px] text-white/40">breach-to-patch — zsh</span>
      </div>
      <div className="space-y-2 p-5 font-mono text-[13px] leading-relaxed md:text-[14px]" aria-label="Example security audit finding and fixing three problems">
        {lines.map((l, i) => (
          <p key={i} className={`term-line ${toneClass[l.tone]}`} style={{ animationDelay: `${i * 0.7}s` }}>
            {l.text}
          </p>
        ))}
        <p className="term-line text-white/40" style={{ animationDelay: `${lines.length * 0.7}s` }}>
          $ <span className="inline-block h-[1.1em] w-2 translate-y-[0.2em] animate-pulse bg-brand-300" />
        </p>
      </div>
    </div>
  )
}

export default function SecurityPage() {
  const [featured, ...rest] = guideArticles

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pt-16 pb-20 text-white md:pt-24 md:pb-28">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-[0.08] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        />
        <span aria-hidden className="blob absolute -top-32 left-1/4 -z-10 size-[420px] rounded-full bg-brand/40 blur-3xl" />
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="word-up mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 font-mono text-[12px] tracking-wide text-white/70">
              <span className="size-1.5 rounded-full bg-[#4ade80]" /> Cybersecurity
            </p>
            <h1 className="heading-xl">
              <AnimatedWords text="Breach" />
              <span className="word-up mr-[0.22em] inline-block font-mono text-brand-300" style={{ animationDelay: '90ms' }}>
                →
              </span>
              <AnimatedWords text="to Patch" start={160} />
            </h1>
            <p className="word-up mt-6 max-w-[500px] text-[17px] leading-relaxed text-white/70" style={{ animationDelay: '400ms' }}>
              Plain-English security for founders and small teams. How breaches actually happen — and the simple fixes
              that close the gaps before anyone finds them.
            </p>
            <p className="word-up mt-4 text-[14px] text-white/50" style={{ animationDelay: '500ms' }}>
              No fear-mongering. No jargon. Just things you can do this week.
            </p>
          </div>
          <div className="word-up flex justify-center lg:justify-end" style={{ animationDelay: '300ms' }}>
            <Terminal />
          </div>
        </div>
      </section>

      <SeriesSpotlight variant="page" />

      <section className="py-16 md:py-24">
        <div className="container-page">
          <h2 className="mb-10 text-[32px] leading-tight font-semibold tracking-tight md:text-[40px]">Practical guides</h2>
          <Reveal>
            <FeaturedArticleCard article={featured} collection="security" />
          </Reveal>
          <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 100}>
                <ArticleCard article={a} collection="security" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  )
}
