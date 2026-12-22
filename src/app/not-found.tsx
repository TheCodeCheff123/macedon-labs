import Link from 'next/link'
import SiteShell from '@/components/SiteShell'
import { BrandMark } from '@/components/ui'

export default function NotFound() {
  return (
    <SiteShell>
    <section className="container-page flex flex-col items-center py-28 text-center md:py-36">
      <BrandMark className="w-16" />
      <h1 className="heading-lg mt-6">We couldn’t find that page.</h1>
      <p className="mt-4 max-w-[440px] text-[16px] text-neutral-600">
        It may have moved, or the link might be slightly off. Let’s get you somewhere useful.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-lg bg-ink px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-brand">
          Back home
        </Link>
        <Link href="/blog" className="rounded-lg border border-neutral-300 px-5 py-3 text-[15px] font-medium transition-colors hover:border-brand hover:text-brand">
          Read the blog
        </Link>
      </div>
    </section>
    </SiteShell>
  )
}
