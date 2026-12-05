// Mock financial data for the Finance Tracker Pro app

export const portfolioData = [
  { month: "Jan", value: 42500, change: 2.3 },
  { month: "Feb", value: 45200, change: 6.4 },
  { month: "Mar", value: 43800, change: -3.1 },
  { month: "Apr", value: 48100, change: 9.8 },
  { month: "May", value: 47200, change: -1.9 },
  { month: "Jun", value: 51400, change: 8.9 },
  { month: "Jul", value: 53800, change: 4.7 },
];

export const spendingCategories = [
  { name: "Housing", value: 1850, color: "#f0a500" },
  { name: "Food", value: 620, color: "#10b981" },
  { name: "Transport", value: 380, color: "#3b82f6" },
  { name: "Entertainment", value: 290, color: "#8b5cf6" },
  { name: "Utilities", value: 245, color: "#ef4444" },
  { name: "Other", value: 185, color: "#6b7280" },
];

export const candlestickData = [
  { date: "2024-01-02", open: 152.5, high: 155.2, low: 151.8, close: 154.3 },
  { date: "2024-01-03", open: 154.3, high: 156.8, low: 153.5, close: 155.9 },
  { date: "2024-01-04", open: 155.9, high: 157.2, low: 154.1, close: 154.8 },
  { date: "2024-01-05", open: 154.8, high: 158.5, low: 154.2, close: 157.6 },
  { date: "2024-01-08", open: 157.6, high: 159.3, low: 156.4, close: 158.1 },
  { date: "2024-01-09", open: 158.1, high: 160.2, low: 157.3, close: 159.8 },
  { date: "2024-01-10", open: 159.8, high: 161.5, low: 158.9, close: 160.4 },
  { date: "2024-01-11", open: 160.4, high: 162.1, low: 159.2, close: 161.7 },
  { date: "2024-01-12", open: 161.7, high: 163.8, low: 160.5, close: 162.9 },
  { date: "2024-01-15", open: 162.9, high: 164.2, low: 161.3, close: 163.5 },
];

export const stockList = [
  { symbol: "AAPL", name: "Apple Inc.", price: 195.83, change: 2.34, pct: 1.21 },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 141.80, change: -0.95, pct: -0.67 },
  { symbol: "MSFT", name: "Microsoft Corp.", price: 378.91, change: 4.12, pct: 1.10 },
  { symbol: "AMZN", name: "Amazon.com Inc.", price: 178.25, change: 1.88, pct: 1.07 },
  { symbol: "NVDA", name: "NVIDIA Corp.", price: 495.22, change: 12.45, pct: 2.58 },
  { symbol: "TSLA", name: "Tesla Inc.", price: 248.50, change: -3.20, pct: -1.27 },
  { symbol: "META", name: "Meta Platforms", price: 356.70, change: 5.60, pct: 1.60 },
  { symbol: "NFLX", name: "Netflix Inc.", price: 485.33, change: 2.15, pct: 0.44 },
  { symbol: "AMD", name: "Advanced Micro Devices", price: 122.45, change: -1.30, pct: -1.05 },
  { symbol: "JPM", name: "JPMorgan Chase", price: 172.90, change: 0.85, pct: 0.49 },
];

export const currencyRates = [
  { from: "USD", to: "EUR", rate: 0.92, change: -0.003 },
  { from: "USD", to: "GBP", rate: 0.79, change: 0.002 },
  { from: "USD", to: "JPY", rate: 149.50, change: 0.35 },
  { from: "USD", to: "CHF", rate: 0.88, change: -0.001 },
  { from: "USD", to: "CAD", rate: 1.35, change: 0.008 },
  { from: "USD", to: "AUD", rate: 1.52, change: 0.012 },
  { from: "USD", to: "CNY", rate: 7.18, change: -0.02 },
  { from: "USD", to: "INR", rate: 83.12, change: 0.15 },
];

export const aiRecommendations = [
  {
    title: "Increase Tech Allocation",
    description: "Based on current market momentum and your risk profile, increasing technology sector exposure by 5% could improve expected returns by 1.2% annually.",
    confidence: 87,
    type: "buy" as const,
  },
  {
    title: "Rebalance Fixed Income",
    description: "Your bond allocation is overweight in long-duration instruments. Consider shifting 3% to intermediate-term bonds to reduce interest rate risk.",
    confidence: 92,
    type: "adjust" as const,
  },
  {
    title: "Take Profits on NVDA",
    description: "NVIDIA has reached 125% of your target price. Consider taking partial profits to lock in gains and reduce portfolio concentration risk.",
    confidence: 78,
    type: "sell" as const,
  },
  {
    title: "Emergency Fund Optimization",
    description: "Your emergency fund is earning below-market rates. Moving $15,000 to a high-yield account could generate an additional $600/year.",
    confidence: 95,
    type: "info" as const,
  },
];

export const goals = [
  { name: "Emergency Fund", target: 25000, current: 18500, color: "#f0a500" },
  { name: "Retirement", target: 500000, current: 142000, color: "#10b981" },
  { name: "Vacation Fund", target: 5000, current: 3200, color: "#3b82f6" },
  { name: "New Car", target: 35000, current: 12800, color: "#8b5cf6" },
];

export const transactions = [
  { date: "2024-07-26", description: "Grocery Store", category: "Food", amount: -85.50 },
  { date: "2024-07-25", description: "Monthly Salary", category: "Income", amount: 5200.00 },
  { date: "2024-07-24", description: "Electric Bill", category: "Utilities", amount: -142.30 },
  { date: "2024-07-23", description: "Gas Station", category: "Transport", amount: -45.00 },
  { date: "2024-07-22", description: "Restaurant", category: "Food", amount: -67.80 },
  { date: "2024-07-21", description: "Netflix Subscription", category: "Entertainment", amount: -15.99 },
  { date: "2024-07-20", description: "Freelance Payment", category: "Income", amount: 1500.00 },
  { date: "2024-07-19", description: "Rent Payment", category: "Housing", amount: -1850.00 },
];

export const heatmapData = [
  ["AAPL", 2.34, 1.21], ["GOOGL", -0.95, -0.67], ["MSFT", 4.12, 1.10],
  ["AMZN", 1.88, 1.07], ["NVDA", 12.45, 2.58], ["TSLA", -3.20, -1.27],
  ["META", 5.60, 1.60], ["NFLX", 2.15, 0.44], ["AMD", -1.30, -1.05],
  ["JPM", 0.85, 0.49], ["V", 1.20, 0.52], ["MA", 2.10, 0.88],
  ["WMT", -0.45, -0.22], ["PG", 0.30, 0.15], ["JNJ", -0.80, -0.42],
];
