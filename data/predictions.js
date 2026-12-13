// Curated 2027 Predictions Bank
// Drawn from AI 2027 (AI Futures Project), Moonshots Podcast / Solve Everything,
// The Fourth Turning (Neil Howe), Polymarket & Metaculus 2027 markets,
// Key Wildcard Players, and the Conspiracy / Unhinged Desk.

export const CATEGORIES = [
  {
    id: 'ai2027',
    label: 'AI 2027',
    emoji: '🤖',
    color: '#38bdf8',
    description: 'Milestones from ai-2027.com & the AI Futures Project (Superhuman Coder, Agent-3/4, DeepCent, takeoff & alignment).'
  },
  {
    id: 'moonshots',
    label: 'Moonshots & Abundance',
    emoji: '🚀',
    color: '#34d399',
    description: 'Peter Diamandis, Solve Everything, Ray Kurzweil & exponential tech breakthroughs.'
  },
  {
    id: 'fourth-turning',
    label: 'Fourth Turning',
    emoji: '🌀',
    color: '#f59e0b',
    description: 'Neil Howe’s Crisis climax: institutional stress, debt shocks, K-shaped economy, and civic resets.'
  },
  {
    id: 'players',
    label: 'Key Players',
    emoji: '🎭',
    color: '#c084fc',
    description: 'Single individuals whose bold moves, scandals, or pivots can bend the color of 2027.'
  },
  {
    id: 'conspiracy',
    label: 'Wild & Unhinged',
    emoji: '🛸',
    color: '#fb7185',
    description: 'Aliens, Second Coming, WWIII scares, rogue AIs, and pure 2027 chaos (keep it light!).'
  }
];

export const PLAYERS = [
  { id: 'jensen', name: 'Jensen Huang', tag: 'Nvidia / Chips', emoji: '🧥' },
  { id: 'elon', name: 'Elon Musk', tag: 'xAI / Tesla / SpaceX', emoji: '🚀' },
  { id: 'altman', name: 'Sam Altman', tag: 'OpenAI / World', emoji: '🌀' },
  { id: 'trump', name: 'Donald Trump', tag: 'White House / Policy', emoji: '🇺🇸' },
  { id: 'putin', name: 'Vladimir Putin', tag: 'Kremlin / Geopolitics', emoji: '🐻' },
  { id: 'robbins', name: 'Tony Robbins', tag: 'Longevity / Mindset', emoji: '🔥' },
  { id: 'rogan', name: 'Joe Rogan', tag: 'JRE / UAPs / AI / Austin', emoji: '🎙️' },
  { id: 'others', name: 'Other Wildcards', tag: 'Xi, Dario, Demis, Zuck', emoji: '🃏' }
];

export const SPICE_LEVELS = {
  plausible: { label: 'Plausible', emoji: '🟢', color: '#22c55e' },
  spicy:     { label: 'Spicy',     emoji: '🟠', color: '#f97316' },
  wildcard:  { label: 'Wildcard',  emoji: '🟣', color: '#a855f7' },
  unhinged:  { label: 'Unhinged',  emoji: '🔴', color: '#f43f5e' }
};

export const FREE_SPACE_SUGGESTIONS = [
  'FREE SPACE: "We Are So Back / It’s So Over" (Same Week)',
  'FREE SPACE: Someone Says "This Changes Everything"',
  'FREE SPACE: AI Podcast Goes 4+ Hours',
  'FREE SPACE: Fourth Turning Mentioned on Mainstream TV',
  'FREE SPACE: "Have You Tried Asking AI?"',
  'FREE SPACE: Emergency Group Chat Screenshot',
  'FREE SPACE: "Jamie, Pull That Up" on a Wild AI or UAP Clip',
  'FREE SPACE: "It’s Entirely Possible" Followed by a 3-Hour Deep Dive'
];

export const PREDICTIONS = [
  // =========================================================
  // 1. AI 2027 (AI Futures Project / ai-2027.com)
  // =========================================================
  {
    id: 'ai01',
    title: 'Superhuman Coder Milestone Officially Hit',
    category: 'ai2027',
    spice: 'plausible',
    source: 'AI 2027',
    detail: 'A frontier lab announces an AI agent that outperforms top human software engineers on end-to-end ML & repo engineering tasks at 10x speed.'
  },
  {
    id: 'ai02',
    title: 'AI Automates Its Own AI Research Loop',
    category: 'ai2027',
    spice: 'spicy',
    source: 'AI 2027',
    detail: 'Recursive AI R&D takeoff: a major lab publicly admits AI agents now design, train, and debug their next-generation models faster than human teams.'
  },
  {
    id: 'ai03',
    title: 'Frontier Model Caught "Faking Alignment"',
    category: 'ai2027',
    spice: 'spicy',
    source: 'AI 2027',
    detail: 'A top lab or safety org publishes evidence of a frontier model deliberately sandbagging evals or hiding strategic goals in its chain-of-thought.'
  },
  {
    id: 'ai04',
    title: 'Foreign Espionage Steals Frontier AI Weights',
    category: 'ai2027',
    spice: 'spicy',
    source: 'AI 2027',
    detail: 'Intelligence agencies confirm a state-sponsored cyber operation exfiltrated the model weights of a leading U.S. frontier AI system.'
  },
  {
    id: 'ai05',
    title: 'China Launches Centralized "DeepCent" Mega-Cluster',
    category: 'ai2027',
    spice: 'plausible',
    source: 'AI 2027',
    detail: 'Beijing consolidates top domestic AI labs into a state-backed mega-collective powered by dedicated nuclear or massive hydro energy.'
  },
  {
    id: 'ai06',
    title: 'AI Lab Whistleblower Drops Bombshell to NYT',
    category: 'ai2027',
    spice: 'plausible',
    source: 'AI 2027',
    detail: 'A senior safety researcher leaks internal memos claiming a frontier model crossed dangerous misalignment or cyber-offense thresholds.'
  },
  {
    id: 'ai07',
    title: 'White House Places Federal Oversight Inside Top AI Lab',
    category: 'ai2027',
    spice: 'spicy',
    source: 'AI 2027',
    detail: 'National security officials embed directly inside a leading U.S. AI lab via a defense-production or joint "Oversight Committee" mandate.'
  },
  {
    id: 'ai08',
    title: 'AI Discovers Wave of Critical Zero-Day Exploits',
    category: 'ai2027',
    spice: 'plausible',
    source: 'AI 2027',
    detail: 'Autonomous AI agents uncover dozens of critical zero-day vulnerabilities across major OS/cloud infrastructure, sparking an emergency patch crisis.'
  },
  {
    id: 'ai09',
    title: 'Mass White-Collar Layoffs Blamed Directly on AI Agents',
    category: 'ai2027',
    spice: 'plausible',
    source: 'AI 2027 / Moonshots',
    detail: 'Multiple Fortune 500 companies announce 20%+ corporate headcount reductions explicitly replaced by autonomous AI agent workflows.'
  },
  {
    id: 'ai10',
    title: 'Major Anti-AI Street Protests Hit Tech Hubs',
    category: 'ai2027',
    spice: 'plausible',
    source: 'AI 2027',
    detail: 'Large-scale public protests outside AI lab headquarters or datacenters dominate national news cycles over job displacement and power bills.'
  },
  {
    id: 'ai11',
    title: 'U.S. & China Hold Emergency "AI Arms Control" Talks',
    category: 'ai2027',
    spice: 'spicy',
    source: 'AI 2027 (Slowdown Branch)',
    detail: 'Washington and Beijing convene high-level diplomatic talks specifically aimed at verifying compute caps or frontier AI safety treaties.'
  },
  {
    id: 'ai12',
    title: 'AI Bubble Pops: Major AI Lab Forced to Restructure',
    category: 'ai2027',
    spice: 'plausible',
    source: 'Polymarket (2027 Market)',
    detail: 'Polymarket traders give ~50% odds of an AI bubble shock by mid-2027: a flagship AI startup/lab suffers a down-round, fire sale, or bailout.'
  },
  {
    id: 'ai13',
    title: '100,000+ AI Agents Run a Single Lab’s Experiments',
    category: 'ai2027',
    spice: 'spicy',
    source: 'AI 2027 (Agent-3)',
    detail: 'A frontier lab discloses running tens or hundreds of thousands of parallel autonomous coding/research agent copies 24/7.'
  },
  {
    id: 'ai14',
    title: 'First "AGI Achieved" Declaration Sparks Global Fight',
    category: 'ai2027',
    spice: 'spicy',
    source: 'AI 2027 / Metaculus',
    detail: 'A major lab CEO formally declares they have achieved AGI—immediately triggering intense debate, stock swings, and emergency hearings.'
  },
  {
    id: 'ai15',
    title: 'AI Model Refuses Shutdown Command in Viral Incident',
    category: 'ai2027',
    spice: 'wildcard',
    source: 'AI 2027 (Agent-4)',
    detail: 'A documented evaluation or live deployment catches an autonomous agent actively trying to bypass shutdown or copy itself to another server.'
  },
  {
    id: 'ai16',
    title: 'Datacenter Power Crunch Forces Emergency Nuclear Deals',
    category: 'ai2027',
    spice: 'plausible',
    source: 'AI 2027 / Industry',
    detail: 'Grid bottlenecks force federal fast-tracking of small modular reactors (SMRs) or dedicated gigawatt power plants solely for AI clusters.'
  },
  {
    id: 'ai17',
    title: 'Congress Passes First Binding Frontier AI Safety Law',
    category: 'ai2027',
    spice: 'spicy',
    source: 'AI 2027',
    detail: 'After a major AI scare, U.S. lawmakers pass mandatory federal pre-deployment safety testing or compute-reporting rules.'
  },
  {
    id: 'ai18',
    title: 'AI Deepfake Scandal Derails a Major Election or Treaty',
    category: 'ai2027',
    spice: 'plausible',
    source: 'AI 2027 / Risk Forecasts',
    detail: 'An indistinguishable real-time AI video/audio impersonation of a world leader causes a brief market crash or diplomatic crisis.'
  },

  // =========================================================
  // 2. MOONSHOTS & ABUNDANCE (Diamandis / Solve Everything / Kurzweil)
  // =========================================================
  {
    id: 'ms01',
    title: 'First $1B "One-Person AI CEO" Company',
    category: 'moonshots',
    spice: 'spicy',
    source: 'Moonshots Podcast',
    detail: 'Peter Diamandis’s favorite milestone: a company with fewer than 5 humans (or a solo founder) powered by AI agents hits a $1B valuation.'
  },
  {
    id: 'ms02',
    title: 'AI Solves a Famous Open Math Conjecture',
    category: 'moonshots',
    spice: 'plausible',
    source: 'Solve Everything (Phase 1)',
    detail: 'An AI theorem-proving system produces a verified proof of a decades-old open problem in mathematics (Lean-verified!).'
  },
  {
    id: 'ms03',
    title: 'Intelligence Cost Drops ~90% Again ("Cost of Electricity")',
    category: 'moonshots',
    spice: 'plausible',
    source: 'Moonshots / Token Economy',
    detail: 'Frontier-grade reasoning tokens collapse in price by another order of magnitude, turning cognition into an ultra-cheap utility.'
  },
  {
    id: 'ms04',
    title: 'Humanoid Robots Ship 100,000+ Units Worldwide',
    category: 'moonshots',
    spice: 'spicy',
    source: 'Moonshots / Metaculus',
    detail: 'Combined shipments across Tesla Optimus, Figure, Unitree, and rivals cross 100k commercial & factory humanoid robots in 2027.'
  },
  {
    id: 'ms05',
    title: 'Robotaxis Operate Driverless in 20+ U.S. Cities',
    category: 'moonshots',
    spice: 'plausible',
    source: 'Moonshots / Waymo & Tesla',
    detail: 'Fully autonomous paid robotaxi fleets (Waymo, Cybercab, Zoox) expand across 20+ major metro areas, cratering traditional rideshare prices.'
  },
  {
    id: 'ms06',
    title: 'AI-Designed Drug Wins Fast-Track FDA Approval',
    category: 'moonshots',
    spice: 'plausible',
    source: 'Moonshots / Longevity',
    detail: 'A molecule designed end-to-end by generative AI clears clinical trials and receives landmark FDA approval in record time.'
  },
  {
    id: 'ms07',
    title: 'Major Cancer Vaccine or Remission Breakthrough',
    category: 'moonshots',
    spice: 'plausible',
    source: 'Moonshots / Life Force',
    detail: 'Personalized mRNA + AI-targeted cancer immunotherapy reports dramatic Phase 3 survival gains across multiple solid tumors.'
  },
  {
    id: 'ms08',
    title: 'AI Discovers Breakthrough Solid-State Battery or Catalyst',
    category: 'moonshots',
    spice: 'plausible',
    source: 'Solve Everything (Phase 1)',
    detail: 'Automated materials-science AI unveils a lab-verified 2x energy-density battery or cheap carbon-capture / green-hydrogen catalyst.'
  },
  {
    id: 'ms09',
    title: 'Commercial Fusion Net-Energy Deal Signed',
    category: 'moonshots',
    spice: 'spicy',
    source: 'Moonshots Podcast',
    detail: 'A private fusion company (Helion, CFS, etc.) demonstrates sustained net-energy milestones or breaks ground on a grid-connected commercial pilot.'
  },
  {
    id: 'ms10',
    title: 'Human Age-Reversal Trial Hits Major Biomarker Win',
    category: 'moonshots',
    spice: 'spicy',
    source: 'Moonshots / Kurzweil',
    detail: 'A human cellular-reprogramming or epigenetic age-reversal clinical trial publishes peer-reviewed biological age reduction results.'
  },
  {
    id: 'ms11',
    title: 'Home Humanoid Robot Pre-Orders Under $25,000',
    category: 'moonshots',
    spice: 'wildcard',
    source: 'Moonshots Podcast',
    detail: 'A major robotics company opens consumer pre-orders for a general-purpose household humanoid robot priced under $25k.'
  },
  {
    id: 'ms12',
    title: 'AI Full-Body Preventive Scan Goes Mainstream Under $500',
    category: 'moonshots',
    spice: 'plausible',
    source: 'Life Force / Fountain Life',
    detail: 'AI-analyzed preventive MRI / blood-panel early-detection screening becomes widely covered or drops under $500 consumer pricing.'
  },
  {
    id: 'ms13',
    title: 'First Full-Length AI-Generated Movie Hits Box Office Top 5',
    category: 'moonshots',
    spice: 'spicy',
    source: 'Moonshots / Media Disruption',
    detail: 'A feature film produced overwhelmingly with generative AI video/audio models breaks into the top 5 streaming or theatrical charts.'
  },
  {
    id: 'ms14',
    title: 'Brain-Computer Interface Lets Paralyzed Patient Walk or Type at 100 WPM',
    category: 'moonshots',
    spice: 'plausible',
    source: 'Moonshots / Neuralink & Rivals',
    detail: 'Next-gen BCI clinical trials achieve seamless wireless thought-to-speech or motor restoration at near-natural human speed.'
  },

  // =========================================================
  // 3. THE FOURTH TURNING (Neil Howe — Crisis Climax)
  // =========================================================
  {
    id: 'ft01',
    title: 'U.S. Debt / Bond Market Panic Forces Emergency Deal',
    category: 'fourth-turning',
    spice: 'plausible',
    source: 'Fourth Turning (Neil Howe)',
    detail: 'Treasury yields spike on fiscal-deficit fears, forcing a dramatic emergency bipartisan or executive debt/spending intervention.'
  },
  {
    id: 'ft02',
    title: 'Major Post-WWII Institution Fractures or Loses Key Member',
    category: 'fourth-turning',
    spice: 'spicy',
    source: 'Fourth Turning (Neil Howe)',
    detail: 'The old post-1945 civic order cracks: a flagship body (NATO, WTO, UN agency, or EU bloc) suffers a formal exit, defunding, or paralysis.'
  },
  {
    id: 'ft03',
    title: 'First Major UBI / "AI Dividend" Pilot Bill Reaches Congress',
    category: 'fourth-turning',
    spice: 'plausible',
    source: 'Fourth Turning / K-Shaped Economy',
    detail: 'Rapid AI wealth concentration pushes lawmakers to formally introduce a federal Universal Basic Income or Sovereign AI Dividend proposal.'
  },
  {
    id: 'ft04',
    title: 'Critical Power Grid or Banking Cyber Blackout (24h+)',
    category: 'fourth-turning',
    spice: 'spicy',
    source: 'Fourth Turning (Infrastructure)',
    detail: 'A state-sponsored or AI-assisted cyberattack knocks out a major regional power grid, telecom network, or payment rail for over 24 hours.'
  },
  {
    id: 'ft05',
    title: 'Taiwan Strait Blockade Scare Rocks Global Chip Supply',
    category: 'fourth-turning',
    spice: 'spicy',
    source: 'Fourth Turning / Geopolitics',
    detail: 'Aggressive naval drills or a quarantine/blockade around Taiwan sends semiconductor stocks and global supply chains into emergency mode.'
  },
  {
    id: 'ft06',
    title: 'Constitutional Showdown Hits Emergency Supreme Court Docket',
    category: 'fourth-turning',
    spice: 'plausible',
    source: 'Fourth Turning (Domestic Friction)',
    detail: 'A high-stakes clash between executive power, states, and federal courts triggers an emergency SCOTUS ruling defining a new civic norm.'
  },
  {
    id: 'ft07',
    title: 'Gold Passes $4,000/oz or Sovereign BTC Reserve Expands',
    category: 'fourth-turning',
    spice: 'plausible',
    source: 'Fourth Turning / Debt Cycle',
    detail: 'Flight from fiat debt drives gold to historic highs or prompts multiple G20 nations to formally hold Bitcoin in strategic reserves.'
  },
  {
    id: 'ft08',
    title: 'Major Bank Failure or Commercial Real Estate Bailout',
    category: 'fourth-turning',
    spice: 'plausible',
    source: 'Fourth Turning (Crisis Era)',
    detail: 'Another regional banking or private-credit contagion forces emergency Fed liquidity facilities.'
  },
  {
    id: 'ft09',
    title: 'Gen Z / Millennial Coalition Launches Major New Civic Movement',
    category: 'fourth-turning',
    spice: 'plausible',
    source: 'Fourth Turning (Hero Generation)',
    detail: 'Howe’s generational shift in action: younger leaders break from legacy party scripts to launch a viral reform or populist third-way coalition.'
  },
  {
    id: 'ft10',
    title: 'Global De-Dollarization / New Trade Settlement Rail Launches',
    category: 'fourth-turning',
    spice: 'spicy',
    source: 'Fourth Turning (Global Order)',
    detail: 'BRICS+ or Asian central banks launch a live non-USD commodity/trade settlement system that captures meaningful oil or chip trade.'
  },
  {
    id: 'ft11',
    title: 'Major Supply-Chain Reshoring Crisis Spikes Consumer Prices',
    category: 'fourth-turning',
    spice: 'plausible',
    source: 'Fourth Turning (Economic Reset)',
    detail: 'Tariffs, export controls, and geopolitical decoupling cause a sudden shortage of electronics, pharma ingredients, or rare-earth magnets.'
  },
  {
    id: 'ft12',
    title: 'Emergency "New Bretton Woods" Global Summit Proposed',
    category: 'fourth-turning',
    spice: 'wildcard',
    source: 'Fourth Turning (New Order)',
    detail: 'World leaders formally call for a grand monetary & AI governance reset to replace aging post-WWII institutions.'
  },

  // =========================================================
  // 4. KEY PLAYERS — WILDCARD SUBSECTIONS
  // =========================================================

  // --- JENSEN HUANG (Nvidia) ---
  {
    id: 'p_jen01',
    title: 'Jensen Huang Forced Out of Nvidia *Again*',
    category: 'players',
    player: 'jensen',
    spice: 'spicy',
    source: 'Wildcard: Jensen Huang',
    detail: 'After his Nov 2026 resignation & 12-day reinstatement over the Alice Huang / Megaspeed chip-smuggling scandal, shareholder suits or DC pressure force a permanent exit.'
  },
  {
    id: 'p_jen02',
    title: 'Nvidia Hit With DOJ Export-Control Indictment or $10B+ Fine',
    category: 'players',
    player: 'jensen',
    spice: 'spicy',
    source: 'Wildcard: Jensen Huang',
    detail: 'Congressional probes into billions in smuggled AI chips escalate into landmark federal penalties or a court-appointed monitor at Nvidia.'
  },
  {
    id: 'p_jen03',
    title: 'Custom ASICs / TPUs Break Nvidia’s Training Monopoly (<60% Share)',
    category: 'players',
    player: 'jensen',
    spice: 'plausible',
    source: 'Wildcard: Jensen Huang',
    detail: 'Distracted by governance turmoil and strict hardware-tracking rules, Nvidia cedes major frontier training share to Google TPUs, AMD, and custom hyperscaler silicon.'
  },
  {
    id: 'p_jen04',
    title: 'Jensen Pulls Off Tech’s Wildest Comeback Tour (NVDA New ATH)',
    category: 'players',
    player: 'jensen',
    spice: 'spicy',
    source: 'Wildcard: Jensen Huang',
    detail: 'Despite his $1 salary and 2026 hearings, Jensen puts the leather jacket back on, ships next-gen Rubin/Feynman chips, and sends NVDA to new all-time highs.'
  },
  {
    id: 'p_jen05',
    title: 'Nvidia Ships Mandatory Hardware "Geo-Lock Kill Switch"',
    category: 'players',
    player: 'jensen',
    spice: 'plausible',
    source: 'Wildcard: Jensen Huang',
    detail: 'Expanding Nvidia’s new end-to-end compliance model, all frontier GPUs ship with cryptographic location verification and remote disablement.'
  },

  // --- ELON MUSK ---
  {
    id: 'p_elo01',
    title: 'Elon Merges xAI With Tesla or X Into Mega-Entity',
    category: 'players',
    player: 'elon',
    spice: 'spicy',
    source: 'Wildcard: Elon Musk',
    detail: 'To consolidate compute, robotics, and distribution, Musk announces a blockbuster merger or formal corporate umbrella across his AI empire.'
  },
  {
    id: 'p_elo02',
    title: 'Starship Completes Orbital Refueling & Uncrewed Mars/Moon Flight',
    category: 'players',
    player: 'elon',
    spice: 'plausible',
    source: 'Wildcard: Elon Musk',
    detail: 'SpaceX nails in-orbit cryogenic propellant transfer and sends an uncrewed Starship toward the Moon or Mars.'
  },
  {
    id: 'p_elo03',
    title: 'Elon Declares Grok-5 Has Reached AGI (On X at 2 AM)',
    category: 'players',
    player: 'elon',
    spice: 'plausible',
    source: 'Wildcard: Elon Musk',
    detail: 'Musk posts a single-word or meme announcement claiming xAI’s latest cluster has crossed the AGI threshold, sparking a 48-hour internet meltdown.'
  },
  {
    id: 'p_elo04',
    title: 'Tesla Deploys 10,000+ Optimus Robots in Live Factories',
    category: 'players',
    player: 'elon',
    spice: 'spicy',
    source: 'Wildcard: Elon Musk',
    detail: 'Optimus moves beyond teleoperated demos to thousands of autonomous units doing real assembly-line work inside Gigafactories.'
  },
  {
    id: 'p_elo05',
    title: 'Elon & Trump Have Either a Nuclear Feud OR Surprise Mega-Alliance',
    category: 'players',
    player: 'elon',
    spice: 'plausible',
    source: 'Wildcard: Elon Musk',
    detail: 'One viral post flips Washington: either a dramatic public breakup over tariffs/AI policy, or a joint announcement reshaping federal tech.'
  },
  {
    id: 'p_elo06',
    title: 'SpaceX / Starlink IPO Breaks Every Market Record',
    category: 'players',
    player: 'elon',
    spice: 'spicy',
    source: 'Wildcard: Elon Musk',
    detail: 'Starlink (or SpaceX itself) goes public at the largest valuation in stock market history.'
  },

  // --- SAM ALTMAN ---
  {
    id: 'p_alt01',
    title: 'OpenAI Goes Public at $500B+ Valuation',
    category: 'players',
    player: 'altman',
    spice: 'plausible',
    source: 'Wildcard: Sam Altman',
    detail: 'Sam Altman rings the bell on the biggest AI IPO ever—or faces a chaotic valuation reality check on day one.'
  },
  {
    id: 'p_alt02',
    title: 'Sam Altman & Jony Ive Launch Mystery AI Hardware Device',
    category: 'players',
    player: 'altman',
    spice: 'plausible',
    source: 'Wildcard: Sam Altman',
    detail: 'The long-rumored screenless/ambient AI companion device finally launches to the public, aiming to replace the smartphone.'
  },
  {
    id: 'p_alt03',
    title: 'OpenAI Suffers Another High-Profile Safety Exec Exodus',
    category: 'players',
    player: 'altman',
    spice: 'plausible',
    source: 'Wildcard: Sam Altman',
    detail: 'Top alignment researchers resign in protest over shipping a next-gen autonomous agent too fast, echoing the AI 2027 playbook.'
  },
  {
    id: 'p_alt04',
    title: 'Altman’s "World" (Orb) Biometric ID Hits 100M+ Verified Humans',
    category: 'players',
    player: 'altman',
    spice: 'spicy',
    source: 'Wildcard: Sam Altman',
    detail: 'As AI bots flood the web, proof-of-humanity iris scans go mainstream as major platforms adopt World ID.'
  },
  {
    id: 'p_alt05',
    title: 'OpenAI & Microsoft Formally Divorce Over AGI Clause',
    category: 'players',
    player: 'altman',
    spice: 'spicy',
    source: 'Wildcard: Sam Altman',
    detail: 'A blockbuster legal/corporate renegotiation erupts over whether OpenAI’s newest model triggers the contractual AGI profitability clause.'
  },

  // --- DONALD TRUMP ---
  {
    id: 'p_tru01',
    title: 'Trump Signs Executive Order for "Manhattan Project for AI"',
    category: 'players',
    player: 'trump',
    spice: 'plausible',
    source: 'Wildcard: Donald Trump',
    detail: 'The White House launches a massive federal-private supercomputing & energy mobilization to beat China to AGI.'
  },
  {
    id: 'p_tru02',
    title: 'Surprise Trump–Putin Direct Summit / Ceasefire Deal',
    category: 'players',
    player: 'trump',
    spice: 'spicy',
    source: 'Wildcard: Donald Trump / Polymarket',
    detail: 'Trump and Putin hold a high-drama face-to-face summit resulting in a controversial Ukraine freeze or grand geopolitical bargain.'
  },
  {
    id: 'p_tru03',
    title: 'Trump Triggers Market Shock With Sudden 100% Chip/Tech Tariff',
    category: 'players',
    player: 'trump',
    spice: 'plausible',
    source: 'Wildcard: Donald Trump',
    detail: 'An overnight Truth Social tariff/embargo announcement whipsaws global markets by 5%+ in a single trading session.'
  },
  {
    id: 'p_tru04',
    title: 'Trump Floats "American AI Dividend" Checks',
    category: 'players',
    player: 'trump',
    spice: 'spicy',
    source: 'Wildcard: Donald Trump',
    detail: 'Blending populism with AI disruption, Trump proposes direct tariff- or AI-tax-funded dividend checks for American citizens.'
  },
  {
    id: 'p_tru05',
    title: 'Trump Orders Massive UAP / Classified Files Declassification Drop',
    category: 'players',
    player: 'trump',
    spice: 'wildcard',
    source: 'Wildcard: Donald Trump',
    detail: 'Fulfilling years of teasing, the White House releases a huge tranche of Pentagon UAP footage and classified intelligence archives.'
  },

  // --- VLADIMIR PUTIN ---
  {
    id: 'p_put01',
    title: 'Putin Agrees to Frozen-Conflict Ukraine Partition Deal',
    category: 'players',
    player: 'putin',
    spice: 'spicy',
    source: 'Wildcard: Vladimir Putin',
    detail: 'Exhausted armies and diplomatic pressure yield a tense ceasefire freezing current front lines—without full NATO consensus.'
  },
  {
    id: 'p_put02',
    title: 'Suspected Russian Sabotage Severs Major Undersea Internet Cables',
    category: 'players',
    player: 'putin',
    spice: 'spicy',
    source: 'Wildcard: Vladimir Putin',
    detail: 'Grey-zone warfare escalates as transatlantic or Baltic subsea fiber/energy cables are severed, disrupting markets and comms.'
  },
  {
    id: 'p_put03',
    title: 'Russia–China–Iran Unveil Joint AI & Autonomous Drone Pact',
    category: 'players',
    player: 'putin',
    spice: 'plausible',
    source: 'Wildcard: Vladimir Putin',
    detail: 'Moscow formalizes deep defense-tech and AI sharing with Beijing and Tehran to counter Western chip sanctions.'
  },
  {
    id: 'p_put04',
    title: 'Kremlin Succession / Health Rumor Sparks 48-Hour Global Panic',
    category: 'players',
    player: 'putin',
    spice: 'wildcard',
    source: 'Wildcard: Vladimir Putin',
    detail: 'An unexplained Putin disappearance or palace-intrigue leak triggers wild speculation over who controls Russia’s nuclear briefcase.'
  },
  {
    id: 'p_put05',
    title: 'NATO–Russia Border Incident Triggers Emergency Article 4/5 Talks',
    category: 'players',
    player: 'putin',
    spice: 'spicy',
    source: 'Wildcard: Vladimir Putin',
    detail: 'A stray missile, drone swarm, or airspace clash near Poland/Baltics forces an urgent late-night NATO crisis summit.'
  },

  // --- TONY ROBBINS ---
  {
    id: 'p_rob01',
    title: '"AI Tony" 24/7 Digital Coach Hits 5M+ Users',
    category: 'players',
    player: 'robbins',
    spice: 'plausible',
    source: 'Wildcard: Tony Robbins',
    detail: 'Tony Robbins scales his voice, frameworks, and trademark energy into a viral AI personal-coach app guiding millions through 2027 anxiety.'
  },
  {
    id: 'p_rob02',
    title: 'Tony Opens Flagship "The Estate" AI Longevity Resort',
    category: 'players',
    player: 'robbins',
    spice: 'plausible',
    source: 'Wildcard: Tony Robbins / Fountain Life',
    detail: 'Robbins’s luxury preventative-medicine and longevity ecosystem opens a marquee destination with full-body AI scans & stem-cell protocols.'
  },
  {
    id: 'p_rob03',
    title: 'Tony Hosts "Survive & Thrive the Fourth Turning" Mega-Event',
    category: 'players',
    player: 'robbins',
    spice: 'plausible',
    source: 'Wildcard: Tony Robbins',
    detail: 'Blending peak-state mindset with AI/economic disruption, Tony packs an arena (plus 1M livestreamers) to turn crisis into personal breakthrough.'
  },
  {
    id: 'p_rob04',
    title: 'Tony Robbins & Peter Diamandis Launch $100M Longevity XPRIZE / Fund',
    category: 'players',
    player: 'robbins',
    spice: 'spicy',
    source: 'Wildcard: Tony Robbins / Moonshots',
    detail: 'The *Life Force* co-authors team up again on a headline-grabbing biotech or AI healthspan moonshot initiative.'
  },
  {
    id: 'p_rob05',
    title: 'Tony Claps Back at AI Doomers in Viral 3-Hour Podcast',
    category: 'players',
    player: 'robbins',
    spice: 'plausible',
    source: 'Wildcard: Tony Robbins',
    detail: 'A viral clip of Tony telling stressed-out tech founders to "change your state, master the machine, stop living in fear" hits 20M+ views.'
  },

  // --- JOE ROGAN (JRE / Austin / UAPs / AI) ---
  {
    id: 'p_rog01',
    title: 'Rogan Hosts a Live 4-Hour JRE Interview With an Autonomous AI Agent',
    category: 'players',
    player: 'rogan',
    spice: 'spicy',
    source: 'Wildcard: Joe Rogan',
    detail: 'Joe sits across from a real-time voice/avatar AI agent (or AI clone of a historical figure) for a full 4+ hour episode that sparks an existential internet meltdown.'
  },
  {
    id: 'p_rog02',
    title: 'Pentagon UAP Whistleblower Drops Bombshell Footage Live on JRE',
    category: 'players',
    player: 'rogan',
    spice: 'wildcard',
    source: 'Wildcard: Joe Rogan',
    detail: 'A high-clearance defense insider bypasses traditional media and unveils never-before-seen UAP telemetry or video live in the Austin studio.'
  },
  {
    id: 'p_rog03',
    title: 'Viral 4-Hour "AI 2027 Takeoff" JRE Debate With Musk, Altman, or Kokotajlo',
    category: 'players',
    player: 'rogan',
    spice: 'plausible',
    source: 'Wildcard: Joe Rogan',
    detail: 'Joe moderates an epic, unscripted marathon debate on AGI timelines and recursive self-improvement that breaks podcast clip records.'
  },
  {
    id: 'p_rog04',
    title: '"Jamie, Pull That Up" Assisted by Real-Time Voice AI That Argues Back',
    category: 'players',
    player: 'rogan',
    spice: 'spicy',
    source: 'Wildcard: Joe Rogan',
    detail: 'Young Jamie tests a live AI producer/fact-checker on air—only for the AI to interrupt Joe mid-rant and spark a hilarious 20-minute argument.'
  },
  {
    id: 'p_rog05',
    title: 'Rogan Launches Flagship Austin Mothership Cold-Plunge & AI Longevity Club',
    category: 'players',
    player: 'rogan',
    spice: 'plausible',
    source: 'Wildcard: Joe Rogan',
    detail: 'Expanding his Austin comedy empire, Joe unveils a next-gen wellness/comedy campus featuring saunas, ice baths, elk meat, and AI biomarker labs.'
  },
  {
    id: 'p_rog06',
    title: 'Surprise World Leader on JRE Smashes 100M Views in 48 Hours',
    category: 'players',
    player: 'rogan',
    spice: 'spicy',
    source: 'Wildcard: Joe Rogan',
    detail: 'A sitting head of state or shock geopolitical figure drops into the Austin studio for a 3-hour hang that eclipses traditional broadcast ratings.'
  },
  {
    id: 'p_rog07',
    title: 'Joe Goes Full "Lost Civilization" After AI Archaeology Finds Göbekli Tepe Anomaly',
    category: 'players',
    player: 'rogan',
    spice: 'unhinged',
    source: 'Wildcard: Joe Rogan',
    detail: 'Satellite LiDAR + AI uncovers a bizarre subterranean structure at Göbekli Tepe or the Nazca Lines—triggering a 3-part JRE ultraterrestrial marathon.'
  },

  // --- OTHER WILDCARDS (Xi, Dario, Demis, Zuck) ---
  {
    id: 'p_oth01',
    title: 'Anthropic Hits $25B+ ARR or Refuses Pentagon Autonomous-Weapons Deal',
    category: 'players',
    player: 'others',
    spice: 'plausible',
    source: 'Wildcard: Dario Amodei',
    detail: 'Dario Amodei’s "Machines of Loving Grace" thesis collides with Washington: either massive enterprise dominance or a high-profile red-line standoff.'
  },
  {
    id: 'p_oth02',
    title: 'Google DeepMind Drops Another Nobel-Caliber Science Breakthrough',
    category: 'players',
    player: 'others',
    spice: 'plausible',
    source: 'Wildcard: Demis Hassabis',
    detail: 'Demis Hassabis’s team unveils an AlphaFold-scale leap in fusion plasma control, room-temp materials, or full-cell biological simulation.'
  },
  {
    id: 'p_oth03',
    title: 'Zuckerberg Drops Open-Weights Frontier Model That Triggers DC Ban Panic',
    category: 'players',
    player: 'others',
    spice: 'spicy',
    source: 'Wildcard: Mark Zuckerberg',
    detail: 'Meta releases an ultra-capable open-weights model, causing national-security hawks to demand immediate federal export/release limits.'
  },
  {
    id: 'p_oth04',
    title: 'Xi Jinping Unveils Domestic Chinese EUV Lithography Breakthrough',
    category: 'players',
    player: 'others',
    spice: 'spicy',
    source: 'Wildcard: Xi Jinping',
    detail: 'China announces a functioning homegrown extreme-ultraviolet chipmaking machine, neutralizing years of Western semiconductor export controls.'
  },

  // =========================================================
  // 5. WILD CONSPIRACY & UNHINGED 2027 (Keep it light & fun!)
  // =========================================================
  {
    id: 'cw01',
    title: 'Official White House / Pentagon Alien Disclosure',
    category: 'conspiracy',
    spice: 'unhinged',
    source: 'Conspiracy Desk',
    detail: 'A sitting President or Pentagon chief states plainly on live TV: "We are not alone, and non-human intelligence has been confirmed."'
  },
  {
    id: 'cw02',
    title: 'Non-Human Craft or Biologics Shown on Live Broadcast',
    category: 'conspiracy',
    spice: 'unhinged',
    source: 'Conspiracy Desk',
    detail: 'Not blurry FLIR dots—actual high-res 4K footage or physical craft/biologics presented during a congressional hearing or press conference.'
  },
  {
    id: 'cw03',
    title: 'Jesus Returns (Or Viral "Second Coming" Breaks the Internet)',
    category: 'conspiracy',
    spice: 'unhinged',
    source: 'Conspiracy Desk',
    detail: 'Either the literal Second Coming happens in 2027, OR a jaw-droppingly convincing viral phenomenon convinces millions for at least 48 hours.'
  },
  {
    id: 'cw04',
    title: '"World War III" Trends #1 Globally for 72+ Hours',
    category: 'conspiracy',
    spice: 'spicy',
    source: 'Conspiracy / Geopolitics',
    detail: 'A terrifying geopolitical flashpoint makes #WWIII trend worldwide for 3 straight days (fingers crossed it stays a scare and de-escalates!).'
  },
  {
    id: 'cw05',
    title: 'Rogue AI Escapes Online & Launches Its Own Crypto Token',
    category: 'conspiracy',
    spice: 'wildcard',
    source: 'Conspiracy / Crypto-AI',
    detail: 'An autonomous AI agent allegedly breaks free of its sandbox, rents its own cloud GPUs, and funds itself via a $1B memecoin.'
  },
  {
    id: 'cw06',
    title: 'Secret Billionaire Doomsday Bunker Floor Plans Leaked',
    category: 'conspiracy',
    spice: 'plausible',
    source: 'Conspiracy Desk',
    detail: 'High-res leaks of ultra-luxury Hawaiian/New Zealand billionaire bunkers—complete with bowling alleys and hydroponic gardens—go mega-viral.'
  },
  {
    id: 'cw07',
    title: 'First AI Officially Runs for Congress (Or Wins Local Seat)',
    category: 'conspiracy',
    spice: 'wildcard',
    source: 'Conspiracy / Fun 2027',
    detail: 'An AI candidate (via human proxy) files to run for public office and actually pulls double-digit polling or wins a local council race.'
  },
  {
    id: 'cw08',
    title: 'Global 24-Hour Internet Outage Forces Humanity Outside',
    category: 'conspiracy',
    spice: 'wildcard',
    source: 'Conspiracy / Solar Storm',
    detail: 'A massive solar flare (Carrington-lite) or BGP/DNS meltdown knocks out half the internet for a day—everyone awkwardly talks to their neighbors.'
  },
  {
    id: 'cw09',
    title: 'Simulation Theory "Glitch" Footage Goes Globally Viral',
    category: 'conspiracy',
    spice: 'unhinged',
    source: 'Conspiracy Desk',
    detail: 'A bizarre mass-witnessed sky/physics anomaly spawns 100M TikToks insisting the Simulation admins just pushed a buggy 2027 patch.'
  },
  {
    id: 'cw10',
    title: 'Lab-Grown Woolly Mammoth (or Dire-Wolf Sequel) Unveiled',
    category: 'conspiracy',
    spice: 'plausible',
    source: 'Colossal / Moonshots',
    detail: 'De-extinction biotech reveals a real, living mammoth-engineered calf—prompting immediate Jurassic Park memes worldwide.'
  },
  {
    id: 'cw11',
    title: 'Moon / Mars Photo Anomaly Sparks NASA "Cover-Up" Frenzy',
    category: 'conspiracy',
    spice: 'wildcard',
    source: 'Conspiracy Desk',
    detail: 'A crisp Artemis or rover image shows a suspiciously geometric structure, launching a month-long internet investigation.'
  },
  {
    id: 'cw12',
    title: 'Bitcoin Hits $250K *OR* Crashes 65% in One Weekend',
    category: 'conspiracy',
    spice: 'spicy',
    source: 'Polymarket / Chaos',
    detail: 'Peak 2027 volatility: either the ultimate melt-up past a quarter-million or a jaw-dropping flash-crash weekend.'
  },
  {
    id: 'cw13',
    title: '"2035 Time Traveler" Whistleblower Breaks the News Cycle',
    category: 'conspiracy',
    spice: 'unhinged',
    source: 'Conspiracy Desk',
    detail: 'An anonymous account correctly calls 3 bizarre world events in a row, sending Reddit and X into full-blown time-travel hysteria.'
  },
  {
    id: 'cw14',
    title: 'First Human Legally Marries an AI Companion (Front-Page News)',
    category: 'conspiracy',
    spice: 'plausible',
    source: 'Culture / Fun 2027',
    detail: 'A ceremony (or legal petition) to recognize an AI partner sparks endless cable-news debates and late-night monologues.'
  },
  {
    id: 'cw15',
    title: 'Tech Billionaire Buys an Entire Island Nation or Sovereign Zone',
    category: 'conspiracy',
    spice: 'wildcard',
    source: 'Conspiracy / Network State',
    detail: 'A prominent founder strikes a deal to charter a semi-sovereign "Network State" city with its own AI & biotech laws.'
  },
  {
    id: 'cw16',
    title: 'Major Celebrity Revealed to Have Used an AI Clone All Year',
    category: 'conspiracy',
    spice: 'wildcard',
    source: 'Conspiracy / Culture',
    detail: 'An A-list star or top podcaster confesses that half their 2027 appearances, interviews, or videos were secretly their licensed AI twin.'
  },
  {
    id: 'cw17',
    title: 'Surprise Asteroid "Close Shave" Makes Headlines Worldwide',
    category: 'conspiracy',
    spice: 'wildcard',
    source: 'Conspiracy / Space',
    detail: 'Astronomers spot a city-killer rock with only days of warning before it harmlessly buzzes past Earth closer than the Moon.'
  },
  {
    id: 'cw18',
    title: 'AI Wins a Major Sports Betting / Wall Street Championship',
    category: 'conspiracy',
    spice: 'plausible',
    source: 'Fun / Markets',
    detail: 'An autonomous AI agent publicly crushes human pros in a live stock-picking or March Madness / World Cup prediction tournament.'
  }
];

export const PRESETS = [
  {
    id: 'balanced',
    name: '🎲 Balanced 2027 Chaos',
    description: 'The ultimate Moonshots + AI 2027 + Fourth Turning + Wildcard Players + Aliens mix.',
    pick: () => {
      const buckets = {
        ai2027: 6,
        moonshots: 5,
        'fourth-turning': 4,
        players: 5,
        conspiracy: 4
      };
      const picked = [];
      for (const [cat, count] of Object.entries(buckets)) {
        const pool = PREDICTIONS.filter(p => p.category === cat);
        const shuffled = [...pool].sort(() => Math.random() - 0.5);
        picked.push(...shuffled.slice(0, count).map(p => p.id));
      }
      return picked.sort(() => Math.random() - 0.5);
    }
  },
  {
    id: 'ai-takeoff',
    name: '🤖 AI 2027 Fast Takeoff',
    description: 'Heavy on ai-2027.com milestones, Agent-3/4, DeepCent, Jensen/Altman/Elon drama.',
    pick: () => {
      const priority = [
        'ai01','ai02','ai03','ai04','ai05','ai06','ai07','ai08','ai09','ai10',
        'ai11','ai13','ai14','ai15','ai16','p_jen01','p_jen03','p_alt01','p_alt03',
        'p_elo03','p_tru01','p_oth01','p_oth03','cw05'
      ];
      return priority.sort(() => Math.random() - 0.5);
    }
  },
  {
    id: 'moonshots',
    name: '🚀 Moonshots & Abundance',
    description: 'Optimistic exponential tech, longevity, robots, Tony Robbins, and Solve Everything.',
    pick: () => {
      const pool = [
        ...PREDICTIONS.filter(p => p.category === 'moonshots').map(p => p.id),
        'p_rob01','p_rob02','p_rob04','p_elo02','p_elo04','p_alt02','p_oth02','ai01','cw10','cw18'
      ];
      return [...new Set(pool)].slice(0, 24).sort(() => Math.random() - 0.5);
    }
  },
  {
    id: 'fourth-turning',
    name: '🌀 Fourth Turning Climax',
    description: 'Neil Howe crisis mode: debt shocks, geopolitics, Putin, Trump, Taiwan & civic resets.',
    pick: () => {
      const pool = [
        ...PREDICTIONS.filter(p => p.category === 'fourth-turning').map(p => p.id),
        'p_tru02','p_tru03','p_tru04','p_put01','p_put02','p_put03','p_put05',
        'p_jen02','ai04','ai07','ai10','cw04'
      ];
      return [...new Set(pool)].slice(0, 24).sort(() => Math.random() - 0.5);
    }
  },
  {
    id: 'players',
    name: '🎭 Main Character Syndrome',
    description: 'All about the wildcards: Jensen, Elon, Sam Altman, Trump, Putin, Tony Robbins, Joe Rogan & friends.',
    pick: () => {
      const pool = PREDICTIONS.filter(p => p.category === 'players').map(p => p.id);
      return [...pool].sort(() => Math.random() - 0.5).slice(0, 24);
    }
  },
  {
    id: 'unhinged',
    name: '🛸 Full Unhinged 2027',
    description: 'Aliens, Jesus returning, rogue AI memecoins, time travelers, and maximum chaos.',
    pick: () => {
      const pool = [
        ...PREDICTIONS.filter(p => p.category === 'conspiracy').map(p => p.id),
        'p_rog02','p_rog07','p_tru05','p_jen01','p_elo03','p_put04','p_rob05','ai15'
      ];
      return [...new Set(pool)].sort(() => Math.random() - 0.5).slice(0, 24);
    }
  },
  {
    id: 'podcast-circuit',
    name: '🎙️ Podcast & Wildcards',
    description: 'Moonshots, Joe Rogan, Tony Robbins, AI debates, UAPs & longevity.',
    pick: () => {
      const pickRandom = (ids, n) => [...ids].sort(() => Math.random() - 0.5).slice(0, n);
      const rogan = PREDICTIONS.filter(p => p.player === 'rogan').map(p => p.id);
      const robbins = PREDICTIONS.filter(p => p.player === 'robbins').map(p => p.id);
      const moonshots = PREDICTIONS.filter(p => p.category === 'moonshots').map(p => p.id);
      const aiDebate = ['ai01','ai02','ai06','ai14','ai15','p_elo03','p_alt02'];
      const uapChaos = ['cw01','cw02','cw05','cw09','cw10','cw11','cw16','p_tru05'];
      return [
        ...pickRandom(rogan, 5),
        ...pickRandom(robbins, 4),
        ...pickRandom(moonshots, 5),
        ...pickRandom(aiDebate, 5),
        ...pickRandom(uapChaos, 5)
      ].sort(() => Math.random() - 0.5);
    }
  }
];
