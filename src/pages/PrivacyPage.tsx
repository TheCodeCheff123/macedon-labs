import { useEffect } from 'react'
import { ArticleBody } from '../components/Article'
import type { Block } from '../data/articles'
import { BRAND_NAME, CONTACT_EMAIL, mailto } from '../data/content'

const UPDATED = 'November 26, 2026'

const blocks: Block[] = [
  {
    t: 'p',
    text: `This policy explains what information ${BRAND_NAME} collects, why, and what you can do about it. We’ve tried to write it the way we’d explain it to you in person — plainly, and without burying anything.`,
  },
  {
    t: 'callout',
    title: 'The short version',
    text: 'We only collect what you choose to send us. We don’t sell your data, we don’t run advertising trackers on this site, and you can ask us to see, correct or delete what we hold about you at any time.',
  },

  { t: 'h2', text: 'Who we are' },
  {
    t: 'p',
    text: `${BRAND_NAME} is a design and product studio. When this policy says “we”, “us” or “our”, it means ${BRAND_NAME}. We’re responsible for the personal information described here. You can reach us any time at **${CONTACT_EMAIL}**.`,
  },

  { t: 'h2', text: 'What we collect' },
  { t: 'h3', text: 'Information you give us' },
  {
    t: 'ul',
    items: [
      '**When you email us** — your name, email address and anything you include in your message, such as details about your company, project or budget.',
      '**When we work together** — contact and billing details, and the files, feedback and project information you share with us.',
      '**When you reply to us or join a call** — the content of those conversations and any notes we take.',
    ],
  },
  { t: 'h3', text: 'Information collected automatically' },
  {
    t: 'ul',
    items: [
      '**Basic technical data.** Like almost every website, the servers that host this site may record standard technical information — such as your IP address, browser type and the pages requested — to keep the site running and secure.',
      '**Fonts.** This site loads fonts from Google Fonts, which means your browser connects to Google’s servers and shares your IP address with them. Google’s own privacy policy applies to that connection.',
      '**No advertising trackers.** This site does not use advertising cookies, tracking pixels or analytics that build a profile of you.',
    ],
  },

  { t: 'h2', text: 'How we use your information' },
  {
    t: 'ul',
    items: [
      'To reply to your messages and talk with you about your project.',
      'To provide our services, manage our work together, and send invoices.',
      'To keep this website and our systems secure.',
      'To meet our legal, tax and accounting obligations.',
    ],
  },
  {
    t: 'p',
    text: 'We only use your information for these purposes. If we ever want to use it for something new — for example, a newsletter — we’ll ask you first.',
  },

  { t: 'h2', text: 'Our legal basis' },
  {
    t: 'p',
    text: 'Where data protection laws such as **Nigeria’s Data Protection Act (NDPA)** or the **EU/UK GDPR** apply, we rely on:',
  },
  {
    t: 'ul',
    items: [
      '**Your consent** — when you choose to contact us.',
      '**Contract** — when we need information to provide services you’ve asked for.',
      '**Legitimate interests** — to run and protect our business and this website, in ways you’d reasonably expect.',
      '**Legal obligation** — when the law requires us to keep certain records.',
    ],
  },

  { t: 'h2', text: 'Who we share it with' },
  {
    t: 'p',
    text: '**We never sell your personal information.** We only share it with service providers who help us run our business — such as our email provider, website host, file-sharing and project tools, and payment processors — and only as much as they need to do that job. We may also share information if the law requires it, or to protect our rights or someone’s safety.',
  },

  { t: 'h2', text: 'International transfers' },
  {
    t: 'p',
    text: 'Some of the tools we use store data on servers outside your country. When that happens, we rely on providers that offer appropriate safeguards for your information, as required by applicable law.',
  },

  { t: 'h2', text: 'How long we keep it' },
  {
    t: 'p',
    text: 'We keep your information only as long as we need it for the reasons above. Messages from people we don’t end up working with are usually deleted within two years. Project and billing records are kept for as long as the law requires — typically up to six years for financial records.',
  },

  { t: 'h2', text: 'How we protect it' },
  {
    t: 'p',
    text: 'We use reputable providers, multi-factor authentication on our accounts, and access limited to the people who need it. No system is perfectly secure, but we take protecting your information seriously — it’s something we write about and practise.',
  },

  { t: 'h2', text: 'Your rights' },
  { t: 'p', text: 'Depending on where you live, you may have the right to:' },
  {
    t: 'ul',
    items: [
      'Ask for a copy of the information we hold about you.',
      'Ask us to correct anything that’s wrong or incomplete.',
      'Ask us to delete your information.',
      'Object to, or ask us to limit, how we use it.',
      'Withdraw your consent at any time.',
      'Ask us to send your information to you or someone else in a portable format.',
      'Complain to a data protection authority — in Nigeria, the Nigeria Data Protection Commission.',
    ],
  },
  {
    t: 'p',
    text: `To use any of these rights, just email **${CONTACT_EMAIL}**. We’ll reply within 30 days, and we won’t charge you for it.`,
  },

  { t: 'h2', text: 'Children' },
  {
    t: 'p',
    text: 'Our services are meant for businesses and adults. We don’t knowingly collect information from children. If you think a child has sent us personal information, please contact us and we’ll delete it.',
  },

  { t: 'h2', text: 'Our products' },
  {
    t: 'p',
    text: 'This policy covers this website and our studio services. Products we build — such as Chop or HoverAI — may have their own privacy policies, which apply when you use them.',
  },

  { t: 'h2', text: 'Changes to this policy' },
  {
    t: 'p',
    text: 'If we make important changes, we’ll update the date at the top of this page and, where it makes sense, let you know directly.',
  },

  { t: 'h2', text: 'Contact us' },
  {
    t: 'p',
    text: `Questions, requests or concerns about your privacy? Email **${CONTACT_EMAIL}** — a real person will read it and get back to you.`,
  },
]

export default function PrivacyPage() {
  useEffect(() => {
    document.title = `Privacy Policy — ${BRAND_NAME}`
    return () => {
      document.title = `${BRAND_NAME} — Design partner for founders`
    }
  }, [])

  return (
    <section className="pt-14 pb-20 md:pt-20 md:pb-28">
      <div className="container-page max-w-[760px]">
        <p className="word-up text-[14px] font-medium text-brand">Legal</p>
        <h1 className="word-up mt-3 text-[clamp(2.4rem,6vw,4rem)] leading-[1.05] font-semibold tracking-tight" style={{ animationDelay: '80ms' }}>
          Privacy Policy
        </h1>
        <p className="word-up mt-4 text-[15px] text-neutral-500" style={{ animationDelay: '140ms' }}>
          Last updated {UPDATED}
        </p>
        <div className="mt-6 border-t border-neutral-200 pt-2">
          <ArticleBody blocks={blocks} />
        </div>
        <a
          href={mailto('Privacy request')}
          className="mt-10 inline-flex items-center gap-2 rounded-lg bg-ink px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-brand"
        >
          Email us about your data
        </a>
      </div>
    </section>
  )
}
