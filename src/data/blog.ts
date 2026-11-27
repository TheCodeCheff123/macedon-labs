import type { Article } from './articles'

export const blogArticles: Article[] = [
  {
    slug: 'free-ai-tools-for-founders',
    title: '15 free AI tools every founder should know about',
    excerpt:
      'You don’t need a big budget to work like a team of ten. Here are the free AI tools we actually see founders use — for research, writing, design, video and code.',
    category: 'Tools',
    date: '2026-11-18',
    featured: true,
    cover: { glyph: '15', from: '#9638f5', to: '#4f46e5', pattern: 'dots' },
    blocks: [
      {
        t: 'p',
        text: 'When you’re early, every hour matters and every dollar matters more. The good news: a lot of genuinely useful AI tools have free plans that are more than enough to get you moving. We’ve grouped the ones we see founders lean on most, so you can pick what fits the job in front of you.',
      },
      {
        t: 'callout',
        title: 'A quick note on “free”',
        text: 'Free plans change often — usage limits, features and credits get adjusted. Treat this list as a starting point and check each tool’s current plan before you build a workflow around it.',
      },
      { t: 'h2', text: 'Thinking, research and writing' },
      {
        t: 'ol',
        items: [
          '**ChatGPT** — A great all-rounder for drafting emails, brainstorming names, rewriting copy and talking through a problem when there’s no co-founder around to bounce ideas off.',
          '**Claude** — Especially good with long documents. Paste in a contract, a research report or a messy brain-dump and ask it to summarise, question or restructure it.',
          '**Gemini** — Handy if you already live in Google Workspace. Useful for quick research and working alongside Docs and Gmail.',
          '**Perplexity** — An answer engine that shows its sources. Perfect for market research where you need to check where a number came from.',
          '**NotebookLM** — Upload your interview notes, PDFs and docs, then ask questions about them. It answers from your material, which makes it great for customer research.',
        ],
      },
      { t: 'h2', text: 'Design, decks and visuals' },
      {
        t: 'ol',
        start: 6,
        items: [
          '**Gamma** — Turns an outline into a clean presentation in minutes. Good for first drafts of pitch decks and investor updates.',
          '**Canva** — Its AI features help with social posts, resizing and quick visuals when you don’t have a designer on hand.',
          '**Framer** — Generate a starting point for a website from a prompt, then edit it visually. Great for a first landing page.',
          '**v0** — Describe a UI and get working React components back. Useful for prototypes and internal tools.',
        ],
      },
      { t: 'h2', text: 'Meetings, audio and video' },
      {
        t: 'ol',
        start: 10,
        items: [
          '**Otter.ai** — Records and transcribes calls so you can actually listen during customer interviews instead of scribbling notes.',
          '**Descript** — Edit video and podcasts by editing the transcript. Cutting a demo video becomes as easy as deleting a sentence.',
          '**ElevenLabs** — Realistic voiceovers for product demos and explainer videos when you don’t love the sound of your own voice.',
        ],
      },
      { t: 'h2', text: 'Writing and shipping code' },
      {
        t: 'ol',
        start: 13,
        items: [
          '**Cursor** — A code editor with AI built in. Helpful whether you’re a technical founder moving fast or learning enough to prototype.',
          '**GitHub Copilot** — Autocomplete for code inside the editor you already use. Its free tier covers a lot of everyday work.',
          '**Grammarly** — Not code, but it ships with everything you send: emails, docs and investor updates, catching mistakes before they cost you credibility.',
        ],
      },
      { t: 'h2', text: 'How to actually get value from them' },
      {
        t: 'ul',
        items: [
          '**Start with one job, not one tool.** “Summarise every customer call” is a workflow. “Use AI more” isn’t.',
          '**Give context.** Tell the tool who you are, who the audience is and what good looks like. The output gets dramatically better.',
          '**Keep a human in the loop.** AI drafts; you decide. Especially for anything a customer or investor will read.',
          '**Be careful with sensitive data.** Check each tool’s privacy settings before pasting in customer information or anything confidential.',
        ],
      },
      {
        t: 'p',
        text: 'The founders who get the most from AI aren’t using the most tools — they’re using a few, consistently, for the boring work. That frees up their time for the part only they can do: talking to customers and making decisions.',
      },
    ],
  },
  {
    slug: 'validate-startup-idea-in-7-days',
    title: 'How to validate your startup idea in 7 days (without writing code)',
    excerpt: 'Before you spend six months building, spend one week finding out if anyone actually wants it. A day-by-day plan.',
    category: 'Strategy',
    date: '2026-11-10',
    cover: { glyph: '7d', from: '#0f9f6e', to: '#0ea5e9', pattern: 'grid' },
    blocks: [
      {
        t: 'p',
        text: 'Most products don’t fail because they were built badly. They fail because they were built for a problem that wasn’t painful enough. The fix is simple, if a little uncomfortable: test the idea with real people before you build it. Here’s how to do that in a week.',
      },
      { t: 'h2', text: 'Day 1: Write the problem down in one sentence' },
      {
        t: 'p',
        text: 'Not the solution — the problem. “Freelance designers lose hours every month chasing late invoices.” If you can’t write it simply, you don’t understand it yet. Then list who has this problem and how they deal with it today.',
      },
      { t: 'h2', text: 'Day 2–3: Talk to ten people' },
      {
        t: 'p',
        text: 'Find people who match your description and ask about their life, not your idea. The goal is to learn, not to pitch.',
      },
      {
        t: 'ul',
        items: [
          '“Tell me about the last time this happened.”',
          '“What did you do about it?”',
          '“What have you tried? What did it cost you?”',
          '“If you could wave a magic wand, what would change?”',
        ],
      },
      {
        t: 'callout',
        title: 'Listen for workarounds',
        text: 'Spreadsheets, sticky notes, hired help, angry rants — workarounds mean the pain is real. If people shrug and say “it’s fine, I guess”, that’s a signal too.',
      },
      { t: 'h2', text: 'Day 4: Build a one-page landing page' },
      {
        t: 'p',
        text: 'Describe the outcome, not the features. A clear headline, three benefits, and one call to action: join the waitlist, book a call, or pre-order. Tools like Framer or Carrd can get you live in an afternoon.',
      },
      { t: 'h2', text: 'Day 5–6: Send real people to it' },
      {
        t: 'p',
        text: 'Share it with the people you interviewed, post it where your audience hangs out, or spend a small amount on targeted ads. You’re not looking for vanity traffic — you’re watching what people do once they arrive.',
      },
      { t: 'h2', text: 'Day 7: Decide honestly' },
      {
        t: 'ul',
        items: [
          '**Strong signal:** people sign up, reply, ask when it launches, or offer to pay.',
          '**Weak signal:** polite compliments, “interesting idea”, no action.',
          '**No signal:** nobody clicks. Revisit the problem, the audience, or the message.',
        ],
      },
      {
        t: 'quote',
        text: 'Compliments are free. Commitment — time, money, an email address — is the only feedback that counts.',
      },
      {
        t: 'p',
        text: 'A week of validation won’t guarantee success, but it will save you from building something nobody asked for. And if the signal is strong, you’ll start building with a list of people already waiting for you.',
      },
    ],
  },
  {
    slug: 'your-first-10-customers',
    title: 'Your first 10 customers: a scrappy, honest playbook',
    excerpt: 'Your first customers won’t come from ads or SEO. They’ll come from you, doing things that don’t scale. Here’s where to start.',
    category: 'Growth',
    date: '2026-11-03',
    cover: { glyph: '10', from: '#ea580c', to: '#e11d48', pattern: 'rings' },
    blocks: [
      {
        t: 'p',
        text: 'Ten customers sounds small. It isn’t. Your first ten teach you who your product is really for, what they’ll pay, and what to build next. Getting them is mostly about effort and honesty, not budget.',
      },
      { t: 'h2', text: '1. Start with people who already trust you' },
      {
        t: 'p',
        text: 'Former colleagues, friends in the industry, people you’ve helped before. Not to buy out of kindness — to give you an honest first conversation and introduce you to people who have the problem.',
      },
      { t: 'h2', text: '2. Go where your customers already are' },
      {
        t: 'p',
        text: 'Slack groups, subreddits, LinkedIn, niche forums, local meetups. Spend time being useful there before you mention what you’re building. Answer questions. Share what you’re learning.',
      },
      { t: 'h2', text: '3. Send personal messages, not campaigns' },
      {
        t: 'p',
        text: 'A short, specific note beats a polished template every time. Mention why you’re reaching out to them in particular, what you’re working on in one line, and ask for 15 minutes of their advice — not a sale.',
      },
      {
        t: 'callout',
        title: 'Try this message',
        text: '“Hi Sam — saw your post about chasing late invoices. I’m building something to fix exactly that for freelance designers. Would you be up for a 15-minute chat so I can learn how you handle it today? No pitch, promise.”',
      },
      { t: 'h2', text: '4. Do things that don’t scale' },
      {
        t: 'ul',
        items: [
          'Onboard every new user yourself, on a call.',
          'Set things up for them so they get value on day one.',
          'Send a personal thank-you and ask what almost stopped them signing up.',
          'Fix the small annoying thing they mentioned — and tell them you did.',
        ],
      },
      { t: 'h2', text: '5. Charge something early' },
      {
        t: 'p',
        text: 'Even a small price tells you far more than a free signup. People who pay give better feedback, stick around longer and tell you plainly when something isn’t worth it.',
      },
      { t: 'h2', text: '6. Turn customers into your next customers' },
      {
        t: 'p',
        text: 'When someone is happy, ask who else they know with the same problem. A warm introduction from a happy customer is the most effective sales tool you’ll ever have.',
      },
      {
        t: 'p',
        text: 'None of this is glamorous. But the founders who do it learn faster than anyone else in their market — and that’s the real advantage at this stage.',
      },
    ],
  },
  {
    slug: 'landing-page-sections-that-convert',
    title: 'The anatomy of a landing page that converts: 9 sections that matter',
    excerpt: 'A good landing page answers a visitor’s questions in the order they ask them. Here’s the structure we use for founders.',
    category: 'Design',
    date: '2026-10-27',
    cover: { glyph: '9', from: '#2563eb', to: '#9638f5', pattern: 'lines' },
    blocks: [
      {
        t: 'p',
        text: 'Visitors decide in seconds whether to keep reading. A landing page that converts isn’t about clever tricks — it’s about answering the questions in a visitor’s head, in the order they ask them. Here’s the structure we start from on almost every project.',
      },
      { t: 'h2', text: '1. A headline that says what you do' },
      {
        t: 'p',
        text: 'Clarity beats cleverness. Say who it’s for and what changes for them. If your mum can’t explain your product after reading the headline, rewrite it.',
      },
      { t: 'h2', text: '2. A supporting line and one clear action' },
      {
        t: 'p',
        text: 'One sentence that adds the “how”, and a single primary button. Two equal buttons make people hesitate; one confident button gets clicks.',
      },
      { t: 'h2', text: '3. Show the product' },
      {
        t: 'p',
        text: 'A real screenshot or a short looping video beats an abstract illustration. People want to see what they’re signing up for.',
      },
      { t: 'h2', text: '4. Social proof, early' },
      {
        t: 'p',
        text: 'Logos, a short quote or a number — whatever you have that’s true. Place it close to the top so trust builds before the scroll.',
      },
      { t: 'h2', text: '5. The problem, in their words' },
      {
        t: 'p',
        text: 'Use language from your customer interviews. When visitors read their own frustration on your page, they feel understood — and keep going.',
      },
      { t: 'h2', text: '6. Benefits, not features' },
      {
        t: 'p',
        text: '“Automatic reminders” is a feature. “Get paid without awkward follow-ups” is a benefit. Lead with the benefit, then mention the feature that makes it true.',
      },
      { t: 'h2', text: '7. How it works in three steps' },
      { t: 'p', text: 'Make getting started feel easy. Three short steps are enough to remove the fear of a complicated setup.' },
      { t: 'h2', text: '8. Answer objections with an FAQ' },
      {
        t: 'p',
        text: 'Pricing, security, contracts, cancelling. Every unanswered question is a reason to leave. Collect the questions you hear on sales calls and answer them here.',
      },
      { t: 'h2', text: '9. A final call to action' },
      { t: 'p', text: 'Repeat the main action at the bottom, with a line that reassures: free trial, no card required, cancel anytime — whatever is true.' },
      {
        t: 'callout',
        title: 'Test one thing at a time',
        text: 'Change the headline, then measure. Change the button, then measure. If you change everything at once, you’ll never know what actually helped.',
      },
    ],
  },
  {
    slug: 'what-to-cut-from-your-mvp',
    title: 'What to cut from your MVP (and what you must keep)',
    excerpt: 'The hardest part of an MVP isn’t building — it’s deciding what not to build. A simple framework for cutting scope without cutting value.',
    category: 'Product',
    date: '2026-10-20',
    cover: { glyph: 'MVP', from: '#0a0a0a', to: '#9638f5', pattern: 'waves' },
    blocks: [
      {
        t: 'p',
        text: 'Every founder’s first feature list is too long. That’s normal — you can see the whole vision. But an MVP has one job: prove that people want the core thing. Everything else can wait.',
      },
      { t: 'h2', text: 'Start with the one job' },
      {
        t: 'p',
        text: 'Finish this sentence: “People will use this to ___.” That’s your core job. Every feature either helps someone complete it, or it doesn’t belong in version one.',
      },
      { t: 'h2', text: 'Usually safe to cut' },
      {
        t: 'ul',
        items: [
          '**Settings and preferences.** Pick sensible defaults and decide for people.',
          '**Admin dashboards.** You can manage things manually or straight in the database for now.',
          '**Multiple user roles and permissions.** One role is usually enough to start.',
          '**Integrations.** Unless the integration is the product, add them after customers ask.',
          '**Native apps on every platform.** A responsive web app reaches almost everyone.',
        ],
      },
      { t: 'h2', text: 'Never cut' },
      {
        t: 'ul',
        items: [
          '**The core experience, done well.** A small product that feels great beats a big one that feels broken.',
          '**Onboarding.** If people can’t reach the “aha” moment, nothing else matters.',
          '**A way to hear from users.** A feedback button or an email address that a real person reads.',
          '**Basic security.** Strong authentication and protected data aren’t optional — they’re trust.',
          '**Analytics on the key action.** You need to know whether people do the one job.',
        ],
      },
      {
        t: 'callout',
        title: 'The fake door test',
        text: 'Not sure if a feature is needed? Add the button, and when someone clicks it, show a friendly “coming soon — want early access?” message. Count the clicks. Build what people actually reach for.',
      },
      { t: 'h2', text: 'Make a “later” list' },
      {
        t: 'p',
        text: 'Cutting a feature doesn’t mean killing it. Write it on a “later” list. Many of those ideas will turn out to be unnecessary; the ones customers keep asking for will earn their way back in.',
      },
      {
        t: 'p',
        text: 'A focused MVP launches sooner, teaches you faster and costs less. And when you do add features, you’ll be adding them because real people asked — not because you guessed.',
      },
    ],
  },
  {
    slug: 'pricing-your-first-product',
    title: 'Pricing your first product: a founder’s guide to not undercharging',
    excerpt: 'Most founders price too low out of fear. Here’s how to set a first price you can defend — and change later without drama.',
    category: 'Business',
    date: '2026-10-13',
    cover: { glyph: '$', from: '#0f766e', to: '#84cc16', pattern: 'rings' },
    blocks: [
      {
        t: 'p',
        text: 'Pricing feels scary because it feels permanent. It isn’t. Your first price is an experiment, and the most common mistake isn’t charging too much — it’s charging so little that customers don’t take you seriously and you can’t afford to serve them well.',
      },
      { t: 'h2', text: 'Price on value, not on cost' },
      {
        t: 'p',
        text: 'Your costs set the floor, not the price. Ask: how much time or money does this save the customer? If you save someone ten hours a month, charging a fraction of that is still a bargain for them.',
      },
      { t: 'h2', text: 'Ask before you set it' },
      {
        t: 'ul',
        items: [
          '“What are you paying to solve this today?”',
          '“At what price would this feel like a no-brainer?”',
          '“At what price would it start to feel expensive?”',
        ],
      },
      { t: 'p', text: 'You’ll get a range. Start near the upper-middle of it, not the bottom.' },
      { t: 'h2', text: 'Keep it simple' },
      {
        t: 'p',
        text: 'Two or three plans is plenty. Make the difference between them obvious — usually by usage, team size or level of support. If a customer needs a call to understand your pricing page, it’s too complicated.',
      },
      {
        t: 'callout',
        title: 'Reward your early believers',
        text: 'Offer early customers a launch price and lock it in for them. They get a great deal for taking a chance on you, and you get room to raise prices for new customers later.',
      },
      { t: 'h2', text: 'Signals you’re too cheap' },
      {
        t: 'ul',
        items: [
          'Nobody ever pushes back on price.',
          'Customers who aren’t a good fit sign up easily — and need the most support.',
          'You can’t afford to spend time with the customers who need you most.',
        ],
      },
      {
        t: 'p',
        text: 'Pick a number, tell a few customers, and watch what happens. You’ll learn more from one honest pricing conversation than from a month of spreadsheets.',
      },
    ],
  },
  {
    slug: 'how-to-brief-a-designer',
    title: 'How to brief a designer (and get what you actually pictured)',
    excerpt: 'A good brief saves weeks of back-and-forth. Here’s exactly what to share with a designer — from someone who reads briefs every week.',
    category: 'Design',
    date: '2026-10-06',
    cover: { glyph: 'Brief', from: '#c026d3', to: '#9638f5', pattern: 'dots' },
    blocks: [
      {
        t: 'p',
        text: 'Most “bad design” starts as a fuzzy brief. Not because founders don’t know what they want, but because the picture in their head never made it onto the page. A clear brief is the fastest way to great work — here’s what we always ask for.',
      },
      { t: 'h2', text: '1. The goal, in one sentence' },
      {
        t: 'p',
        text: 'Not “a new website” — “a website that gets more demo bookings from mid-sized agencies.” A measurable goal lets your designer make good decisions without asking you every five minutes.',
      },
      { t: 'h2', text: '2. Who it’s for' },
      {
        t: 'p',
        text: 'Describe your customer like a real person: their job, their day, what worries them, what they’re comparing you against. Designers design for people, not demographics.',
      },
      { t: 'h2', text: '3. What exists today' },
      { t: 'p', text: 'Share your current site, brand files, screenshots, analytics, and what you like or dislike about them. The context matters more than you think.' },
      { t: 'h2', text: '4. References, with reasons' },
      {
        t: 'p',
        text: 'Two or three examples you like — and why. “I like how calm this feels” or “I like how quickly I understood the pricing” is far more useful than a link on its own.',
      },
      { t: 'h2', text: '5. Constraints and must-haves' },
      {
        t: 'ul',
        items: ['Deadlines and launch dates', 'Budget range', 'Tech or platform (Webflow, React, Shopify…)', 'Legal or brand rules you can’t break'],
      },
      { t: 'h2', text: '6. How you’ll decide' },
      {
        t: 'p',
        text: 'Who gives feedback and who has the final say? Too many voices is the number-one cause of design projects stalling. Agree on one decision-maker up front.',
      },
      {
        t: 'callout',
        title: 'Give feedback as problems, not solutions',
        text: 'Instead of “make the button red”, try “I don’t think people will notice the button”. Your designer might have a better fix than the one you’d suggest.',
      },
    ],
  },
  {
    slug: 'pitch-deck-slides-investors-expect',
    title: 'The 10 pitch deck slides investors expect — and what each must answer',
    excerpt: 'Investors skim a deck in a few minutes. Each slide has one question to answer. Here’s the structure, and how to design it so it reads fast.',
    category: 'Fundraising',
    date: '2026-09-29',
    cover: { glyph: 'Deck', from: '#1e1b4b', to: '#6366f1', pattern: 'grid' },
    blocks: [
      {
        t: 'p',
        text: 'A pitch deck isn’t a document — it’s a conversation starter. Investors move quickly through decks, so each slide should answer one question, clearly, at a glance. Here’s the order that works for most early-stage companies.',
      },
      {
        t: 'ol',
        items: [
          '**Title** — Who you are and what you do, in one line. “We help X do Y.”',
          '**Problem** — What’s broken, for whom, and why it matters now. Use a real story or number.',
          '**Solution** — How you fix it. Show the product, not a paragraph about it.',
          '**Why now** — What changed in the world that makes this possible or urgent today?',
          '**Market** — How big can this get? Be honest and show how you got the number.',
          '**Traction** — Proof that it’s working: users, revenue, growth, pilots, waitlist.',
          '**Business model** — How you make money and what a customer is worth.',
          '**Competition** — Who else is solving this and why you’ll win. Never say “no competitors”.',
          '**Team** — Why you are the right people to build this.',
          '**The ask** — How much you’re raising and what it gets you to.',
        ],
      },
      { t: 'h2', text: 'Design it to be read in seconds' },
      {
        t: 'ul',
        items: [
          '**One idea per slide.** If a slide needs two headlines, it’s two slides.',
          '**Headlines that state the point.** “Revenue grew 3× in six months” beats “Traction”.',
          '**Big numbers, small words.** Let the data be the hero.',
          '**Consistent visuals.** One font family, a tight colour palette, aligned layouts. It signals care.',
          '**Real product screenshots.** They build more confidence than any illustration.',
        ],
      },
      {
        t: 'callout',
        title: 'Make two versions',
        text: 'A presenting deck with fewer words to support you while you talk, and a send-ahead deck with a bit more context for investors reading it on their own.',
      },
      {
        t: 'p',
        text: 'The best decks feel effortless to read, and that takes effort to make. Start with the story, then design around it — not the other way round.',
      },
    ],
  },
]
