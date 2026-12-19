export const researchCategories = [
  { id: "equity-fundamental", label: "Equity Fundamental", count: 45, description: "Deep-dive company & sector analysis" },
  { id: "equity-technical", label: "Equity Technical", count: 38, description: "Chart patterns, indicators & price action" },
  { id: "derivatives", label: "Derivatives Strategy", count: 32, description: "F&O strategies, hedging & arbitrage" },
  { id: "commodities", label: "Commodity Research", count: 28, description: "Bullion, base metals, energy & agri" },
  { id: "currency", label: "Currency Outlook", count: 18, description: "Forex pairs, macros & hedging" },
  { id: "mutual-funds", label: "Mutual Fund Analysis", count: 25, description: "Fund reviews, NAV tracking & allocation" },
  { id: "ipo", label: "IPO Analysis", count: 12, description: "Issue grading, allotment & listing" },
  { id: "market-outlook", label: "Market Outlook", count: 22, description: "Daily, weekly & monthly perspectives" },
];

export const featuredResearch = [
  {
    id: 1,
    title: "Resilient Growth Amid Global Headwinds",
    category: "Market Outlook",
    subCategory: "Monthly Perspective",
    date: "Dec 15, 2026",
    readTime: "8 min",
    image: "/images/research-equity.svg",
    excerpt:
      "Indian equities demonstrate structural strength despite global uncertainty. Domestic macros, corporate earnings trajectory, and policy continuity provide a strong foundation for 2027.",
    tags: ["Macro", "Earnings", "Policy"],
    author: "Research Team",
    link: "/research/market-outlook-dec-2026",
  },
  {
    id: 2,
    title: "Banking Sector: Credit Growth vs Asset Quality",
    category: "Equity Fundamental",
    subCategory: "Sector Report",
    date: "Dec 10, 2026",
    readTime: "12 min",
    image: "/images/research-equity.svg",
    excerpt:
      "Deep dive into Q3FY27 banking results showing sustained credit growth at 15%+ YoY while asset quality metrics improve. Private banks lead; PSU banks catching up.",
    tags: ["Banking", "Q3FY27", "Credit Growth"],
    author: "Banking Analyst",
    link: "/research/banking-sector-q3fy27",
  },
  {
    id: 3,
    title: "Nifty 50 Technical Setup: 25,800 Key Resistance",
    category: "Equity Technical",
    subCategory: "Weekly Chart",
    date: "Dec 8, 2026",
    readTime: "5 min",
    image: "/images/research-equity.svg",
    excerpt:
      "Nifty consolidating near 25,800 resistance with bullish divergences on weekly RSI. Breakout could target 26,500; support at 25,200. FII flows critical.",
    tags: ["Nifty", "Technical", "Weekly"],
    author: "Technical Analyst",
    link: "/research/nifty-technical-dec",
  },
  {
    id: 4,
    title: "Gold & Silver: Safe Haven Demand Returns",
    category: "Commodities",
    subCategory: "Bullion Report",
    date: "Dec 5, 2026",
    readTime: "7 min",
    image: "/images/research-commodities.svg",
    excerpt:
      "Geopolitical tensions and central bank buying drive gold toward ₹78,000/10g. Silver outperforms on industrial demand. MCX gold support at ₹75,500.",
    tags: ["Gold", "Silver", "Bullion"],
    author: "Commodity Analyst",
    link: "/research/gold-silver-dec",
  },
  {
    id: 5,
    title: "USD/INR: Range-bound with RBI Intervention",
    category: "Currency",
    subCategory: "Fortnightly",
    date: "Dec 1, 2026",
    readTime: "6 min",
    image: "/images/research-commodities.svg",
    excerpt:
      "Rupee stable at 84.50–85.20 range with active RBI intervention. Forward premiums compress; watch US CPI and Fed minutes for directional bias.",
    tags: ["USD/INR", "RBI", "Forex"],
    author: "Currency Analyst",
    link: "/research/usdinr-dec",
  },
  {
    id: 6,
    title: "Top 5 ELSS Funds for Tax Saving FY27",
    category: "Mutual Funds",
    subCategory: "Fund Selection",
    date: "Nov 28, 2026",
    readTime: "9 min",
    image: "/images/research-fixed-income.svg",
    excerpt:
      "Comparative analysis of 38 ELSS funds on 3/5-year returns, risk ratios, portfolio quality, and fund manager tenure. Top picks: Quant, Parag, Nippon, SBI, Axis.",
    tags: ["ELSS", "Tax Saving", "Fund Review"],
    author: "MF Research Team",
    link: "/research/elss-top5-fy27",
  },
];

export const marketCommentary = [
  {
    id: 1,
    title: "Hot Pursuit: Midcap Momentum Continues",
    type: "Equity Commentary",
    timestamp: "09:45 AM",
    summary: "Midcap index outperforms for 3rd straight session; PSU capex plays in focus.",
  },
  {
    id: 2,
    title: "Crude Oil Slips Below $72 on Demand Concerns",
    type: "Commodity Commentary",
    timestamp: "09:30 AM",
    summary: "OPEC+ production hike fears weigh; natural gas rises on cold weather forecasts.",
  },
  {
    id: 3,
    title: "RBI Holds Rates; Liquidity Stance Neutral",
    type: "Market Commentary",
    timestamp: "09:15 AM",
    summary: "MPC maintains repo at 6.50%; inflation projected at 4.5% for FY27.",
  },
];

export const newsCategories = [
  { id: "hot-pursuit", label: "Hot Pursuit", color: "bg-red-500" },
  { id: "live-news", label: "Live News", color: "bg-blue-500" },
  { id: "market-commentary", label: "Market Commentary", color: "bg-green-500" },
];