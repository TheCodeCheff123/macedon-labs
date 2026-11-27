import type { Article } from './articles'

const img = (f: string) => `${import.meta.env.BASE_URL}series/${f}`

export const shippingSeries = {
  id: 'shipping-without-a-shield',
  title: 'Shipping Without a Shield',
  subtitle: 'What happens when fast-moving teams treat security as an afterthought.',
  description:
    'A four-part series on why modern teams can’t afford to bolt security on later — real failure modes, what they look like under the hood, and how to protect what you’re building without slowing down.',
  image: img('shipping-without-a-shield.webp'),
  thumb: img('shipping-without-a-shield-sm.webp'),
}

const image = shippingSeries.image
const series = (part: number) => ({ id: shippingSeries.id, part })

export const seriesArticles: Article[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'shipping-without-a-shield',
    title: 'Shipping Without a Shield: why modern teams can’t treat security as an afterthought',
    excerpt:
      'Most founders don’t ignore security because they’re reckless. They ignore it because nothing has broken yet. A four-part series on what changes when someone is actually watching.',
    category: 'Series',
    date: '2026-11-17',
    featured: true,
    image,
    series: series(0),
    cover: { glyph: 'SWS', from: '#0a0a0a', to: '#9638f5', pattern: 'grid' },
    blocks: [
      {
        t: 'p',
        text: 'Most founders and business owners don’t ignore cybersecurity because they’re reckless. They ignore it because **nothing has broken yet**.',
      },
      {
        t: 'p',
        text: 'When you’re trying to ship a product, close clients and keep payroll running, security feels like something you can push to “next quarter.” You buy an antivirus licence, switch on two-factor authentication, and assume you’re covered.',
      },
      {
        t: 'p',
        text: 'The problem is that attackers don’t wait for your Series A or your next quiet quarter. Automated bots scan the internet around the clock, looking for exposed keys, unpatched servers and misconfigured cloud storage. They don’t care how big your company is. They only care whether the door is unlocked.',
      },
      {
        t: 'quote',
        text: 'Attackers don’t pick you off a list. They find you the same way a search engine does — automatically, and fast.',
      },
      { t: 'h2', text: 'What this series covers' },
      {
        t: 'p',
        text: 'Over four parts, we break down why having **people** responsible for security — not just software — has become a baseline requirement for any team building with real users and real data:',
      },
      { t: 'series' },
      { t: 'h2', text: 'Who it’s for' },
      {
        t: 'ul',
        items: [
          '**Founders** who are moving fast and want to know which risks actually matter right now.',
          '**Engineering leads** who are quietly carrying security on top of their day job.',
          '**Operators and SME owners** who pay for security tools and aren’t sure what they’re getting.',
        ],
      },
      {
        t: 'callout',
        title: 'Our promise',
        text: 'No fear-mongering and no vendor pitch. Just real failure modes, what they look like under the hood, and practical steps you can take this week — whatever your size.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'speed-vs-security-trap',
    title: 'Part 1 — The speed vs. security trap: the hidden debt of shipping fast',
    excerpt:
      'You shipped your MVP in a weekend with AI and cloud templates. You may also have shipped three open doors with it. How speed quietly turns into security debt — and the guardrails that keep you fast.',
    category: 'Series',
    date: '2026-11-19',
    image,
    series: series(1),
    cover: { glyph: '01', from: '#0a0a0a', to: '#9638f5', pattern: 'grid' },
    blocks: [
      {
        t: 'p',
        text: 'There has never been a better time to build software. With cloud infrastructure, open-source boilerplates and AI coding assistants, a small team — or a solo developer — can take an idea from a blank screen to live users in a single weekend.',
      },
      {
        t: 'p',
        text: 'That speed is a superpower. It’s also creating a massive blind spot. When your whole culture revolves around shipping features as fast as possible, security sinks to the bottom of the backlog. The unspoken rule becomes: **get traction first, hire someone to secure it later.**',
      },
      { t: 'p', text: 'The problem with “later” is that modern attackers don’t wait until you’re famous.' },

      { t: 'h2', text: 'The myth of being “too small to target”' },
      {
        t: 'p',
        text: 'Many founders picture cyberattacks as targeted operations — someone in a dark room researching their company specifically. In reality, most attacks on growing businesses are **opportunistic**. Automated scanners sweep the internet continuously, looking for low-hanging fruit:',
      },
      {
        t: 'ul',
        items: [
          'Public code repositories with an accidentally committed `.env` file',
          'Cloud storage buckets or databases with open read/write rules',
          'Admin panels left reachable on the internet with default credentials',
          'API endpoints that return user records without checking who’s asking',
        ],
      },
      {
        t: 'p',
        text: 'When a scanner finds an exposed key or an open database, it doesn’t check your revenue first. It exploits the gap. Security researchers who have deliberately leaked test credentials in public repositories have reported them being picked up and abused within minutes — and leaked cloud keys are a well-known route to surprise bills from crypto-mining servers spun up overnight.',
      },

      { t: 'h2', text: 'Where AI-accelerated shipping slips' },
      {
        t: 'p',
        text: 'AI coding tools optimise for **functionality**: does the code run, does the feature work? Unless they’re explicitly prompted and the output is reviewed, they rarely optimise for defence. Without a security-minded person looking at what goes live, the same patterns slip into production again and again:',
      },
      {
        t: 'ul',
        items: [
          '**Over-permissive policies.** Wildcard (`*`) permissions on cloud roles or CORS settings, added “just to make the integration work” and never tightened.',
          '**Client-side secrets.** API keys bundled into front-end JavaScript, where anyone with browser DevTools can read them.',
          '**Missing checks.** No rate limits, no authorisation on individual records — leaving the door open to credential stuffing, scraping and data enumeration (often called IDOR).',
          '**Forgotten test infrastructure.** Staging servers, preview deployments and debug endpoints that outlive the sprint they were made for.',
        ],
      },
      {
        t: 'callout',
        title: 'Ten minutes now vs. ten weeks later',
        text: 'Fixing a misconfiguration before launch usually takes minutes. Cleaning up leaked user data, drained cloud credits and lost customer trust after launch can take months — and some companies don’t get that time.',
        tone: 'warn',
      },

      { t: 'h2', text: 'Why you need a human defender early' },
      {
        t: 'p',
        text: 'Security isn’t a checklist you run once before launch; it’s an **adversarial mindset**. Developers are trained — and rewarded — for making things work. Security people are trained to figure out how things fail. You need both perspectives in the room.',
      },
      {
        t: 'p',
        text: 'You don’t need a 20-person security department on day one. You need someone whose job includes asking “how could this break?” before your users — or attackers — find out for you. Bringing that in early doesn’t slow the product team down. It means building simple guardrails so you can keep moving fast:',
      },
      {
        t: 'ol',
        items: [
          '**Secrets management.** Credentials stay out of version control, live in a secrets manager or environment variables, and secret-scanning runs on every push.',
          '**Least-privilege access.** Every database role, API token and cloud service gets access to exactly what it needs — nothing more.',
          '**Pre-deployment checks.** A dependency audit, a quick authorisation test on new endpoints, and a configuration review before anything ships.',
        ],
      },

      { t: 'h2', text: 'A pre-launch checklist you can use today' },
      {
        t: 'ul',
        items: [
          'Search your repository history — not just the latest commit — for keys, tokens and passwords. Rotate anything you find.',
          'Open your production front end in DevTools and search the bundle for “key”, “secret” and “token”.',
          'List every storage bucket and database and confirm none are publicly readable unless they’re meant to be.',
          'Try fetching another user’s record by changing an ID in the URL or request. You should get a “no”.',
          'Turn on secret scanning and dependency alerts in your code host.',
          'Delete or lock down staging and preview environments you’re no longer using.',
        ],
      },
      { t: 'code', text: '# .gitignore — keep local secrets out of your repo\n.env\n.env.*\n!.env.example\n*.pem\n*.key' },
      {
        t: 'p',
        text: '**Building fast gets you to market. Securing what you build keeps you there.** In Part 2, we follow a single phishing email from the first click to a full-blown breach — and show exactly where a defender would have stopped it.',
      },
      { t: 'series' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'anatomy-of-a-preventable-breach',
    title: 'Part 2 — Anatomy of a preventable breach: how one phishing link escalates when nobody’s watching',
    excerpt:
      'Most breaches don’t start with a genius hacker. They start with one convincing email and 17 days of nobody looking at the logs. A day-by-day walkthrough — with and without a defender.',
    category: 'Series',
    date: '2026-11-21',
    image,
    series: series(2),
    cover: { glyph: '02', from: '#0a0a0a', to: '#9638f5', pattern: 'grid' },
    blocks: [
      {
        t: 'p',
        text: 'When a company suffers a breach, the post-mortem almost always reveals something uncomfortable: **the attack wasn’t particularly sophisticated.**',
      },
      {
        t: 'p',
        text: 'More often than not, the way in was a single reused password, an unverified email or an exposed remote login. What turned a small mistake into a business crisis wasn’t the attacker’s brilliance. It was that **nobody was watching**.',
      },
      {
        t: 'p',
        text: 'Let’s walk through how a routine phishing incident unfolds at a company with no security personnel — and what changes when even one defender is in place.',
      },

      { t: 'h2', text: 'The timeline' },
      {
        t: 'timeline',
        labels: ['With nobody watching', 'With a defender in place'],
        items: [
          {
            when: 'Day 1',
            title: 'The click',
            without:
              'An operations team member gets an urgent “shared document” email from what looks like a known vendor. The domain is a lookalike — a capital I swapped for a lowercase l. They enter their work password on a cloned login page, notice it didn’t load properly, close the tab and get on with their day. Nobody is told.',
            with:
              'The email is reported or flagged by mail filtering. An analyst checks the headers (SPF, DKIM and DMARC alignment), looks up how recently the sending domain was registered, and blocks it across the organisation within minutes. The employee’s password is reset as a precaution.',
          },
          {
            when: 'Day 2',
            title: 'The quiet login',
            without:
              'The attacker signs in at 2:00 AM from an unfamiliar country, using a browser the employee has never used. The sign-in logs record every detail — and sit in a dashboard nobody opens.',
            with:
              'An alert fires for a login from an unusual location outside working hours. The analyst confirms it’s not the employee, revokes all active sessions and enforces re-authentication with phishing-resistant MFA.',
          },
          {
            when: 'Days 3–5',
            title: 'Settling in',
            without:
              'The attacker adds a hidden inbox rule that forwards and deletes security notifications, then searches email and shared drives for saved passwords, invoices and VPN details.',
            with:
              'Any new forwarding rule triggers a review. The malicious rule is removed, and the analyst checks what was accessed so the team knows exactly what, if anything, was exposed.',
          },
          {
            when: 'Days 6–17',
            title: 'Moving sideways',
            without:
              'Using credentials found in shared documents, the attacker reaches the production database and finance tools. They take their time.',
            with: 'There’s nothing to move sideways with. The incident was closed on Day 2.',
          },
          {
            when: 'Day 18',
            title: 'The discovery',
            without:
              'Customers report strange emails, money goes missing, or systems are locked. The team finds out from the outside — 17 days after the attacker got in.',
            with: 'A short incident note and a reminder to the team about lookalike domains. A boring Tuesday.',
          },
        ],
      },

      { t: 'h2', text: 'The real failure wasn’t the click' },
      {
        t: 'p',
        text: 'It’s tempting to blame the person who clicked. But people make mistakes — and modern phishing, increasingly written with AI, is good enough to fool careful people. The real failure in the first timeline was the **17-day detection gap**, during which an unauthorised login sat in plain sight in the authentication logs.',
      },
      {
        t: 'p',
        text: 'In security, the time between an attacker getting in and the team finding out is called **dwell time**. The longer it runs, the more damage gets done. Shrinking dwell time from weeks to hours is one of the highest-value things a defender does.',
      },
      {
        t: 'callout',
        title: 'Security isn’t about making humans perfect',
        text: 'It’s about catching mistakes before they turn into disasters. A skilled defender turns a potential company-ending breach into a routine ticket.',
      },

      { t: 'h2', text: 'Five signals worth alerting on today' },
      {
        t: 'ol',
        items: [
          '**Sign-ins from new countries or unusual hours** for admin and finance accounts.',
          '**New inbox forwarding or deletion rules**, especially ones that touch security or billing emails.',
          '**MFA changes** — a new device or phone number added to an account.',
          '**Privilege changes** — someone becoming an admin, or a new API key with broad access.',
          '**Mass downloads or exports** from email, drives or your database.',
        ],
      },
      {
        t: 'p',
        text: 'Most workspace and cloud providers can alert on these already. The difference is whether someone is responsible for reading the alerts. That’s exactly what Part 3 is about.',
      },
      { t: 'series' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'tools-dont-watch-logs',
    title: 'Part 3 — Tools don’t watch logs: why security software fails without people',
    excerpt:
      'Buying a firewall and antivirus without anyone to monitor them is like installing CCTV and never plugging in the screen. On alert fatigue, missed connections, and what a human analyst actually adds.',
    category: 'Series',
    date: '2026-11-24',
    image,
    series: series(3),
    cover: { glyph: '03', from: '#0a0a0a', to: '#9638f5', pattern: 'grid' },
    blocks: [
      {
        t: 'p',
        text: 'Ask almost any growing company about its security setup and you’ll hear a list of products: “We use Cloudflare, we’ve got antivirus on every laptop, our cloud provider has threat detection built in, and we enforce 2FA.”',
      },
      {
        t: 'p',
        text: 'Those are all good tools. **None of them is a security team.** One of the most expensive misconceptions in business is treating security as a software purchase rather than an operational function.',
      },
      {
        t: 'quote',
        text: 'Buying security tools without anyone to watch them is like installing CCTV cameras and never plugging in the monitor.',
      },

      { t: 'h2', text: 'Tools raise flags. People make decisions.' },
      {
        t: 'p',
        text: 'Security tools are built to detect patterns and raise flags. They aren’t built to understand your business. A typical stack flags a steady stream of events every week — failed logins, unusual scripts, new browser extensions, spikes in outbound traffic. Most are harmless. A few are the early footprints of a real intrusion.',
      },
      { t: 'p', text: 'When nobody is responsible for looking at those alerts, two things happen:' },
      {
        t: 'ul',
        items: [
          '**Alert fatigue.** Rules are never tuned, so the inbox floods with low-priority noise. Within a couple of weeks, someone sets up a filter that sends it all to a folder nobody reads.',
          '**Missed connections.** Attackers rarely trigger one giant alarm. They leave small breadcrumbs across different systems — an odd DNS lookup here, a privilege change there, a new scheduled task on a server. Only a person connects those dots.',
        ],
      },

      { t: 'h2', text: 'Collecting logs isn’t the same as monitoring them' },
      {
        t: 'p',
        text: '**Collecting** logs means you have a black box to inspect after the crash. **Monitoring** logs means someone is triaging anomalies while the plane is still in the air. Here’s what a security person does that software alone can’t:',
      },
      {
        t: 'ol',
        items: [
          '**Context-aware investigation.** Telling the difference between a developer running a legitimate test script and a compromised account running reconnaissance commands.',
          '**Prioritising vulnerabilities.** When a critical vulnerability is announced in something you use, a scanner might list hundreds of warnings. A specialist identifies the handful of exposed systems that actually put customer data at risk — and gets those patched today.',
          '**Tuning and hardening.** Continuously tightening firewall rules, endpoint policies and detection logic as your infrastructure changes, so the alerts that remain are worth reading.',
        ],
      },

      { t: 'h2', text: 'What “good” looks like for a small team' },
      {
        t: 'p',
        text: 'You don’t need a 24/7 operations centre to get most of the value. For a team of 10–50 people, a realistic baseline looks like this:',
      },
      {
        t: 'ul',
        items: [
          'Sign-in, cloud and endpoint logs flowing into **one place**, not five separate dashboards.',
          'A short list of **high-signal alerts** (like the five from Part 2) that go to a named person, not a shared inbox.',
          'A **daily 15-minute review** of anything flagged, and a weekly look at trends.',
          'A **monthly patch window** and a fast lane for critical fixes.',
          'A simple **escalation path**: who to call, how to contain, when to bring in outside help.',
        ],
      },
      {
        t: 'callout',
        title: 'Not ready to hire yet?',
        text: 'A part-time specialist or a managed detection and response (MDR) provider can cover monitoring while you grow. What matters is that someone, by name, owns it.',
      },

      { t: 'h2', text: 'Put a driver behind the wheel' },
      {
        t: 'p',
        text: 'Buying enterprise security tools without security people is like buying a racing car and leaving it in the garage. The technology is powerful, but it does nothing until a trained operator sits in the seat. Even one dedicated analyst turns noisy dashboards into an actual shield.',
      },
      {
        t: 'p',
        text: 'Which raises the obvious question every founder asks next: **is it worth the money?** Part 4 makes the business case.',
      },
      { t: 'series' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'commercial-roi-of-defense',
    title: 'Part 4 — The commercial ROI of defense: how security protects revenue, compliance and trust',
    excerpt:
      'Security isn’t a cost centre. It’s the reason your biggest prospect doesn’t walk away during due diligence. The business case for security talent — and a 30-day plan for your first hire.',
    category: 'Series',
    date: '2026-11-26',
    image,
    series: series(4),
    cover: { glyph: '04', from: '#0a0a0a', to: '#9638f5', pattern: 'grid' },
    blocks: [
      {
        t: 'p',
        text: 'Every new hire has to answer one question: **how does this role help the business grow?** Sales brings in revenue. Engineering builds the product. Marketing drives demand. Security is usually seen as pure overhead — an insurance policy you pay for and hope you never need.',
      },
      {
        t: 'p',
        text: 'That view is out of date. Today, having people dedicated to security directly affects your ability to **win deals, stay compliant, and survive shocks**.',
      },

      { t: 'h2', text: '1. Security unlocks bigger revenue' },
      {
        t: 'p',
        text: 'If you sell to mid-market companies, banks, healthcare providers or enterprises, your features are only half the pitch. Before anyone signs, their procurement and risk teams will review your security posture — often with a long questionnaire. Expect questions like:',
      },
      {
        t: 'ul',
        items: [
          'Who owns your incident response plan, by name?',
          'How often do you run vulnerability assessments, and what do you do with the results?',
          'How is customer data encrypted, and who can access it?',
          'How quickly would you notify us of a breach?',
          'How do you manage access when employees and contractors leave?',
        ],
      },
      {
        t: 'p',
        text: 'If the honest answer is “our backend developer handles it when they have time,” the deal stalls — or quietly dies. Companies without clear security ownership lose valuable contracts at the finish line. With it, security becomes a **selling point** instead of a bottleneck.',
      },

      { t: 'h2', text: '2. The real cost of an incident' },
      {
        t: 'p',
        text: 'Data protection laws — including **Nigeria’s Data Protection Act (NDPA)**, Europe’s **GDPR** and sector-specific financial rules — carry real legal and financial consequences for negligence. But fines are often the smaller part of the bill:',
      },
      {
        t: 'ul',
        items: [
          '**Lost productivity** — teams locked out of tools and email for days.',
          '**Emergency response** — premium rates for incident responders and legal counsel, at the worst possible time.',
          '**Churn** — customers rarely forgive losing their personal or financial data to a preventable mistake.',
          '**Distraction** — founders pulled away from building for weeks or months.',
        ],
      },
      {
        t: 'callout',
        title: 'A simple way to think about it',
        text: 'Compare the yearly cost of a security hire (or a part-time specialist) with just one of these: a lost enterprise deal, a week of downtime, or the emergency response bill for a single incident. For most growing companies, prevention is the cheaper line item.',
      },

      { t: 'h2', text: '3. What a security hire delivers in their first 30 days' },
      {
        t: 'p',
        text: 'If you’re ready to bring on your first security specialist or SOC analyst, you don’t have to guess what their first month should look like. A strong hire will establish a **minimum viable security baseline**:',
      },
      {
        t: 'table',
        head: ['When', 'Focus', 'What gets done'],
        rows: [
          [
            'Week 1',
            'Asset & access audit',
            'Map every server, domain, cloud bucket and third-party integration. Enforce phishing-resistant MFA on critical accounts. Remove stale employee and contractor access.',
          ],
          [
            'Week 2',
            'Central visibility',
            'Route sign-in, cloud and endpoint logs into one monitoring setup. Configure high-signal alerts for unusual logins and privilege changes.',
          ],
          [
            'Week 3',
            'Vulnerabilities & patching',
            'Scan public-facing systems for exposed ports and outdated dependencies. Agree a patch cadence and fix the critical items with engineering.',
          ],
          [
            'Week 4',
            'Incident playbooks',
            'Write and test short playbooks for the common scenarios — compromised account, phishing, leaked keys — so everyone knows what to do when an alert fires.',
          ],
        ],
      },

      { t: 'h2', text: 'Final thought' },
      {
        t: 'p',
        text: 'You don’t hire a security team because you expect to fail. You hire one because you **plan to succeed** — and the bigger you grow, the more valuable your data, infrastructure and reputation become.',
      },
      { t: 'quote', text: 'Security isn’t what slows growth down. It’s what makes growth sustainable.' },
      {
        t: 'p',
        text: 'Thanks for reading **Shipping Without a Shield**. If any part of this series made you wince a little, that’s the best possible time to act — while it’s still a plan, not an incident.',
      },
      { t: 'series' },
    ],
  },
]
