import type { Article } from './articles'
import { seriesArticles } from './series'

/** Standalone guides (not part of a series). */
export const guideArticles: Article[] = [
  {
    slug: 'iphone-crypto-theft-coruna-darksword',
    title: 'The iPhone hack that empties crypto wallets: inside Coruna and DarkSword',
    excerpt:
      'Spy-grade iPhone exploits are now in the hands of ordinary thieves. One tap on an ad, or one visit to a hijacked website, can hand over your seed phrase. Here is how the attack works, who is exposed and exactly how to close the gap.',
    category: 'Threat report',
    date: '2026-12-22',
    cover: { glyph: 'iOS', from: '#0a0a0a', to: '#b91c1c', pattern: 'rings' },
    blocks: [
      {
        t: 'p',
        text: 'For years the advice was simple: don’t install strange apps, don’t share your seed phrase, and your iPhone will look after the rest. This year that stopped being enough. Criminals are using iPhone exploits that were first seen in government-style spying to steal cryptocurrency from everyday people, and on a vulnerable phone **the victim only has to load a web page**.',
      },
      {
        t: 'p',
        text: 'On 21 December 2026, Kaspersky’s research team [published its findings](https://www.kaspersky.com/about/press-releases/kaspersky-uncovers-iphone-attacks-using-coruna-and-darksword-to-steal-cryptocurrency-and-hijack-instagram-and-telegram-accounts) on a live campaign that pairs two exploit kits, **Coruna** and **DarkSword**, to raid crypto wallets and take over Instagram and Telegram accounts. It follows a November investigation into a [large ad operation](https://blog.confiant.com/p/moldyroost-a-malvertising-machine) that used the same kits. This report pulls the public research together and turns it into a plan you can follow today.',
      },
      {
        t: 'callout',
        title: 'If you only do one thing',
        text: 'Open **Settings → General → Software Update** and install everything offered. The flaws behind Coruna and DarkSword are already patched. Then come back and read the section on seed phrases, because an update can’t undo a theft that has already happened.',
        tone: 'warn',
      },

      { t: 'h2', text: 'The short version' },
      {
        t: 'ul',
        items: [
          '**What it is:** two iPhone exploit kits that chain several software flaws together to go from “opened a web page” to deep control of the phone.',
          '**What it steals:** wallet seed phrases and keys, saved passwords, messages, photos, files, clipboard contents, screenshots and audio.',
          '**Who is exposed:** iPhones on old software. Coruna was built for iOS 13.0 to 17.2.1, and DarkSword for iOS 18.4 to 18.7.',
          '**How it arrives:** malicious ads, cloned brand websites, fake crypto sites and, in one November attack, trusted websites that had been tampered with.',
          '**Is there a fix?** Yes. Apple has patched the flaws both kits rely on. Phones running current software are protected against these chains.',
        ],
      },

      { t: 'h2', text: 'How a spy tool became a wallet drainer' },
      {
        t: 'p',
        text: 'An exploit that breaks into a modern iPhone is rare and expensive. They are usually sold to governments and used on a handful of targets. What makes this story different is how quickly two of them changed hands.',
      },
      {
        t: 'table',
        head: ['When', 'What happened', 'Why it matters'],
        rows: [
          ['Jun 2023', 'Kaspersky exposes Operation Triangulation', 'A spying campaign against iPhones, including those of its own staff. Kaspersky later showed that Coruna’s kernel exploit is an updated version of the one used here.'],
          ['Feb 2025', 'Google first captures parts of Coruna', 'It is being used by a customer of a commercial surveillance company.'],
          ['Mid 2025', 'Coruna appears on hacked Ukrainian websites', 'A suspected Russian espionage group is now using the same kit.'],
          ['Late 2025', 'Coruna spreads to fake finance and crypto sites', 'A money-motivated group operating from China uses it at scale. DarkSword is first seen in November.'],
          ['Mar 2026', 'Google and iVerify go public', 'Both kits are documented in detail. DarkSword’s code later leaks, which lowers the skill needed to use it.'],
          ['May–Nov 2026', 'MoldyRoost buys ads to spread the kits', 'Confiant ties more than 480 ad domains across 47 countries to one operation.'],
          ['16 Nov 2026', 'Optimizely scripts are hijacked', 'Code served to 178 organisations’ websites is altered for about 16 hours. One of its payloads targets iPhones.'],
          ['Dec 2026', 'Kaspersky finds a new wallet-theft campaign', 'It also reports compromised Instagram and Telegram accounts, and signs that attackers are editing the leaked code themselves.'],
        ],
      },
      {
        t: 'p',
        text: 'Google described this trail as evidence of an active market for “second hand” zero-day exploits. In plain terms: a weapon built for a few targets was resold and copied until it reached people who simply want money.',
      },

      { t: 'h2', text: 'How the attack works, step by step' },
      {
        t: 'p',
        text: 'No single bug takes over an iPhone. Apple puts web pages inside several layers of protection, so attackers need a **chain**: one flaw for each layer. Here is the path in everyday language.',
      },
      {
        t: 'ol',
        items: [
          '**You land on a page.** It might be an ad for a hotel, a mini-game, a crypto tool or a page shared inside a social app. It often looks completely normal.',
          '**A hidden frame checks your phone.** Invisible code reads your iPhone model and iOS version. If you’re on a laptop, an Android phone or a security scanner, you get a harmless page. That is a big reason these campaigns stay online so long.',
          '**The matching exploit loads.** The server picks the kit that fits your version. A flaw in Safari’s web engine lets the attacker’s code run inside the browser.',
          '**It climbs out of the browser.** More flaws are used to escape the sandbox that is meant to trap web content. DarkSword goes through the graphics process and then a media service.',
          '**It takes the core of the system.** A final flaw gives control over the kernel, the part of iOS that decides what every app is allowed to do.',
          '**The thief’s tools move in.** The malware reads files, opens the password store and watches for wallet apps. When you launch one, it can attach itself and wait for secrets to appear.',
          '**It tidies up.** Crash and diagnostic logs are deleted, so there is little for you or a technician to notice.',
        ],
      },
      {
        t: 'quote',
        text: 'There is no app to install, no password box to fall for and no warning to ignore. On an outdated phone, opening the page is the mistake.',
      },
      {
        t: 'p',
        text: 'Some pages buy time while this runs. Confiant found a cloned travel site showing an 18-second loading bar before sending visitors to the real one, and fake “Verify you are human” checks that existed only to keep people on the page.',
      },

      { t: 'h2', text: 'What the thieves are after' },
      { t: 'h3', text: 'Your seed phrase' },
      {
        t: 'p',
        text: 'A seed phrase is the 12 or 24 words that recreate a wallet. Anyone holding those words owns the money, and no bank can reverse the transfer. Google found that Coruna’s payload searches text for these word patterns and for phrases such as “backup phrase” or “bank account”, looks through Apple’s Notes app, and **reads QR codes inside saved pictures**. A screenshot of your recovery phrase is exactly what it hopes to find.',
      },
      { t: 'h3', text: 'Your wallet apps' },
      {
        t: 'p',
        text: 'Kaspersky lists Coinbase, MetaMask, imToken, TokenPocket, TronLink and Trust Wallet as targets in the latest campaign, with unfinished support for Tonkeeper. Google’s earlier Coruna research also named Phantom, Exodus, Uniswap, Solflare and others. This doesn’t mean those apps are badly made. Once the operating system beneath an app is compromised, the app can’t defend itself.',
      },
      { t: 'h3', text: 'Everything around the money' },
      {
        t: 'ul',
        items: [
          '**Saved passwords and login tokens** in the iPhone’s keychain, which can open your email and exchange accounts.',
          '**Instagram and Telegram sessions**, useful for scamming your followers and contacts in your name.',
          '**Messages, photos, files and clipboard contents**, including any address or code you copy.',
          '**Screenshots and audio**, collected until the phone is restarted.',
        ],
      },
      {
        t: 'p',
        text: 'The losses are real. Researchers at Censys who examined an exposed attacker server [reportedly found](https://cyberpress.org/darksword-coruna-targets-crypto-wallets/) 11 stolen recovery phrases, folders of loot from 179 devices and at least 18 modules, each written for a specific wallet.',
      },

      { t: 'h2', text: 'Three ways it reaches ordinary people' },
      { t: 'h3', text: '1. Ads that look like any other ad' },
      {
        t: 'p',
        text: 'The operation Confiant calls MoldyRoost buys advertising space, then hides its real landing pages from the ad companies’ reviewers. Hong Kong was hit hardest, followed by places including Japan, Singapore, the UK, South Korea and Turkey. Smaller numbers of ads were aimed at countries such as the US, India and Nigeria. Themes included travel brands, games, fake anti-fraud help and crypto mining.',
      },
      { t: 'h3', text: '2. Links opened inside social apps' },
      {
        t: 'p',
        text: 'Kaspersky saw the exploit kits running from inside the Instagram app, which suggests ads or shared links, although it hasn’t confirmed the exact route. Some MoldyRoost pages that can’t break out of an in-app browser push the visitor over to Safari instead. **A page that insists you reopen it in Safari deserves suspicion.**',
      },
      { t: 'h3', text: '3. Trusted websites with a poisoned script' },
      {
        t: 'p',
        text: 'On 16 November, attackers abused a flaw at Optimizely, a tool many companies use to test their websites. [Its script was altered](https://www.secureworld.io/industry-news/third-party-script-hijack-optimjack) on sites belonging to 178 organisations, including the BBC, CNN, Zoom and HSBC. The code skimmed payment cards, swapped copied crypto addresses and tried to serve iPhone exploits. Confiant considers it separate from MoldyRoost, but the iPhone stage used the same two kits.',
      },
      {
        t: 'callout',
        title: 'The uncomfortable lesson',
        text: '“Only visit sites you trust” is good advice, but it isn’t a complete defence. Those visitors were on websites they had every reason to trust. Being up to date is what protects you when the page itself is the problem.',
      },

      { t: 'h2', text: 'The fix: which iOS version are you on?' },
      {
        t: 'p',
        text: 'Go to **Settings → General → About** and find “iOS Version”. Then use this table. The latest versions come from [Apple’s security releases page](https://support.apple.com/en-us/100100) as of 22 December 2026.',
      },
      {
        t: 'table',
        head: ['Your version', 'Known exposure', 'What to do'],
        rows: [
          ['iOS 13.0 – 17.2.1', 'Inside Coruna’s range', 'Update immediately. If you keep crypto on this phone, follow the recovery plan below as well.'],
          ['iOS 17.3 – 18.3', 'Outside both kits’ published ranges, but outdated', 'Update today. Confiant found references to further kits meant to fill gaps like this one.'],
          ['iOS 18.4 – 18.7.1', 'Inside DarkSword’s range', 'Update immediately. If you keep crypto on this phone, follow the recovery plan below as well.'],
          ['iOS 18.7.2 – 18.7.6', 'Only partly patched', 'Update to the newest version offered. The last DarkSword fix reached iOS 18 in 18.7.7.'],
          ['iOS 26.0 – 26.2', 'Only partly patched', 'Update. Google says every DarkSword flaw was fixed by iOS 26.3.'],
          ['iOS 27.3.1', 'Protected against these chains', 'You’re current. Turn on automatic updates and keep reading.'],
        ],
      },
      { t: 'h3', text: 'What if my iPhone is too old for iOS 27?' },
      {
        t: 'ul',
        items: [
          '**iPhone XS, XS Max and XR:** Apple released iOS 18.7.13 on 21 December 2026.',
          '**iPhone 8, 8 Plus and X:** the newest listed release is iOS 16.7.16, from May 2026.',
          '**iPhone 6s, 7 and the first iPhone SE:** the newest listed release is iOS 15.8.8, from May 2026.',
        ],
      },
      {
        t: 'p',
        text: 'Install the newest version your phone supports. If it no longer receives regular updates, don’t use it for crypto, banking or work accounts.',
      },
      { t: 'h3', text: 'The flaws, for technical readers' },
      {
        t: 'p',
        text: 'DarkSword chains six vulnerabilities, all [documented by Google](https://cloud.google.com/blog/topics/threat-intelligence/darksword-ios-exploit-chain):',
      },
      {
        t: 'table',
        head: ['CVE', 'What it breaks', 'Fixed in'],
        rows: [
          ['CVE-2025-31277', 'Safari’s JavaScript engine (iOS before 18.6)', 'iOS 18.6'],
          ['CVE-2025-43529', 'Safari’s JavaScript engine (iOS 18.6 to 18.7)', 'iOS 18.7.3 and 26.2'],
          ['CVE-2026-20700', 'Pointer authentication, through the dynamic loader', 'iOS 26.3, later 18.7.7'],
          ['CVE-2025-14174', 'The web content sandbox, through graphics code', 'iOS 18.7.3 and 26.2'],
          ['CVE-2025-43510', 'Kernel memory handling, used to leave the graphics process', 'iOS 18.7.2 and 26.1'],
          ['CVE-2025-43520', 'The kernel itself, through a file system race', 'iOS 18.7.2 and 26.1'],
        ],
      },
      {
        t: 'p',
        text: 'Coruna is bigger, with 23 exploits arranged in five chains. Its newest browser flaw, CVE-2024-23222, was fixed in iOS 17.3 and 16.7.5. Google’s [Coruna report](https://cloud.google.com/blog/topics/threat-intelligence/coruna-powerful-ios-exploit-kit) lists the rest, with the version that fixed each one where it is known.',
      },
      {
        t: 'callout',
        title: 'A separate fix arrived on the same day',
        text: 'iOS 27.3.1, released on 21 December, also patches CVE-2026-145459, a different flaw that Apple says may have been used against specific targeted people. Apple hasn’t linked it to crypto theft. It is still a good reason not to stop at 26.3 and assume you’re finished.',
      },

      { t: 'h2', text: 'Think you were exposed? Do this in order' },
      {
        t: 'p',
        text: 'The order matters. If you create a new wallet on an infected phone, you hand over the new wallet too.',
      },
      {
        t: 'ol',
        items: [
          '**Stop using the phone for money.** Don’t open wallet or exchange apps, and don’t type or view a seed phrase on it.',
          '**Restart it.** Kaspersky says a reboot disrupts the implants from this campaign because they run in memory. It doesn’t bring back anything already stolen, and an outdated phone can be infected again.',
          '**Update iOS** to the newest version available.',
          '**Create a new wallet on a clean device.** Use a hardware wallet, or another fully updated device you trust. Write the new phrase on paper.',
          '**Move your assets to the new wallet.** Treat every phrase the old phone ever held as public. Importing the old phrase into another app does not help, because it’s the same wallet.',
          '**Change important passwords from the clean device.** Start with email, then exchanges, then your Apple Account. Turn on two-factor authentication, ideally with a passkey or security key.',
          '**End other sessions.** In Telegram, open Settings → Devices. In Instagram, open Accounts Centre → Password and security → Where you’re logged in. Remove anything you don’t recognise.',
          '**Keep the evidence.** Save transaction IDs, addresses, links and times. Report the theft to your exchange, which may be able to freeze funds that arrive there, and to your local cybercrime unit.',
        ],
      },
      {
        t: 'callout',
        title: 'Beware of the second scam',
        text: 'People who have lost crypto are quickly targeted by “recovery experts” who promise to get it back for a fee. Confirmed blockchain transfers can’t simply be reversed. Nobody genuine will ask for your seed phrase or an upfront payment to recover your coins.',
        tone: 'warn',
      },

      { t: 'h2', text: 'Make yourself a poor target' },
      { t: 'h3', text: 'Get your seed phrase off your phone' },
      {
        t: 'ul',
        items: [
          'Search your Notes and Photos for recovery phrases and QR codes. Delete them, then empty **Recently Deleted** in both apps. Check cloud backups and chats you sent to yourself.',
          'If a phrase was stored that way on a phone that was out of date, move to a new wallet. Deleting the picture doesn’t help if someone already copied it.',
          'Keep phrases on paper or metal, in a safe place, with a second copy somewhere else.',
        ],
      },
      { t: 'h3', text: 'Split your money' },
      {
        t: 'p',
        text: 'Treat a phone wallet like the wallet in your pocket: carry what you’d be upset, but not ruined, to lose. Keep long-term holdings on a hardware wallet, where the keys never touch the phone. You still need to check the address and amount on the device’s own screen, because a compromised phone can show you something false.',
      },
      { t: 'h3', text: 'Let updates install themselves' },
      {
        t: 'p',
        text: 'In **Settings → General → Software Update → Automatic Updates**, turn on every option. Restart your phone regularly as well. It’s a small habit that removes malware living only in memory.',
      },
      { t: 'h3', text: 'Consider Lockdown Mode' },
      {
        t: 'p',
        text: 'If you hold a lot of crypto, run a crypto business or work in a sensitive role, look at [Lockdown Mode](https://support.apple.com/en-us/105120) under **Settings → Privacy & Security**. It limits the web features these chains depend on, and Google found that Coruna gives up when it detects it. Some websites and message attachments will stop working normally, so it’s a trade-off.',
      },

      { t: 'h2', text: 'If you run a business or build a product' },
      {
        t: 'p',
        text: 'This isn’t only a problem for individuals. A founder’s phone usually holds company email, cloud logins and sometimes the treasury wallet.',
      },
      {
        t: 'ul',
        items: [
          '**Set a minimum iOS version.** Require it for any phone that opens company email or code, and check it with device management rather than trust.',
          '**Never keep company funds behind one phone.** Use a multi-signature wallet with hardware keys held by different people.',
          '**Count your third-party scripts.** Every tag for analytics, testing or chat can run code on your visitors’ devices. Remove the ones you don’t use, especially on login and payment pages.',
          '**Lock down what remains.** Use a Content Security Policy and host scripts yourself where you can. Optimizely’s altered file came from its real address, so an allowlist alone wouldn’t have stopped it. Monitor scripts for unexpected changes too.',
          '**If you build a wallet,** assume the phone may be compromised. Support hardware signing, add delays or limits for large transfers, and never encourage people to screenshot a phrase.',
          '**Decide who does what before it happens.** Our [one-page incident plan](/breach-to-patch/one-page-incident-response-plan) takes about 30 minutes to fill in.',
        ],
      },

      { t: 'h2', text: 'What we still don’t know' },
      {
        t: 'ul',
        items: [
          '**How many people were hit.** No public report gives a reliable count of infected phones or a total amount stolen.',
          '**The exact route in the newest campaign.** Kaspersky points to ads or links inside Instagram, but says delivery isn’t confirmed.',
          '**Who is behind it.** Confiant believes MoldyRoost is one operation but can’t say whether a single crew or several customers run it. Kaspersky hasn’t publicly named the attackers in its campaign.',
          '**Whether newer versions are next.** Researchers have found unfinished files aimed at iOS 26. The published reports don’t show a working chain in use, so treat claims of one with caution, and keep updating.',
        ],
      },

      { t: 'h2', text: 'Questions people are asking' },
      { t: 'h3', text: 'Can I tell if my iPhone was infected?' },
      {
        t: 'p',
        text: 'Not easily. The malware removes crash logs, and iOS doesn’t let security apps inspect the system deeply. Unknown transactions, unfamiliar logins and messages you didn’t send are warning signs, but their absence isn’t proof. If you used an exposed version and have a lot to lose, act as if the phrase is gone.',
      },
      { t: 'h3', text: 'Is my money safe on an exchange?' },
      {
        t: 'p',
        text: 'An exchange account doesn’t have a seed phrase on your phone, but stolen passwords and login sessions can still open it. Use a passkey or security key, and turn on withdrawal address allowlisting.',
      },
      { t: 'h3', text: 'Does this affect Android?' },
      {
        t: 'p',
        text: 'These two kits are built for iPhones. Android has its own wallet-stealing malware, so the advice about updates, seed phrases and hardware wallets applies there too.',
      },
      { t: 'h3', text: 'Would a VPN or antivirus app have stopped it?' },
      {
        t: 'p',
        text: 'Don’t rely on it. A filter may block web addresses already known to be bad, but these campaigns rotate through hundreds. Updating removes the hole itself.',
      },

      { t: 'h2', text: 'The takeaway' },
      {
        t: 'p',
        text: 'The most worrying part of this story is also the most hopeful. These are some of the most advanced phone exploits ever made public, and **the defence is a free update that takes a few minutes**. Update your phone, get your seed phrase off it, and send this to the person in your life who has been tapping “Remind me later” since spring.',
      },

      { t: 'h2', text: 'Sources and further reading' },
      {
        t: 'ul',
        items: [
          '[Kaspersky: iPhone attacks using Coruna and DarkSword](https://www.kaspersky.com/about/press-releases/kaspersky-uncovers-iphone-attacks-using-coruna-and-darksword-to-steal-cryptocurrency-and-hijack-instagram-and-telegram-accounts), 21 December 2026',
          '[Confiant: MoldyRoost, a malvertising machine built to deliver iOS exploits](https://blog.confiant.com/p/moldyroost-a-malvertising-machine), 20 November 2026',
          '[Google Threat Intelligence: Coruna](https://cloud.google.com/blog/topics/threat-intelligence/coruna-powerful-ios-exploit-kit), 3 March 2026',
          '[Google Threat Intelligence: DarkSword](https://cloud.google.com/blog/topics/threat-intelligence/darksword-ios-exploit-chain), 18 March 2026',
          '[Kaspersky Securelist: Coruna and Operation Triangulation](https://securelist.com/coruna-framework-updated-operation-triangulation-exploit/119228/), March 2026',
          '[Malwarebytes: DarkSword patches come to iOS 18.7.7](https://www.malwarebytes.com/blog/news/2026/04/apple-expands-darksword-patches-to-ios-18-7-7), April 2026',
          '[Cyber Press: Censys findings on an exposed server](https://cyberpress.org/darksword-coruna-targets-crypto-wallets/)',
          '[SecureWorld: the Optimizely script hijack](https://www.secureworld.io/industry-news/third-party-script-hijack-optimjack), November 2026',
          '[Apple: security releases](https://support.apple.com/en-us/100100) and [iOS 27.3.1 security content](https://support.apple.com/en-us/150281)',
        ],
      },
      {
        t: 'p',
        text: 'This report reflects public research available on 22 December 2026. The story is still moving, so check Apple’s page for the newest release. It’s general security guidance, not financial or legal advice.',
      },
    ],
  },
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
