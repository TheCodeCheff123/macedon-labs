import type { Article } from './articles'
import { seriesArticles } from './series'

/** Standalone guides (not part of a series). */
export const guideArticles: Article[] = [
  {
    slug: 'founders-30-minute-security-checklist',
    title: 'The founder’s 30-minute security checklist',
    excerpt:
      'You don’t need a security team to be meaningfully safer by lunchtime. Ten practical steps that close the gaps attackers actually use.',
    category: 'Essentials',
    date: '2026-11-20',
    cover: { glyph: '30m', from: '#0a0a0a', to: '#9638f5', pattern: 'grid' },
    blocks: [
      {
        t: 'p',
        text: 'Most small companies don’t get breached by genius hackers. They get breached through a reused password, an old admin account, or a laptop that was never updated. The good news: those gaps are cheap to close. Set a timer for 30 minutes and work through this list.',
      },
      { t: 'h2', text: 'Accounts (10 minutes)' },
      {
        t: 'ol',
        items: [
          '**Turn on multi-factor authentication** for email, your domain registrar, cloud provider, code hosting, payments and banking. Email first — it’s the key to resetting everything else.',
          '**Start using a password manager** and change any password you’ve reused anywhere.',
          '**Remove people who’ve left.** Check your workspace, cloud console, code repositories and shared drives for old accounts and freelancers who no longer need access.',
        ],
      },
      { t: 'h2', text: 'Devices (10 minutes)' },
      {
        t: 'ol',
        items: [
          '**Update everything** — operating system, browser, and the apps you use daily. Turn on automatic updates.',
          '**Encrypt laptops.** FileVault on macOS, BitLocker on Windows. If a laptop is stolen, the data stays locked.',
          '**Use a screen lock** with a short timeout on every device that touches company data.',
        ],
      },
      { t: 'h2', text: 'Data and infrastructure (10 minutes)' },
      {
        t: 'ol',
        items: [
          '**Check your backups exist — and that you can restore one.** A backup you’ve never restored is just a hope.',
          '**Review who can see what** in shared drives. “Anyone with the link” is often far more people than you think.',
          '**Search your code for secrets** like API keys and passwords. If you find any, rotate them first, then remove them.',
          '**Write down who to call** if something goes wrong — your hosting provider, a security contact, your lawyer.',
        ],
      },
      {
        t: 'callout',
        title: 'Do the boring 80%',
        text: 'Security isn’t about doing everything. It’s about doing the basics consistently. These ten steps stop a huge share of the attacks small teams actually face.',
      },
      {
        t: 'p',
        text: 'Put a reminder in your calendar to repeat this every quarter. It takes less time each round, and it keeps small gaps from quietly becoming big ones.',
      },
    ],
  },
  {
    slug: 'spotting-ai-powered-phishing',
    title: 'AI made phishing smarter. Here’s how to spot it anyway.',
    excerpt: 'Perfect grammar and convincing voices mean the old warning signs don’t work. What to look for now — and the habits that keep your team safe.',
    category: 'Phishing',
    date: '2026-11-12',
    cover: { glyph: '@', from: '#7f1d1d', to: '#9638f5', pattern: 'waves' },
    blocks: [
      {
        t: 'p',
        text: 'For years, we told people to look for spelling mistakes and strange wording. That advice is out of date. Attackers now use AI to write flawless emails, mimic a colleague’s tone, and even clone voices for phone calls. The tell-tale signs have changed — so our habits need to as well.',
      },
      { t: 'h2', text: 'The new warning signs' },
      {
        t: 'ul',
        items: [
          '**Urgency plus secrecy.** “I need this done in the next hour, and please keep it between us.” Real colleagues rarely ask for both.',
          '**A change in how money moves.** New bank details, a different payment method, an unusual invoice.',
          '**Requests to bypass the normal process.** “Just this once, skip the approval.”',
          '**A login page you reached from a link.** Especially for email, cloud or banking accounts.',
          '**A call or voice note that feels slightly off** — asking for codes, passwords or payments.',
        ],
      },
      { t: 'h2', text: 'Habits that beat even perfect phishing' },
      {
        t: 'ol',
        items: [
          '**Verify through a second channel.** If an email asks for money or access, confirm with a call to a number you already have — never one in the message.',
          '**Never share one-time codes.** No real service or colleague needs your MFA code.',
          '**Type it, don’t click it.** Go to important sites directly or through a bookmark.',
          '**Use passkeys or a password manager.** They won’t autofill on a fake site — a quiet but powerful warning.',
          '**Agree on a payment rule.** Any change to bank details needs a verbal check with someone you know.',
        ],
      },
      {
        t: 'callout',
        title: 'Make reporting easy and blame-free',
        text: 'The fastest way to stop an attack is someone saying “I think I clicked something weird”. Thank people for reporting — even false alarms. If people are afraid of looking silly, they’ll stay quiet.',
        tone: 'warn',
      },
      { t: 'h2', text: 'If someone already clicked' },
      {
        t: 'ul',
        items: [
          'Change the password for that account from a different, trusted device.',
          'Sign out of all sessions and check MFA settings for anything new.',
          'Look for new email forwarding rules — attackers love these.',
          'Tell your team, and your bank immediately if money was involved.',
        ],
      },
    ],
  },
  {
    slug: 'mfa-passkeys-password-managers-explained',
    title: 'MFA, passkeys and password managers — explained without the jargon',
    excerpt: 'Three tools, one goal: stop stolen passwords from turning into stolen accounts. What each one does and how to roll them out to a small team.',
    category: 'Identity',
    date: '2026-11-05',
    cover: { glyph: 'MFA', from: '#064e3b', to: '#9638f5', pattern: 'rings' },
    blocks: [
      {
        t: 'p',
        text: 'Stolen and reused passwords are behind a huge share of account takeovers. You can’t stop passwords from leaking somewhere on the internet — but you can make a leaked password useless. That’s what these three tools do.',
      },
      { t: 'h2', text: 'Password managers' },
      {
        t: 'p',
        text: 'A password manager creates a long, unique password for every account and remembers it for you. If one site leaks, the damage stops there. It also only fills passwords on the real website, which quietly protects you from fake login pages.',
      },
      { t: 'h2', text: 'Multi-factor authentication (MFA)' },
      { t: 'p', text: 'MFA asks for a second proof that it’s really you. Not all second factors are equal:' },
      {
        t: 'ul',
        items: [
          '**Good:** text message codes — better than nothing, but they can be intercepted or redirected.',
          '**Better:** an authenticator app that generates codes on your phone.',
          '**Best:** a security key or passkey, which can’t be phished by a fake website.',
        ],
      },
      { t: 'h2', text: 'Passkeys' },
      {
        t: 'p',
        text: 'Passkeys replace passwords with a cryptographic key stored on your device, unlocked with your fingerprint, face or PIN. There’s nothing to type, nothing to reuse and nothing for a fake site to steal. Where a service supports them, they’re the simplest secure option.',
      },
      { t: 'h2', text: 'Rolling it out to a small team' },
      {
        t: 'ol',
        items: [
          'Pick a team password manager and move shared logins into shared vaults — no more passwords in chat.',
          'Require MFA on your email and workspace provider for everyone. Most admin consoles let you enforce it.',
          'Prioritise passkeys or security keys for admins and anyone who can move money.',
          'Write down a recovery process so a lost phone doesn’t lock someone out for a week.',
        ],
      },
      {
        t: 'callout',
        title: 'Start with email',
        text: 'Your email account can reset almost every other password you have. If you only protect one thing today, make it that.',
      },
    ],
  },
  {
    slug: 'web-app-security-risks-plain-english',
    title: 'The most common web app security risks, in plain English',
    excerpt: 'You don’t need to be a security engineer to ask the right questions. The risks that show up again and again — and what good looks like.',
    category: 'AppSec',
    date: '2026-10-29',
    cover: { glyph: '</>', from: '#1e3a8a', to: '#9638f5', pattern: 'lines' },
    blocks: [
      {
        t: 'p',
        text: 'If you’re building a SaaS product, security bugs are product bugs — they just have bigger consequences. The same handful of problems show up across apps of every size. Here they are in plain language, with the questions to ask your team.',
      },
      { t: 'h2', text: '1. Broken access control' },
      {
        t: 'p',
        text: 'A user can see or change something they shouldn’t — like another customer’s invoice by changing a number in the URL. It’s one of the most common serious issues in web apps.',
      },
      { t: 'p', text: '**Ask:** “Do we check on the server that this user is allowed to access this specific record — every time?”' },
      { t: 'h2', text: '2. Injection' },
      {
        t: 'p',
        text: 'The app treats user input as instructions — for example, letting someone sneak database commands into a search box.',
      },
      { t: 'p', text: '**Ask:** “Do we use parameterised queries and validate input everywhere it enters the system?”' },
      { t: 'h2', text: '3. Weak authentication' },
      { t: 'p', text: 'No rate limits on login, weak password rules, sessions that never expire, or password reset links that can be guessed.' },
      { t: 'p', text: '**Ask:** “Do we support MFA, limit login attempts, and expire sessions sensibly?”' },
      { t: 'h2', text: '4. Security misconfiguration' },
      {
        t: 'p',
        text: 'Default passwords, public storage buckets, debug mode left on in production, overly detailed error messages.',
      },
      { t: 'p', text: '**Ask:** “Who reviews our cloud and production settings, and how often?”' },
      { t: 'h2', text: '5. Outdated dependencies' },
      { t: 'p', text: 'Most apps are built on many open-source packages. Old versions can carry known, published vulnerabilities.' },
      { t: 'p', text: '**Ask:** “Do we get automatic alerts and updates for vulnerable dependencies?”' },
      { t: 'h2', text: '6. Leaked secrets' },
      { t: 'p', text: 'API keys and passwords committed to code, pasted in chat or baked into front-end code where anyone can read them.' },
      { t: 'p', text: '**Ask:** “Where do our secrets live, and do we scan for them in our code?”' },
      {
        t: 'callout',
        title: 'Security is a design decision too',
        text: 'Clear permission settings, sensible defaults and helpful (but not over-detailed) error messages are as much UX as they are security. Build them in from the first sketch.',
      },
    ],
  },
  {
    slug: 'how-api-keys-leak',
    title: 'How API keys leak — and how to stop it before it costs you',
    excerpt: 'A single leaked key can run up a huge cloud bill overnight or expose customer data. Where keys escape, and the simple habits that keep them in.',
    category: 'Secrets',
    date: '2026-10-22',
    cover: { glyph: 'KEY', from: '#713f12', to: '#9638f5', pattern: 'dots' },
    blocks: [
      {
        t: 'p',
        text: 'Automated bots constantly scan public code for credentials. When a key leaks, it can be found and abused within minutes — spinning up servers, sending spam, or reading data. Here’s where keys usually escape, and how to keep them where they belong.',
      },
      { t: 'h2', text: 'Where keys usually leak' },
      {
        t: 'ul',
        items: [
          '**Committed to a repository** — even a private one that later becomes public, or one a contractor clones.',
          '**Shipped in front-end code** — anything in your website’s JavaScript can be read by anyone.',
          '**Pasted into chat, tickets or docs** — and then forgotten there.',
          '**Printed in logs** or error messages.',
          '**Shared between people** instead of each person or service having their own.',
        ],
      },
      { t: 'h2', text: 'Habits that keep them safe' },
      {
        t: 'ol',
        items: [
          '**Keep secrets in environment variables or a secrets manager**, never in code.',
          '**Ignore local env files** so they can’t be committed by accident.',
          '**Turn on secret scanning** in your code host so mistakes are caught on push.',
          '**Use least privilege** — give each key only the permissions it needs.',
          '**Set spending limits and alerts** with your cloud and API providers.',
          '**Rotate keys regularly**, and immediately when someone leaves.',
        ],
      },
      { t: 'h3', text: 'A minimal .gitignore for secrets' },
      { t: 'code', text: '# Local environment files\n.env\n.env.*\n!.env.example\n\n# Keys and certificates\n*.pem\n*.key' },
      {
        t: 'callout',
        title: 'If a key leaks: rotate first, clean up second',
        text: 'Deleting the commit doesn’t help — the key may already be copied, and it still lives in your history. Revoke and replace the key immediately, check its usage logs for anything unusual, then clean up the code.',
        tone: 'warn',
      },
      {
        t: 'p',
        text: 'Front-end apps deserve a special mention: if a key must be used from the browser, assume it’s public. Use keys designed for client-side use, restrict them by domain, or route requests through your own server.',
      },
    ],
  },
  {
    slug: 'one-page-incident-response-plan',
    title: 'Your first incident response plan fits on one page',
    excerpt: 'When something goes wrong, nobody reads a 40-page policy. A simple one-page plan your team can actually follow under pressure.',
    category: 'Response',
    date: '2026-10-15',
    cover: { glyph: 'IR', from: '#111827', to: '#dc2626', pattern: 'waves' },
    blocks: [
      {
        t: 'p',
        text: 'Incidents happen to good teams. What separates a bad day from a disaster is how quickly and calmly you respond. You don’t need a thick policy document — you need one page that answers “what do we do right now?”',
      },
      { t: 'h2', text: '1. Who’s in charge' },
      {
        t: 'p',
        text: 'Name one incident lead and a backup. Their job isn’t to fix everything — it’s to coordinate, make decisions and keep everyone informed.',
      },
      { t: 'h2', text: '2. Who to call' },
      {
        t: 'ul',
        items: [
          'Your hosting and cloud providers’ support lines',
          'Your domain registrar and email provider',
          'A security partner or consultant, if you have one',
          'Your lawyer and your insurer (some cyber policies have a hotline)',
          'Your bank, if payments could be affected',
        ],
      },
      { t: 'h2', text: '3. The first hour' },
      {
        t: 'ol',
        items: [
          '**Contain.** Disable the compromised account, revoke the leaked key, isolate the affected system.',
          '**Preserve.** Don’t wipe anything yet. Keep logs and take notes with timestamps.',
          '**Communicate internally.** Use a channel you know isn’t compromised.',
          '**Assess.** What happened, what data or systems are affected, is it still happening?',
        ],
      },
      { t: 'h2', text: '4. Telling people' },
      {
        t: 'p',
        text: 'If customer data may be involved, you may have legal obligations to notify customers or regulators within strict time limits, depending on where you and your customers are. Talk to your lawyer early. When you do communicate, be clear, honest and specific about what people should do.',
      },
      { t: 'h2', text: '5. Recover and learn' },
      {
        t: 'ul',
        items: [
          'Restore from known-good backups and confirm the attacker is out.',
          'Write a short, blame-free review: what happened, what helped, what we’ll change.',
          'Turn the lessons into one or two concrete fixes — and actually ship them.',
        ],
      },
      {
        t: 'callout',
        title: 'Practise once',
        text: 'Spend 30 minutes walking through a pretend incident with your team — “our main admin account was taken over, go”. You’ll find the gaps in your plan while the stakes are zero.',
      },
      {
        t: 'p',
        text: 'Print the page, pin it in your team wiki, and make sure everyone knows where it is. When the bad day comes, you’ll be glad it’s there.',
      },
    ],
  },
]

/** Everything in Breach to Patch: the series first, then standalone guides. */
export const securityArticles: Article[] = [...seriesArticles, ...guideArticles]
