const file = (f: string) => `/work/${f}.webp`

export type Shot = { src: string; alt: string }

export type CaseStudy = {
  slug: string
  name: string
  /** Headline used on the work page and at the top of the case study */
  title: string
  summary: string
  url: string
  year: string
  category: 'Product' | 'Web'
  tags: string[]
  /** Brand colour of the project, and the soft background behind its screenshots */
  accent: string
  tint: string
  /** Set when the tint is dark, so text and frames on top of it turn light */
  dark?: boolean
  cover: Shot
  mobile: Shot
  facts: { label: string; value: string }[]
  challenge: string
  context: string
  goals: string[]
  process: { title: string; text: string }[]
  decisions: { title: string; text: string; shot: Shot }[]
  identity: { text: string; palette: { name: string; hex: string }[]; type: { name: string; use: string }[] }
  engineering: { title: string; text: string }[]
  outcome: { text: string; stats: { value: string; label: string }[]; next: string }
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'lumbra',
    name: 'Lumbra',
    title: 'A crypto wallet that explains itself before it asks for trust',
    summary:
      'Lumbra is a self-custody wallet that runs in the browser. We created the brand, the 3D artwork, the landing page and the working wallet behind it, from making a recovery phrase to following a payment on a public explorer.',
    url: 'https://uselumbra.pages.dev',
    year: '2026',
    category: 'Product',
    tags: ['Product Design', 'Software Engineering', 'Branding', '3D Art'],
    accent: '#ff6a13',
    tint: '#f6e7db',
    cover: { src: file('lumbra-cover'), alt: 'Lumbra homepage: the crypto wallet only you can open' },
    mobile: { src: file('lumbra-mobile'), alt: 'Lumbra on a phone, showing the payment review screen' },
    facts: [
      { label: 'Project', value: 'Brand, website and web app' },
      { label: 'What we did', value: 'Strategy, design, 3D art, engineering' },
      { label: 'Platform', value: 'Web, on desktop and mobile' },
      { label: 'Built with', value: 'Next.js, TypeScript, viem' },
      { label: 'Status', value: 'Live on test networks' },
    ],
    challenge: 'Most crypto wallets ask for complete trust from someone who has no way to judge whether they deserve it.',
    context:
      'A new user is handed twelve words, a warning and a long string of letters, then told that a mistake can’t be undone. Lumbra had to feel calm at exactly the moments that usually cause panic, and be honest about what it can and can’t do yet.',
    goals: [
      'Let someone create a wallet without an account, an email or a download',
      'Show the full cost of a payment before anything moves',
      'Explain how keys are kept in words a first-time user understands',
      'Give beginners a safe place to practise',
    ],
    process: [
      { title: 'Find the scary moments', text: 'We mapped the steps where a first-time user is most likely to freeze: saving the phrase, sending money and coming back to a locked wallet.' },
      { title: 'Design the calm version', text: 'Each of those moments got one screen, one decision and plain wording, with the details visible instead of hidden behind a link.' },
      { title: 'Build the real thing', text: 'We built the wallet itself, then based the landing page’s phone screens on it, so the marketing matches the product.' },
    ],
    decisions: [
      {
        title: 'Every payment stops for a review',
        text: 'Before anything is signed, Lumbra shows the address, the amount, the network and the most the fee could be. Nothing moves until the user confirms, and changing something is always one tap away.',
        shot: { src: file('lumbra-review'), alt: 'Lumbra payment review with amount, address, network and maximum fee' },
      },
      {
        title: 'The phone stays still while the story moves',
        text: 'On the landing page one phone stays pinned while colour panels scroll beneath it. Visitors walk through sending, receiving and tracking without ever losing sight of the product.',
        shot: { src: file('lumbra-activity'), alt: 'Lumbra activity screen showing pending and confirmed payments' },
      },
      {
        title: 'Security you can picture',
        text: 'Encryption is hard to sell in words. We modelled objects for each idea, such as a plate with twelve marks for the phrase and a sealed capsule for the encrypted copy, so the explanation sticks.',
        shot: { src: file('lumbra-keys'), alt: 'Three illustrated cards explaining how Lumbra keeps keys private' },
      },
      {
        title: 'The same wallet on a bigger screen',
        text: 'There’s nothing to install. On a laptop the wallet opens in a browser tab with room to breathe, keeping the same colours, labels and order as the phone so nobody has to learn it twice.',
        shot: { src: file('lumbra-desktop'), alt: 'The Lumbra wallet open in a desktop browser' },
      },
    ],
    identity: {
      text: 'Crypto tends to dress in dark blue and neon. Lumbra goes the other way: one confident orange on warm bone, with polished metal objects that make an invisible product feel solid.',
      palette: [
        { name: 'Orange', hex: '#ff6a13' },
        { name: 'Bone', hex: '#f4f0eb' },
        { name: 'Sand', hex: '#e6d8ca' },
        { name: 'Ink', hex: '#15100d' },
      ],
      type: [
        { name: 'Funnel Display', use: 'Headlines' },
        { name: 'Geist', use: 'Interface and body' },
      ],
    },
    engineering: [
      { title: 'Keys never leave the device', text: 'The recovery phrase is encrypted with AES-256 in the browser. Its key is derived from the password over 600,000 rounds, and only the sealed version is stored.' },
      { title: 'It locks itself', text: 'After ten idle minutes the unlocked phrase is dropped from memory and the password is needed again.' },
      { title: 'One address, three networks', text: 'Ethereum, Base and Arbitrum test networks share one address, with live balances and links to public explorers.' },
      { title: 'A standard phrase', text: 'Wallets use the common BIP-39 format, so people can restore them in other compatible apps and aren’t locked in.' },
    ],
    outcome: {
      text: 'Lumbra is live and usable today with free test coins. Anyone can create a wallet, send a payment and restore it from twelve words without risking money.',
      stats: [
        { value: '3', label: 'test networks supported' },
        { value: '0', label: 'accounts, emails or downloads needed' },
        { value: '6', label: 'plain-English guides written for launch' },
      ],
      next: 'An independent security audit comes before real money. The site says so openly, because a wallet should earn trust in that order.',
    },
  },
  {
    slug: 'madar',
    name: 'Madar',
    title: 'A luxury watch house that tells its story in Arabic first',
    summary:
      'Madar is a concept watch house whose four watches are named after stars the Arabs named. We created the brand, designed and modelled the watches in 3D, and built a cinematic website in Arabic and English.',
    url: 'https://usemadar.pages.dev',
    year: '2026',
    category: 'Web',
    tags: ['Web Design', 'Branding', '3D Art', 'Arabic & English'],
    accent: '#c98a4b',
    tint: '#14110d',
    dark: true,
    cover: { src: file('madar-cover'), alt: 'Madar homepage: Time is an orbit, over a close-up of a watch movement' },
    mobile: { src: file('madar-mobile'), alt: 'Madar’s Arabic homepage on a phone' },
    facts: [
      { label: 'Project', value: 'Concept brand and website' },
      { label: 'What we did', value: 'Naming, identity, 3D watches, engineering' },
      { label: 'Languages', value: 'Arabic and English' },
      { label: 'Built with', value: 'Next.js, TypeScript, Three.js' },
      { label: 'Status', value: 'Live' },
    ],
    challenge: 'Luxury sites made for Arab customers are often English sites, translated and flipped.',
    context:
      'The type feels like an afterthought and the story belongs somewhere else. Madar started from the opposite question: what would a watch house look like if Arabic came first and the watches themselves came from Arab astronomy and architecture?',
    goals: [
      'Make Arabic the main experience, with English as an equal second',
      'Give every watch its own character, colour and story',
      'Let people examine a watch closely without visiting a boutique',
      'Keep the pace slow and cinematic, the way luxury should feel',
    ],
    process: [
      { title: 'Start with the sky', text: 'Many of the brightest stars still carry Arabic names. We chose four, Suhail, Thurayya, Dabaran and Ayyuq, and let each one’s story shape a watch.' },
      { title: 'Design the watches', text: 'We modelled all four in 3D, drawing on eight-pointed stars, ten-fold lattices and Kufic numerals for their dials and movements.' },
      { title: 'Direct the site like a film', text: 'Close-up scenes open each chapter, and a drawn curtain carries visitors from one page to the next.' },
    ],
    decisions: [
      {
        title: 'Arabic sets the layout',
        text: 'The Arabic site lives at the main address and was designed right to left, with Kufic headlines that carry as much weight as the images. English is one tap away and stays on the same page.',
        shot: { src: file('madar-arabic'), alt: 'Madar’s Arabic homepage, laid out right to left' },
      },
      {
        title: 'Four watches, four worlds',
        text: 'Palm green, midnight blue, ember red and date brown. Each watch owns a colour that follows it through the site, so the collection reads as a family and no two pages feel the same.',
        shot: { src: file('madar-collection'), alt: 'The Madar collection: Suhail, Thurayya, Dabaran and Ayyuq' },
      },
      {
        title: 'A watch you can turn',
        text: 'On each watch page the photograph becomes a live 3D model. Drag it or use the arrow keys to see the case from any side. Its hands show the visitor’s own time.',
        shot: { src: file('madar-viewer'), alt: 'The Suhail watch page with its live 3D viewer' },
      },
      {
        title: 'Details worth leaning in for',
        text: 'The house page slows down to explain the craft, one close-up at a time, from raised gold numerals to the star-shaped cage that turns with the tourbillon.',
        shot: { src: file('madar-numerals'), alt: 'Close-up of Madar’s raised gold Kufic numerals' },
      },
    ],
    identity: {
      text: 'A geometric Kufic wordmark sits on near-black, lit by the metal of each watch. The interface stays quiet so the gold does the talking.',
      palette: [
        { name: 'Night', hex: '#070706' },
        { name: 'Paper', hex: '#f4efe6' },
        { name: 'Gold', hex: '#e3b871' },
        { name: 'Rose gold', hex: '#d9946f' },
      ],
      type: [
        { name: 'Reem Kufi', use: 'Arabic headlines' },
        { name: 'Tenor Sans', use: 'English headlines' },
        { name: 'IBM Plex Sans Arabic', use: 'Body text in both languages' },
      ],
    },
    engineering: [
      { title: 'One model, many uses', text: 'The same 3D watches produce the still images, the looping films and the live viewer, so every view of a watch matches.' },
      { title: 'True two-way layout', text: 'Spacing, navigation and motion follow the reading direction, so neither language is a patched copy of the other.' },
      { title: 'Motion people can control', text: 'A pause button stops the films, and visitors who ask their device for less motion get a calmer site.' },
      { title: 'Enquiries built in', text: 'The appointment form accepts Arabic or Western digits and prepares an email with the visitor’s details.' },
    ],
    outcome: {
      text: 'Madar is live as a complete bilingual site: a home film, the collection, four watch pages, the story of the house and an appointment page. The watches exist only as 3D models, and everything visitors see was made for the project.',
      stats: [
        { value: '4', label: 'original watches, designed and modelled' },
        { value: '2', label: 'languages, right to left and left to right' },
        { value: '6', label: 'film scenes on the homepage' },
      ],
      next: 'The same approach suits any maker whose product deserves a closer look, long before the first photo shoot.',
    },
  },
  {
    slug: 'perla',
    name: 'Perla',
    title: 'Making a crypto vault feel as friendly as a seaside postcard',
    summary:
      'Perla is a vault for holding, moving and protecting crypto. We created the name, the identity and a playful launch site where a clam guards its pearl and every feature is shown in motion.',
    url: 'https://useperla.pages.dev',
    year: '2026',
    category: 'Web',
    tags: ['Web Design', 'Branding', 'Motion', '3D Art'],
    accent: '#1f6bff',
    tint: '#dceaff',
    cover: { src: file('perla-cover'), alt: 'Perla homepage: keep your coins somewhere only you can open' },
    mobile: { src: file('perla-mobile'), alt: 'Perla on a phone, with its clam and pearl' },
    facts: [
      { label: 'Project', value: 'Brand and launch website' },
      { label: 'What we did', value: 'Naming, identity, motion, 3D art, engineering' },
      { label: 'Platform', value: 'Web, on desktop and mobile' },
      { label: 'Built with', value: 'Next.js, TypeScript' },
      { label: 'Status', value: 'Site live, app to follow' },
    ],
    challenge: 'Security products usually sell themselves with fear: padlocks, hackers and dark screens.',
    context:
      'That works for experts and frightens everyone else. Perla needed to make safety feel warm, explain more than a dozen features without a wall of text, and give people a reason to keep scrolling.',
    goals: [
      'Turn “security” into something friendly and memorable',
      'Explain thirteen features without long paragraphs',
      'Make the page itself fun to play with',
      'Keep it comfortable for people who prefer less motion',
    ],
    process: [
      { title: 'Find the metaphor', text: 'A clam protects one precious thing and only opens when it wants to. That gave us the name, the logo, the mascot and the tone of voice.' },
      { title: 'Sort the features', text: 'We grouped everything into three plain verbs: hold, move and protect. Each became a chapter with its own deck of cards.' },
      { title: 'Animate the meaning', text: 'Motion had to explain something. A balance counts up, a receipt prints, and a withdrawal timer can be stopped.' },
    ],
    decisions: [
      {
        title: 'Cards that demonstrate themselves',
        text: 'Each feature gets one sentence and one small scene. Cards fan out from a deck as you arrive, then play the feature they describe, so you see a time lock instead of reading about one.',
        shot: { src: file('perla-cards'), alt: 'Perla feature cards for balance, savings pockets and time locks' },
      },
      {
        title: 'A pile of coins you can throw',
        text: 'Between chapters sits a pit of coins with real weight. Push them with the cursor, drag and throw them, or tap to make them jump. It’s a playful way to say that Perla takes every coin.',
        shot: { src: file('perla-pit'), alt: 'A pit of colourful coins visitors can throw around' },
      },
      {
        title: 'A day at sea',
        text: 'As you scroll, a clock runs from morning to midnight while the sky changes over the water. Four short moments show how the vault fits into an ordinary day.',
        shot: { src: file('perla-day'), alt: 'A morning scene at sea with a large clock reading 08:20' },
      },
      {
        title: 'Three locks, drawn as one',
        text: 'Your phone, your face and your passcode become three rings around a pearl. They turn into line as you scroll, and the idea of layered security lands in seconds.',
        shot: { src: file('perla-rings'), alt: 'Three rings labelled phone, face and passcode around a pearl' },
      },
    ],
    identity: {
      text: 'Ocean blues carry the trust and a sunny yellow brings the warmth. The clam appears everywhere, even inside the headlines, where its pearl follows the cursor.',
      palette: [
        { name: 'Blue', hex: '#1f6bff' },
        { name: 'Sky', hex: '#eef5ff' },
        { name: 'Sun', hex: '#ffc93d' },
        { name: 'Navy', hex: '#0a1c4d' },
      ],
      type: [{ name: 'Schibsted Grotesk', use: 'Everything, from the logo to the fees' }],
    },
    engineering: [
      { title: 'Motion without the weight', text: 'The decks, the coin physics and the scroll scenes are all hand-written, with no animation or interface libraries to download.' },
      { title: 'Scroll that keeps its pace', text: 'One scroll gesture plays one step, however hard you swipe, so nobody races past the story.' },
      { title: 'Original 3D artwork', text: 'The clam, coins, key and lock were modelled and rendered for Perla, then compressed for the web.' },
      { title: 'Calm by request', text: 'Visitors who ask their device for less motion get finished, still scenes with nothing missing.' },
    ],
    outcome: {
      text: 'Perla’s launch site is live. It gives the product a voice, a face and a clear story to tell before the app arrives.',
      stats: [
        { value: '13', label: 'features explained in one line each' },
        { value: '3', label: 'interactive scenes between the chapters' },
        { value: '0', label: 'interface or animation libraries' },
      ],
      next: 'The vault app is the next chapter, and it starts with a brand people can already recognise.',
    },
  },
]
