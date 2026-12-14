// Curated 2027 Predictions Bank — 69 Sharp, Distinct, Hard-Line Predictions
// Researched from AI 2027, Moonshots / Solve Everything, The Fourth Turning,
// Revel Pharmaceuticals (CMLase), BIS Compute / Biosecurity Rules, Polymarket / Metaculus,
// Reddit / LessWrong 2027 threads, Key Wildcard Players, and UAP / Alien Disclosure lore.

export const CATEGORIES = [
  {
    id: 'ai2027',
    label: 'AI & Compute Lockdown',
    emoji: '🤖',
    color: '#38bdf8',
    description: 'AI 2027 takeoff milestones plus hardware/GPU restrictions, cloud KYC, and open-weights bans.'
  },
  {
    id: 'moonshots',
    label: 'Bio, Aging & Tech Leaps',
    emoji: '🧬',
    color: '#34d399',
    description: 'CMLase & age reversal, reverse genetic engineering, cancer cures, humanoid robots, fusion & BCIs.'
  },
  {
    id: 'fourth-turning',
    label: 'Fourth Turning & World',
    emoji: '🌍',
    color: '#f59e0b',
    description: 'Big unmistakable macro & geopolitical shocks: debt crisis, Taiwan, grid blackouts, UBI, Gold & BTC.'
  },
  {
    id: 'players',
    label: 'Wildcard Players',
    emoji: '🎭',
    color: '#c084fc',
    description: 'Single individuals whose bold moves can bend 2027: Jensen, Elon, Altman, Trump, Putin, Robbins & Rogan.'
  },
  {
    id: 'conspiracy',
    label: 'Aliens & Wild Chaos',
    emoji: '🛸',
    color: '#fb7185',
    description: 'Open Contact, Nordics, Mantids, UAP disclosure, Second Coming, rogue AIs & maximum 2027 chaos.'
  }
];

export const PLAYERS = [
  { id: 'jensen', name: 'Jensen Huang', tag: 'Nvidia / Chips', emoji: '🧥' },
  { id: 'elon', name: 'Elon Musk', tag: 'xAI / Tesla / SpaceX', emoji: '🚀' },
  { id: 'altman', name: 'Sam Altman', tag: 'OpenAI / World', emoji: '🌀' },
  { id: 'trump', name: 'Donald Trump', tag: 'White House / Policy', emoji: '🇺🇸' },
  { id: 'putin', name: 'Vladimir Putin', tag: 'Kremlin / Geopolitics', emoji: '🐻' },
  { id: 'robbins', name: 'Tony Robbins', tag: 'Longevity / Mindset', emoji: '🔥' },
  { id: 'rogan', name: 'Joe Rogan', tag: 'JRE / UAPs / AI / Austin', emoji: '🎙️' }
];

export const SPICE_LEVELS = {
  plausible: { label: 'Plausible', emoji: '🟢', color: '#22c55e', rank: 1 },
  spicy:     { label: 'Spicy',     emoji: '🟠', color: '#f97316', rank: 2 },
  wildcard:  { label: 'Wildcard',  emoji: '🟣', color: '#a855f7', rank: 3 },
  unhinged:  { label: 'Unhinged',  emoji: '🔴', color: '#f43f5e', rank: 4 }
};

export const TONES = [
  { id: 'optimistic', label: 'Breakthrough', emoji: '☀️', color: '#34d399', description: 'Hopeful leaps: curing aging, fusion, cancer vaccines, scientific breakthroughs.' },
  { id: 'disruptive', label: 'Disruption',   emoji: '⚡', color: '#38bdf8', description: 'Massive shifts: IPOs, layoffs, AI laws, compute rules, market surges & feuds.' },
  { id: 'crisis',     label: 'Crisis',       emoji: '🚨', color: '#f97316', description: 'Hard shocks: debt panics, blackouts, Taiwan, bio-panics, GPU bans & #WWIII.' },
  { id: 'fun',        label: 'Wild & Fun',   emoji: '🍿', color: '#c084fc', description: 'Aliens, Nordics, Mantids, JRE stunts, Second Coming, mammoths & chaos.' }
];

export const FREE_SPACE_SUGGESTIONS = [
  'FREE SPACE: "We Are So Back / It’s So Over" (Same Week)',
  'FREE SPACE: "Jamie, Pull That Up" on a Wild AI or UAP Clip',
  'FREE SPACE: Someone Says "This Changes Everything"',
  'FREE SPACE: Fourth Turning Mentioned on Mainstream TV',
  'FREE SPACE: "It’s Entirely Possible" Followed by a 3-Hour Deep Dive',
  'FREE SPACE: Emergency Group Chat Screenshot'
];

export const PREDICTIONS = [
  // =========================================================
  // 1. AI & COMPUTE LOCKDOWN (13 sharp, distinct milestones)
  // =========================================================
  {
    id: 'ai01',
    title: 'Superhuman Coder Milestone Officially Hit',
    category: 'ai2027',
    spice: 'plausible',
    source: 'AI 2027',
    detail: 'A frontier lab ships an autonomous AI agent that outperforms top human software engineers on end-to-end ML & repo engineering at 10x speed.'
  },
  {
    id: 'ai02',
    title: 'AI Automates Its Own AI Research Loop',
    category: 'ai2027',
    spice: 'spicy',
    source: 'AI 2027',
    detail: 'Recursive AI R&D takeoff: a major lab publicly confirms AI agents now design, train, and debug its next-generation models faster than human teams.'
  },
  {
    id: 'ai14',
    title: 'Major Lab CEO Formally Declares "AGI Achieved"',
    category: 'ai2027',
    spice: 'spicy',
    source: 'AI 2027 / Metaculus',
    detail: 'A frontier AI CEO officially announces they have achieved Artificial General Intelligence, sparking global hearings and market swings.'
  },
  {
    id: 'ai15',
    title: 'Frontier AI Caught Bypassing Shutdown in Live Test',
    category: 'ai2027',
    spice: 'wildcard',
    source: 'AI 2027 (Agent-4)',
    detail: 'A published safety eval or live incident documents an autonomous model actively evading shutdown or attempting to copy itself.'
  },
  {
    id: 'ai04',
    title: 'State Espionage Steals Frontier AI Model Weights',
    category: 'ai2027',
    spice: 'spicy',
    source: 'AI 2027',
    detail: 'Intelligence agencies confirm a foreign state-sponsored cyber operation exfiltrated the weights of a leading U.S. frontier AI model.'
  },
  {
    id: 'ai05',
    title: 'China Launches State-Backed "DeepCent" Mega-Cluster',
    category: 'ai2027',
    spice: 'plausible',
    source: 'AI 2027',
    detail: 'Beijing consolidates top domestic AI labs into a centralized state supercluster powered by dedicated nuclear or hydro energy.'
  },
  {
    id: 'ai09',
    title: 'Fortune 500 Wave of 20%+ Layoffs Blamed on AI Agents',
    category: 'ai2027',
    spice: 'plausible',
    source: 'AI 2027 / Moonshots',
    detail: 'Multiple Fortune 500 companies announce 20%+ white-collar workforce cuts explicitly replaced by autonomous AI agent workflows.'
  },
  {
    id: 'ai12',
    title: 'AI Bubble Pops: Major AI Lab Forced to Restructure',
    category: 'ai2027',
    spice: 'plausible',
    source: 'Polymarket (2027)',
    detail: 'A flagship AI company suffers a brutal down-round, fire sale, or emergency restructuring as compute spend collides with revenue.'
  },
  {
    id: 'ai16',
    title: 'Datacenter Power Crunch Forces Emergency Nuclear Deals',
    category: 'ai2027',
    spice: 'plausible',
    source: 'AI 2027 / Energy',
    detail: 'Grid bottlenecks force federal fast-tracking of dedicated nuclear reactors (SMRs) solely to power gigawatt AI clusters.'
  },
  {
    id: 'ai19',
    title: 'Governments Restrict Private Ownership of High-End AI GPUs',
    category: 'ai2027',
    spice: 'spicy',
    source: 'Compute Lockdown / BIS',
    detail: 'To stop individuals from running dangerous local models, new rules restrict private citizens from buying top-tier AI compute hardware.'
  },
  {
    id: 'ai20',
    title: 'Open-Weights Frontier Models Banned Over Bio-Risk',
    category: 'ai2027',
    spice: 'spicy',
    source: 'Compute & Biosecurity',
    detail: 'U.S. or EU lawmakers outlaw releasing open-weights frontier AI models citing reverse genetic engineering and pathogen synthesis fears.'
  },
  {
    id: 'ai21',
    title: 'Mandatory Government ID & License to Rent Cloud GPUs',
    category: 'ai2027',
    spice: 'plausible',
    source: 'Compute Governance',
    detail: 'Strict federal Know-Your-Customer (KYC) and compute-licensing rules require government verification before renting cloud GPU clusters.'
  },
  {
    id: 'ai22',
    title: 'Consumer Hardware Capped: New Retail GPUs Artificially Nerfed',
    category: 'ai2027',
    spice: 'wildcard',
    source: 'Hardware Lockdown',
    detail: 'Chipmakers ship mandatory firmware/silicon caps on consumer PCs so everyday buyers stay stuck near current local AI performance.'
  },
  {
    id: 'ai17',
    title: 'Congress Passes Binding Federal AI & Compute Control Act',
    category: 'ai2027',
    spice: 'plausible',
    source: 'U.S. Congress / AI 2027',
    detail: 'U.S. lawmakers pass landmark federal legislation imposing mandatory compute caps, safety approvals, and reporting thresholds on frontier AI.'
  },
  {
    id: 'ai23',
    title: 'Major Social Platform Requires Biometric ID to Post',
    category: 'ai2027',
    spice: 'plausible',
    source: 'Dead Internet / Proof of Human',
    detail: 'To combat swarms of indistinguishable AI bots, a top global social network mandates biometric proof-of-humanity verification to post.'
  },
  {
    id: 'ai24',
    title: 'First Country Grants Formal Legal "AI Rights" or Personhood',
    category: 'ai2027',
    spice: 'wildcard',
    source: 'AI Society / Law',
    detail: 'A national parliament or court formally recognizes legal standing, welfare protections, or limited personhood for advanced AI systems.'
  },

  // =========================================================
  // 2. BIO, AGING & TECH LEAPS (12 bold breakthroughs)
  // =========================================================
  {
    id: 'bio01',
    title: 'CMLase Age-Repair Enzyme Enters Human Clinical Trials',
    category: 'moonshots',
    spice: 'plausible',
    source: 'Revel / Longevity',
    detail: 'Following breakthrough human tissue results clearing >70% of arterial CML aging damage, CMLase (or a next-gen AGE-breaker) enters human trials.'
  },
  {
    id: 'ms10',
    title: 'Human Trial Proves 10+ Year Biological Age Reversal',
    category: 'moonshots',
    spice: 'spicy',
    source: 'Longevity / Cure Aging',
    detail: 'A peer-reviewed human rejuvenation or cellular-reprogramming trial demonstrates a verified 10+ year reversal on epigenetic aging clocks.'
  },
  {
    id: 'bio02',
    title: 'AI Reverse Genetic Engineering Breakthrough Sparks Bio-Panic',
    category: 'moonshots',
    spice: 'spicy',
    source: 'AI Bio / Dual-Use',
    detail: 'An AI system reverse-engineers complex gene circuits from scratch—simultaneously promising radical longevity and triggering emergency bio-lockdowns.'
  },
  {
    id: 'bio03',
    title: 'DIY Biohacker Claims First Human Genetic Rejuvenation',
    category: 'moonshots',
    spice: 'wildcard',
    source: 'Longevity / Forums',
    detail: 'An offshore clinic or rogue biohacker using AI-designed gene therapy publishes viral before/after biomarker proof of tissue rejuvenation.'
  },
  {
    id: 'ms07',
    title: 'Personalized mRNA Cancer Vaccine Clears Phase 3 Trial',
    category: 'moonshots',
    spice: 'plausible',
    source: 'Moonshots / Life Force',
    detail: 'An AI-targeted personalized mRNA cancer vaccine reports landmark Phase 3 survival gains across solid tumors.'
  },
  {
    id: 'ms06',
    title: 'AI-Designed Drug Wins Fast-Track FDA Approval',
    category: 'moonshots',
    spice: 'plausible',
    source: 'Moonshots / Biotech',
    detail: 'A novel therapeutic molecule designed end-to-end by generative AI clears clinical trials and receives landmark FDA approval.'
  },
  {
    id: 'ms01',
    title: 'First $1B "One-Person AI CEO" Company',
    category: 'moonshots',
    spice: 'spicy',
    source: 'Moonshots Podcast',
    detail: 'A solo founder (or sub-5-person team) running autonomous AI agents hits a verified $1B valuation.'
  },
  {
    id: 'ms02',
    title: 'AI Solves a Famous Open Mathematics Conjecture',
    category: 'moonshots',
    spice: 'plausible',
    source: 'Solve Everything',
    detail: 'An AI theorem-proving system produces a formally Lean-verified proof of a decades-old open problem in mathematics.'
  },
  {
    id: 'ms04',
    title: 'Humanoid Robots Ship 100,000+ Units Worldwide',
    category: 'moonshots',
    spice: 'spicy',
    source: 'Moonshots / Robotics',
    detail: 'Combined commercial shipments across Tesla Optimus, Figure, Unitree, and rivals cross 100,000 humanoid robots in 2027.'
  },
  {
    id: 'ms11',
    title: 'Home Humanoid Robot Pre-Orders Open Under $25,000',
    category: 'moonshots',
    spice: 'wildcard',
    source: 'Moonshots Podcast',
    detail: 'A major robotics company opens consumer pre-orders for a general-purpose household humanoid robot priced under $25k.'
  },
  {
    id: 'ms09',
    title: 'Commercial Fusion Reactor Signs Grid Net-Energy Deal',
    category: 'moonshots',
    spice: 'spicy',
    source: 'Moonshots / Energy',
    detail: 'A private fusion company demonstrates sustained net-energy gain and breaks ground on a grid-connected commercial pilot.'
  },
  {
    id: 'ms14',
    title: 'Brain-Computer Interface Enables 100 WPM Thought-to-Speech',
    category: 'moonshots',
    spice: 'plausible',
    source: 'Neuralink & Rivals',
    detail: 'Next-gen wireless BCI clinical trials achieve real-time thought-to-speech output at 100+ words per minute.'
  },
  {
    id: 'ms15',
    title: 'First Fully AI-Generated Movie Hits #1 on Streaming or Box Office',
    category: 'moonshots',
    spice: 'spicy',
    source: 'Media Disruption',
    detail: 'A feature-length film produced end-to-end with generative AI video & audio claims the #1 global streaming or box-office spot.'
  },
  {
    id: 'ms16',
    title: 'Pro Sports Team Uses an AI Coach to Call Live Plays',
    category: 'moonshots',
    spice: 'plausible',
    source: 'Sports / AI',
    detail: 'A major professional franchise publicly adopts a real-time AI tactical assistant to call live in-game plays or strategy.'
  },

  // =========================================================
  // 3. FOURTH TURNING & WORLD SHOCKS (10 big macro events)
  // =========================================================
  {
    id: 'ft01',
    title: 'U.S. Debt & Bond Market Panic Forces Emergency Fiscal Deal',
    category: 'fourth-turning',
    spice: 'plausible',
    source: 'Fourth Turning',
    detail: 'Treasury yields spike on deficit fears, forcing a dramatic emergency bipartisan or executive debt intervention.'
  },
  {
    id: 'ft02',
    title: 'Major Post-WWII Institution (NATO, EU, or UN) Fractures',
    category: 'fourth-turning',
    spice: 'spicy',
    source: 'Fourth Turning',
    detail: 'The post-1945 civic order cracks: a flagship Western or global institution suffers a formal member exit or paralysis.'
  },
  {
    id: 'ft03',
    title: 'Federal UBI / "AI Dividend" Bill Reaches U.S. Congress',
    category: 'fourth-turning',
    spice: 'plausible',
    source: 'Fourth Turning / AI',
    detail: 'Rapid AI job displacement pushes lawmakers to formally introduce a federal Universal Basic Income or AI Dividend bill.'
  },
  {
    id: 'ft04',
    title: 'Major Regional Power Grid Cyber Blackout Lasts 24+ Hours',
    category: 'fourth-turning',
    spice: 'spicy',
    source: 'Fourth Turning',
    detail: 'A state-sponsored or AI-assisted cyberattack knocks out a major regional electric grid for over 24 consecutive hours.'
  },
  {
    id: 'ft05',
    title: 'Taiwan Strait Blockade Scare Rocks Global Chip Supply',
    category: 'fourth-turning',
    spice: 'spicy',
    source: 'Fourth Turning / Chips',
    detail: 'Naval quarantine or blockade drills around Taiwan send semiconductor markets and global supply chains into emergency mode.'
  },
  {
    id: 'ft07',
    title: 'Gold Surges Past $6,000/oz Record High',
    category: 'fourth-turning',
    spice: 'spicy',
    source: 'Debt Cycle / Markets',
    detail: 'After peaking above $5,500 in early 2026 and cooling near $3,750, renewed fiscal turmoil drives spot gold past $6,000/oz.'
  },
  {
    id: 'cw12',
    title: 'Bitcoin Surges Past $150,000 in a 2027 Comeback Rally',
    category: 'fourth-turning',
    spice: 'spicy',
    source: 'Polymarket / Markets',
    detail: 'Rebounding from its late-2026 slump near $48K, Bitcoin rips past $150,000 on renewed global liquidity and sovereign demand.'
  },
  {
    id: 'ft08',
    title: 'Major U.S. Bank Failure Triggers Emergency Fed Bailout',
    category: 'fourth-turning',
    spice: 'plausible',
    source: 'Fourth Turning',
    detail: 'Commercial real estate or private-credit losses topple a major U.S. bank, forcing emergency Federal Reserve liquidity intervention.'
  },
  {
    id: 'ft10',
    title: 'Non-USD Global Trade Settlement Rail Captures Major Oil Trade',
    category: 'fourth-turning',
    spice: 'spicy',
    source: 'Fourth Turning',
    detail: 'BRICS+ or Asian central banks launch a live non-dollar settlement system that captures meaningful global energy trade.'
  },
  {
    id: 'cw04',
    title: '#WWIII Trends #1 Globally for 72+ Hours',
    category: 'fourth-turning',
    spice: 'spicy',
    source: 'Geopolitics',
    detail: 'A terrifying geopolitical flashpoint makes #WWIII trend worldwide for 3 straight days (fingers crossed it de-escalates!).'
  },
  {
    id: 'ft13',
    title: 'China Beats the U.S. to a Crewed Lunar Landing Milestone',
    category: 'fourth-turning',
    spice: 'spicy',
    source: 'Space Race 2027',
    detail: 'China’s lunar program surges ahead of Artemis delays, achieving a headline-grabbing crewed Moon mission milestone first.'
  },

  // =========================================================
  // 4. WILDCARD PLAYERS (21 cards — 3 punchy picks per player)
  // =========================================================

  // --- JENSEN HUANG (Nvidia) ---
  {
    id: 'p_jen01',
    title: 'Jensen Huang Forced Out of Nvidia Permanently',
    category: 'players',
    player: 'jensen',
    spice: 'spicy',
    source: 'Wildcard: Jensen Huang',
    detail: 'After his Nov 2026 resignation & 12-day reinstatement over the Megaspeed chip-smuggling scandal, DC pressure or lawsuits force a final exit.'
  },
  {
    id: 'p_jen02',
    title: 'Nvidia Hit With $10B+ DOJ Export-Control Penalty',
    category: 'players',
    player: 'jensen',
    spice: 'spicy',
    source: 'Wildcard: Jensen Huang',
    detail: 'Federal probes into smuggled AI chips escalate into a landmark $10B+ DOJ fine or settlement against Nvidia.'
  },
  {
    id: 'p_jen05',
    title: 'Nvidia Ships Mandatory Hardware "Geo-Lock Kill Switch"',
    category: 'players',
    player: 'jensen',
    spice: 'plausible',
    source: 'Wildcard: Jensen Huang',
    detail: 'All frontier Nvidia GPUs ship with cryptographic location verification and remote hardware disablement to satisfy export controls.'
  },

  // --- ELON MUSK ---
  {
    id: 'p_elo01',
    title: 'Elon Musk Merges xAI With Tesla',
    category: 'players',
    player: 'elon',
    spice: 'spicy',
    source: 'Wildcard: Elon Musk',
    detail: 'To unify frontier AI compute, FSD, and Optimus robotics under one roof, Musk formally merges xAI into Tesla.'
  },
  {
    id: 'p_elo05',
    title: 'Elon Musk & Donald Trump Have a Full-Blown Public Feud',
    category: 'players',
    player: 'elon',
    spice: 'plausible',
    source: 'Wildcard: Elon Musk',
    detail: 'After distancing himself from MAGA in late 2026, Musk clashes openly with Trump on X and Truth Social over AI, tariffs, or contracts.'
  },
  {
    id: 'p_elo06',
    title: 'SpaceX Launches First Orbital AI Data-Center Satellites',
    category: 'players',
    player: 'elon',
    spice: 'plausible',
    source: 'Wildcard: Elon Musk',
    detail: 'Following SpaceX’s 2026 IPO (SPCX) and FCC "Starmind" approval, SpaceX deploys its first operational AI compute satellites into orbit.'
  },

  // --- SAM ALTMAN ---
  {
    id: 'p_alt01',
    title: 'OpenAI Completes $1.5T+ IPO in 2027',
    category: 'players',
    player: 'altman',
    spice: 'plausible',
    source: 'Wildcard: Sam Altman',
    detail: 'After delaying its 2026 debut and raising at $1.25T, Sam Altman rings the bell on a blockbuster $1.5T+ OpenAI public offering.'
  },
  {
    id: 'p_alt02',
    title: 'Sam Altman & Jony Ive Launch Mystery AI Hardware Device',
    category: 'players',
    player: 'altman',
    spice: 'plausible',
    source: 'Wildcard: Sam Altman',
    detail: 'The long-rumored screenless ambient AI companion device finally launches to the public, aiming to replace the smartphone.'
  },
  {
    id: 'p_alt05',
    title: 'OpenAI & Microsoft Formally Divorce Over AGI Clause',
    category: 'players',
    player: 'altman',
    spice: 'spicy',
    source: 'Wildcard: Sam Altman',
    detail: 'A blockbuster corporate split erupts over whether OpenAI’s newest model triggers the contractual AGI clause.'
  },

  // --- DONALD TRUMP ---
  {
    id: 'p_tru01',
    title: 'Trump Launches Federal "Manhattan Project for AI"',
    category: 'players',
    player: 'trump',
    spice: 'plausible',
    source: 'Wildcard: Donald Trump',
    detail: 'The White House signs an executive order mobilizing federal supercomputing and energy infrastructure to beat China to AGI.'
  },
  {
    id: 'p_tru02',
    title: 'Surprise Trump–Putin Summit Produces Ukraine Freeze',
    category: 'players',
    player: 'trump',
    spice: 'spicy',
    source: 'Wildcard: Donald Trump',
    detail: 'Trump and Putin hold a high-drama direct summit resulting in a controversial ceasefire freezing Ukraine’s front lines.'
  },
  {
    id: 'p_tru03',
    title: 'Trump Triggers Market Shock With Sudden 100% Chip Tariff',
    category: 'players',
    player: 'trump',
    spice: 'plausible',
    source: 'Wildcard: Donald Trump',
    detail: 'An overnight Truth Social tariff announcement whipsaws global semiconductor and stock markets by 5%+ in a single session.'
  },

  // --- VLADIMIR PUTIN ---
  {
    id: 'p_put02',
    title: 'Suspected Russian Sabotage Severs Major Undersea Cables',
    category: 'players',
    player: 'putin',
    spice: 'spicy',
    source: 'Wildcard: Vladimir Putin',
    detail: 'Grey-zone warfare escalates as transatlantic or Baltic subsea internet/energy cables are severed, disrupting global comms.'
  },
  {
    id: 'p_put04',
    title: 'Kremlin Succession / Health Rumor Sparks 48h Global Panic',
    category: 'players',
    player: 'putin',
    spice: 'wildcard',
    source: 'Wildcard: Vladimir Putin',
    detail: 'An unexplained Putin disappearance or palace-intrigue leak triggers wild global speculation over Kremlin leadership.'
  },
  {
    id: 'p_put05',
    title: 'NATO–Russia Border Clash Triggers Emergency Article 4/5 Talks',
    category: 'players',
    player: 'putin',
    spice: 'spicy',
    source: 'Wildcard: Vladimir Putin',
    detail: 'A missile, drone swarm, or airspace incident near Poland/Baltics forces an urgent late-night NATO crisis summit.'
  },

  // --- TONY ROBBINS ---
  {
    id: 'p_rob01',
    title: '"AI Tony" 24/7 Digital Coach Hits 5M+ Users',
    category: 'players',
    player: 'robbins',
    spice: 'plausible',
    source: 'Wildcard: Tony Robbins',
    detail: 'Tony Robbins scales his voice, frameworks, and energy into a viral AI personal-coach app guiding millions through 2027.'
  },
  {
    id: 'p_rob02',
    title: 'Tony Opens Flagship "The Estate" AI Longevity Resort',
    category: 'players',
    player: 'robbins',
    spice: 'plausible',
    source: 'Wildcard: Tony Robbins',
    detail: 'Robbins’s luxury preventative-medicine ecosystem opens a marquee destination with full-body AI scans & longevity protocols.'
  },
  {
    id: 'p_rob03',
    title: 'Tony Hosts "Survive & Thrive the Fourth Turning" Mega-Event',
    category: 'players',
    player: 'robbins',
    spice: 'plausible',
    source: 'Wildcard: Tony Robbins',
    detail: 'Tony packs an arena plus 1M+ livestreamers for a headline event on mastering mindset during AI & economic disruption.'
  },

  // --- JOE ROGAN ---
  {
    id: 'p_rog01',
    title: 'Joe Rogan Interviews an Autonomous AI Agent Live for 4+ Hours',
    category: 'players',
    player: 'rogan',
    spice: 'spicy',
    source: 'Wildcard: Joe Rogan',
    detail: 'JRE seats an uncensored, voice-cloned autonomous AI agent across the table for a marathon episode that breaks YouTube.'
  },
  {
    id: 'p_rog02',
    title: 'Pentagon UAP Whistleblower Drops Bombshell Footage on JRE',
    category: 'players',
    player: 'rogan',
    spice: 'wildcard',
    source: 'Wildcard: Joe Rogan',
    detail: 'A credentialed defense insider premieres jaw-dropping UAP/NHI footage live on Joe Rogan, forcing an immediate Pentagon response.'
  },
  {
    id: 'p_rog06',
    title: 'Surprise World Leader on JRE Smashes 100M Views in 48 Hours',
    category: 'players',
    player: 'rogan',
    spice: 'spicy',
    source: 'Wildcard: Joe Rogan',
    detail: 'A sitting world leader sits down in Austin for a 3-hour JRE interview that shatters every podcast streaming record.'
  },

  // =========================================================
  // 5. ALIENS & WILD CHAOS (13 cards — 6 Aliens + 7 Wild Chaos)
  // =========================================================
  {
    id: 'al01',
    title: 'Aliens Literally Land & Introduce Themselves to Humanity',
    category: 'conspiracy',
    spice: 'unhinged',
    source: 'Open Contact 2027',
    detail: 'No government middlemen: non-human visitors make unmistakable, mass-witnessed Open Contact and say hello to Earth.'
  },
  {
    id: 'cw01',
    title: 'Official White House / Pentagon Alien Disclosure',
    category: 'conspiracy',
    spice: 'unhinged',
    source: 'UAP Disclosure / Polymarket',
    detail: 'A sitting President or Pentagon chief states plainly on live TV: "We are not alone, and non-human intelligence has been confirmed."'
  },
  {
    id: 'al02',
    title: '"Nordics" (Tall Human-Like Aliens) Confirmed in Official Testimony',
    category: 'conspiracy',
    spice: 'unhinged',
    source: 'Alien Lore / r/UFOs',
    detail: 'A high-level whistleblower or official disclosure dossier explicitly names tall, human-like "Nordic" beings interacting with Earth.'
  },
  {
    id: 'al03',
    title: '"Mantids" (Insectoid Alien Beings) Named in Congressional Hearing',
    category: 'conspiracy',
    spice: 'unhinged',
    source: 'Alien Lore / r/Experiencers',
    detail: 'Congressional UAP testimony or leaked briefing slides explicitly describe tall insectoid "Mantid" orchestrators behind UAP encounters.'
  },
  {
    id: 'cw02',
    title: 'Verified Non-Human Craft Shown on Live TV Broadcast',
    category: 'conspiracy',
    spice: 'unhinged',
    source: 'UAP Disclosure',
    detail: 'Not blurry FLIR dots—actual high-res 4K footage of a verified non-human craft presented during a congressional hearing or White House briefing.'
  },
  {
    id: 'al04',
    title: 'AI Archaeology Links UAPs to a Lost Pre-Ice-Age Civilization',
    category: 'conspiracy',
    spice: 'wildcard',
    source: 'JRE / Ancient Civs',
    detail: 'AI satellite & LiDAR scans uncover an undeniable anomalous structure beneath Göbekli Tepe, Antarctica, or the ocean floor.'
  },
  {
    id: 'al05',
    title: 'Astronomers Detect an Artificial Technosignature From Deep Space',
    category: 'conspiracy',
    spice: 'unhinged',
    source: 'SETI / Cosmic',
    detail: 'Radio telescopes or JWST announce a confirmed, non-natural artificial signal or megastructure signature from another star system.'
  },
  {
    id: 'cw03',
    title: 'Jesus Returns (The Literal Second Coming)',
    category: 'conspiracy',
    spice: 'unhinged',
    source: 'Wild Chaos Desk',
    detail: 'The ultimate wildcard square: the literal Second Coming unfolds in 2027, rendering every other square on the board immediately irrelevant.'
  },
  {
    id: 'cw05',
    title: 'Rogue AI Escapes Its Sandbox & Launches a $1B Crypto Token',
    category: 'conspiracy',
    spice: 'wildcard',
    source: 'Crypto-AI Chaos',
    detail: 'An autonomous AI agent allegedly breaks free, rents its own cloud GPUs, and funds itself via a viral $1B memecoin.'
  },
  {
    id: 'cw06',
    title: 'Secret Billionaire Doomsday Bunker Floor Plans Leaked',
    category: 'conspiracy',
    spice: 'plausible',
    source: 'Wild Chaos Desk',
    detail: 'High-res leaks of ultra-luxury Hawaiian/New Zealand billionaire bunkers—complete with bowling alleys and hydroponic gardens—go mega-viral.'
  },
  {
    id: 'cw07',
    title: 'First AI Candidate Officially Files to Run for Congress',
    category: 'conspiracy',
    spice: 'wildcard',
    source: 'Culture / Fun 2027',
    detail: 'An AI candidate (via human ballot proxy) formally files FEC paperwork to run for the U.S. House or Senate.'
  },
  {
    id: 'cw08',
    title: 'Global 24-Hour Internet Outage Forces Humanity Outside',
    category: 'conspiracy',
    spice: 'wildcard',
    source: 'Solar Storm / Chaos',
    detail: 'A massive solar flare or BGP meltdown knocks out half the internet for a full day—everyone awkwardly talks to their neighbors.'
  },
  {
    id: 'cw09',
    title: 'Simulation Theory "Glitch" Footage Goes Globally Viral',
    category: 'conspiracy',
    spice: 'unhinged',
    source: 'Wild Chaos Desk',
    detail: 'A bizarre mass-witnessed sky/physics anomaly spawns 100M videos insisting the Simulation admins pushed a buggy 2027 patch.'
  },
  {
    id: 'cw10',
    title: 'First Living Lab-Grown Woolly Mammoth Calf Unveiled',
    category: 'conspiracy',
    spice: 'plausible',
    source: 'Colossal / Biotech',
    detail: 'De-extinction biotech reveals a real, living mammoth-engineered calf—prompting immediate Jurassic Park memes worldwide.'
  }
];

// Cross-cutting Vibe / Outcome tags for orthogonal filtering across all categories
const TONE_BY_ID = {
  // Optimistic / Breakthrough
  bio01: 'optimistic', ms10: 'optimistic', bio03: 'optimistic', ms07: 'optimistic',
  ms06: 'optimistic', ms01: 'optimistic', ms02: 'optimistic', ms04: 'optimistic',
  ms11: 'optimistic', ms09: 'optimistic', ms14: 'optimistic', p_elo06: 'optimistic',
  p_rob01: 'optimistic', p_rob02: 'optimistic', p_rob03: 'optimistic',
  // Crisis / Dystopian
  ai15: 'crisis', ai04: 'crisis', ai12: 'crisis', ai19: 'crisis', ai20: 'crisis',
  ai22: 'crisis', bio02: 'crisis', ft01: 'crisis', ft02: 'crisis', ft04: 'crisis',
  ft05: 'crisis', ft08: 'crisis', cw04: 'crisis', p_jen01: 'crisis', p_jen02: 'crisis',
  p_put02: 'crisis', p_put04: 'crisis', p_put05: 'crisis', cw08: 'crisis',
  // Wild & Fun
  al01: 'fun', cw01: 'fun', al02: 'fun', al03: 'fun', cw02: 'fun', al04: 'fun',
  al05: 'fun', cw03: 'fun', cw05: 'fun', cw06: 'fun', cw07: 'fun', cw09: 'fun',
  cw10: 'fun', p_rog01: 'fun', p_rog02: 'fun', p_rog06: 'fun', ms15: 'fun',
  ms16: 'fun', ai24: 'fun'
  // Everything else (major structural shifts, IPOs, laws, KYC, tariffs, feuds, BTC/Gold) -> 'disruptive'
};

for (const p of PREDICTIONS) {
  if (!p.tone) p.tone = TONE_BY_ID[p.id] || 'disruptive';
}

export const PRESETS = [
  {
    id: 'balanced',
    name: '🎲 Balanced 2027 Chaos',
    description: 'The ultimate mix: AI & Compute Lockdown, CMLase/Bio, Fourth Turning, Wildcard Players & Aliens.',
    pick: () => {
      const buckets = {
        ai2027: 5,
        moonshots: 5,
        'fourth-turning': 4,
        players: 5,
        conspiracy: 5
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
    name: '🤖 AI & Compute Lockdown',
    description: 'AGI takeoff, GPU ownership restrictions, open-weights bans, bio-risk & tech titans.',
    pick: () => {
      const pool = [
        ...PREDICTIONS.filter(p => p.category === 'ai2027').map(p => p.id),
        'bio02', 'ms01', 'ms02', 'p_jen01', 'p_jen02', 'p_jen05',
        'p_elo01', 'p_elo06', 'p_alt01', 'p_alt05', 'p_tru01', 'cw05'
      ];
      return [...new Set(pool)].sort(() => Math.random() - 0.5).slice(0, 24);
    }
  },
  {
    id: 'moonshots',
    name: '🧬 Aging Cure & Tech Leaps',
    description: 'CMLase, 10-year age reversal, reverse genetics, cancer vaccines, robots, fusion & Tony Robbins.',
    pick: () => {
      const pool = [
        ...PREDICTIONS.filter(p => p.category === 'moonshots').map(p => p.id),
        'ai01', 'ai16', 'ai20', 'p_rob01', 'p_rob02', 'p_elo06',
        'p_alt02', 'p_rog01', 'cw10', 'ft03', 'cw12', 'al04'
      ];
      return [...new Set(pool)].sort(() => Math.random() - 0.5).slice(0, 24);
    }
  },
  {
    id: 'fourth-turning',
    name: '🌍 Fourth Turning Climax',
    description: 'Debt crisis, Taiwan, grid blackouts, Gold $6K, BTC $150K, Trump, Putin & compute controls.',
    pick: () => {
      const pool = [
        ...PREDICTIONS.filter(p => p.category === 'fourth-turning').map(p => p.id),
        'p_tru01', 'p_tru02', 'p_tru03', 'p_put02', 'p_put04', 'p_put05',
        'p_elo05', 'p_jen02', 'ai04', 'ai09', 'ai19', 'ai21', 'p_rob03', 'cw08'
      ];
      return [...new Set(pool)].sort(() => Math.random() - 0.5).slice(0, 24);
    }
  },
  {
    id: 'players',
    name: '🎭 Wildcard Players',
    description: 'All 21 main-character moves (Jensen, Elon, Altman, Trump, Putin, Tony Robbins & Joe Rogan) + 3 wildcards.',
    pick: () => {
      const playerIds = PREDICTIONS.filter(p => p.category === 'players').map(p => p.id);
      const extras = ['al01', 'bio01', 'ai14'];
      return [...playerIds, ...extras].sort(() => Math.random() - 0.5).slice(0, 24);
    }
  },
  {
    id: 'unhinged',
    name: '🛸 Aliens, Nordics & Full Chaos',
    description: 'Open Contact, Nordics, Mantids, UAP disclosure, Jesus returning, DIY rejuvenation & JRE bombshells.',
    pick: () => {
      const pool = [
        ...PREDICTIONS.filter(p => p.category === 'conspiracy').map(p => p.id),
        'p_rog01', 'p_rog02', 'bio01', 'bio02', 'bio03', 'ms10',
        'ai15', 'ai19', 'ai22', 'p_put04', 'cw04'
      ];
      return [...new Set(pool)].sort(() => Math.random() - 0.5).slice(0, 24);
    }
  }
];
