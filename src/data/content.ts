export const SITE = {
  name: 'AlphaTradeX',
  slogan: 'Do anything just gain.',
  repo: 'https://github.com/lehamsterdu69-wq/alphatradex',
  license: 'Open Source — MIT License',
  description:
    'AlphaTradeX is an open-source Python script that runs autonomously H24. It lets an AI trade automatically on financial markets through the IG API.',
};

export interface NavLink { label: string; href: string; external?: boolean }
export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#top' },
  { label: 'How it works', href: '#how' },
  { label: 'Risk', href: '#risk' },
  { label: 'Monitoring', href: '#monitoring' },
  { label: 'Open Source', href: '#opensource' },
  { label: 'GitHub', href: SITE.repo, external: true },
];

export const HERO = {
  title: 'AlphaTradeX',
  subtitle: 'Do anything just gain.',
  body: 'Autonomous AI-powered trading. Open source. Built for H24 execution.',
  primary: { label: 'View on GitHub', href: SITE.repo, external: true },
  secondary: { label: 'Explore the system', href: '#how' },
};

export const HOW = {
  eyebrow: 'How it works',
  title: 'A two-stage LLM pipeline',
  intro:
    'Each cycle runs a deliberate two-stage pipeline: broad research happens once, deep analysis stays focused.',
  stages: [
    {
      key: 'screening',
      name: 'Screening',
      role: 'Searches the web for macro catalysts and shortlists tradeable markets. Never decides BUY / SELL.',
      points: [
        'Scans the market',
        'Analyses fundamental context',
        'Analyses sentiment',
        'Identifies important technical levels',
      ],
      result: '4 to 7 potential candidates, each with a justification.',
    },
    {
      key: 'decision',
      name: 'Decision',
      role: 'Receives only the shortlist plus the macro summary and open positions, then scores each candidate.',
      points: [
        'Deeper fundamental analysis',
        'Deeper sentiment analysis',
        'Deeper technical analysis',
      ],
      result: 'BUY · SELL · WAIT with Take Profit and Stop Loss.',
    },
  ],
};

export const RISK = {
  eyebrow: 'Risk Management',
  title: 'Deterministic guard-rails around every trade',
  items: [
    {
      name: 'Position Sizing',
      body:
        'You configure a percentage of capital. This constraint defines the size of every position the bot opens.',
    },
    {
      name: 'TP / SL',
      body:
        'Take Profit and Stop Loss levels are generated directly by the AI, then enforced by deterministic logic.',
    },
    {
      name: 'Drawdown Guard',
      body:
        'A hard limit of 5% daily drawdown. If reached, the bot cuts trading for the day.',
    },
  ],
};

export const MONITORING = {
  eyebrow: 'Monitoring',
  title: 'Full visibility, no black box',
  items: [
    {
      name: 'Logs',
      body:
        'Every trade, every decision, every event is recorded so the system stays auditable.',
    },
    {
      name: 'Dashboard',
      body:
        'A live supervision dashboard. The figures shown here are simulated demo data, not real performance.',
    },
  ],
  // Simulated marketing demo data — explicitly NOT real performance.
  dashboard: [
    { k: 'STATUS', v: 'RUNNING' },
    { k: 'MARKET', v: 'ACTIVE' },
    { k: 'POSITIONS', v: '03' },
    { k: 'DAILY P&L', v: '+1.82%' },
    { k: 'DRAWDOWN', v: '0.74%' },
    { k: 'AI MODEL', v: 'GEMINI' },
  ],
};

export const MARKETS = [
  { name: 'Forex', desc: 'Currency pairs, 24/5 liquidity.' },
  { name: 'Stocks', desc: 'Equities across major exchanges.' },
  { name: 'Commodities', desc: 'Metals, energy, agriculture.' },
  { name: 'Indices', desc: ' baskets of leading markets.' },
];

export const AI = {
  eyebrow: 'AI Model',
  title: 'Model-agnostic by design',
  body: 'Gemini is used by default. But AlphaTradeX remains compatible with different AI models — any OpenAI-compatible endpoint works as a fallback.',
  tagline: 'Gemini by default. Model-agnostic architecture.',
  reasoning:
    'No technical data is forced into the LLM. The model reasons from the candidates, the justifications, and the provided context only.',
};

export const OPENSOURCE = {
  eyebrow: 'Open Source',
  title: 'Read the code. Understand the system. Build on it.',
  body: 'Every line is public. The whole pipeline — screening, decision, execution, risk — is inspectable and adaptable.',
  stack: ['GitHub', 'Python', 'IG API', 'Gemini'],
  cta: { label: 'View GitHub Repository', href: SITE.repo, external: true },
};

export const QUICK_START = {
  eyebrow: 'Quick Start',
  title: 'Run it in minutes',
  // Verified env variables from the actual alphatradex repository.
  steps: [
    { cmd: 'git clone https://github.com/lehamsterdu69-wq/alphatradex' },
    { cmd: 'cd alphatradex' },
    { cmd: 'pip install -r requirements.txt' },
  ],
  env: ['IG_API_KEY=', 'IG_USERNAME=', 'IG_PASSWORD=', 'GEMINI_API_KEY='],
  note: 'Always start in DEMO mode. See the repository for the full .env.example template.',
};

export const FINAL_CTA = {
  title: 'Let the machine trade.',
  subtitle: 'Open source. Autonomous. AI-powered.',
  cta: { label: 'GitHub', href: SITE.repo, external: true },
};

export const DISCLAIMER =
  'AlphaTradeX is provided for educational purposes only. Trading financial markets involves substantial risk. This project does not constitute financial advice. Use at your own risk.';
