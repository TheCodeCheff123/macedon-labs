'use client'

import { useState } from 'react'
import { ArticleCard, FeaturedArticleCard } from '../components/Article'
import Cta from '../components/Cta'
import { AnimatedWords, BrandMark, Eyebrow, Reveal } from '../components/ui'
import { blogArticles } from '../data/blog'

export default function BlogPage() {
  const categories = ['All', ...Array.from(new Set(blogArticles.map((a) => a.category)))]
  const [filter, setFilter] = useState('All')
  const featured = blogArticles.find((a) => a.featured) ?? blogArticles[0]
  const showFeatured = filter === 'All'
  const list = blogArticles.filter((a) => (filter === 'All' ? a !== featured : a.category === filter))

  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-12 md:pt-20 md:pb-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(60%_55%_at_50%_0%,rgb(150_56_245/0.10),transparent_70%)]"
        />
        <div className="relative container-page">
          <Eyebrow className="word-up mb-5">The MacedonLabs Blog</Eyebrow>
          <h1 className="heading-xl max-w-[900px]">
            <AnimatedWords text="Notes for" />
            <span className="word-up mr-[0.22em] inline-block align-middle" style={{ animationDelay: '140ms' }}>
              <BrandMark className="w-[0.85em]" />
            </span>
            <AnimatedWords text="people building things." start={200} />
          </h1>
          <p className="word-up mt-6 max-w-[540px] text-[16px] leading-relaxed text-neutral-600" style={{ animationDelay: '480ms' }}>
            Practical, no-fluff advice on product, design and growth — the things we wish someone had told us earlier.
          </p>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-page">
          {showFeatured && (
            <Reveal>
              <FeaturedArticleCard article={featured} collection="blog" />
            </Reveal>
          )}

          <div className="mt-16 flex flex-col gap-5 md:mt-20 md:flex-row md:items-end md:justify-between">
            <h2 className="text-[32px] leading-tight font-semibold tracking-tight md:text-[40px]">
              {filter === 'All' ? 'Latest articles' : filter}
            </h2>
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0" role="tablist" aria-label="Filter by topic">
              {categories.map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={filter === c}
                  onClick={() => setFilter(c)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-[14px] transition-all duration-300 ${
                    filter === c ? 'border-ink bg-ink text-white' : 'border-neutral-200 text-neutral-700 hover:border-brand hover:text-brand'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div key={filter} className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 100}>
                <ArticleCard article={a} collection="blog" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  )
}
