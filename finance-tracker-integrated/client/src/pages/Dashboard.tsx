import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedString from "@/components/AnimatedString";
import { useVisualsOverrides } from "@/contexts/VisualsContext";
import { motion } from "framer-motion";
import {
  TrendingUp, TrendingDown, Wallet, PiggyBank, CreditCard, Target,
  ArrowUpRight, ArrowDownRight, Banknote, Briefcase,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart as RePieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line,
} from "recharts";
import { portfolioData, spendingCategories, transactions, goals } from "@/lib/mockData";
import { toast } from "sonner";
import { Link } from "wouter";

const balanceCards = [
  { label: "Total Balance", value: "$53,842.50", change: "+2.4%", up: true, icon: Wallet },
  { label: "Monthly Income", value: "$6,700.00", change: "+0%", up: true, icon: Banknote },
  { label: "Monthly Expenses", value: "$3,570.59", change: "-4.2%", up: false, icon: CreditCard },
  { label: "Net Savings", value: "$3,129.41", change: "+8.1%", up: true, icon: PiggyBank },
];

export default function Dashboard() {
  // Apply wave overrides for this page
  useVisualsOverrides('dashboard', {
    warpIntensity: 1.2,
    brightness: 0.25,
    color1: '#f0a500',
    color2: '#00aaff',
  });

  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-6 h-px bg-amber" />
                <span className="text-[10px] font-mono font-bold tracking-widest text-amber">PORTFOLIO COMMAND</span>
              </div>
              <h1 className="font-display font-bold text-3xl">
                <AnimatedString text="Financial Dashboard" duration={0.8} />
              </h1>
              <p className="text-muted-foreground mt-1 font-mono text-xs">Last updated: Jul 26, 2024 · 4:32 PM · <span className="text-emerald-400">LIVE</span></p>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <button
                onClick={() => toast("Feature coming soon")}
                className="px-4 py-2 border border-border rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:border-amber/50 transition-colors active:scale-[0.97] duration-160"
              >
                Connect Bank
              </button>
              <button
                onClick={() => toast("Feature coming soon")}
                className="px-4 py-2 bg-amber text-primary-foreground rounded-md text-sm font-semibold hover:opacity-90 transition-opacity active:scale-[0.97] duration-160"
              >
                Export Report
              </button>
            </div>
          </div>

          {/* Balance Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {balanceCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className="p-5 rounded-lg border border-border bg-card"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-muted-foreground font-mono">{card.label.toUpperCase()}</span>
                  <card.icon className="w-4 h-4 text-amber" />
                </div>
                <p className="font-mono text-xl font-bold">{card.value}</p>
                <div className={`flex items-center gap-1 mt-2 text-xs font-mono ${card.up ? "text-emerald-400" : "text-red-400"}`}>
                  {card.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {card.change} vs last month
                </div>
              </motion.div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-3 gap-5 mb-8">
            {/* Portfolio Chart */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="lg:col-span-2 p-5 rounded-lg border border-border bg-card"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-mono text-xs font-bold tracking-widest text-muted-foreground">PORTFOLIO PERFORMANCE</h3>
                <span className="text-xs font-mono text-amber">$53,842.50 (+26.5%)</span>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={portfolioData}>
                    <defs>
                      <linearGradient id="portGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f0a500" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#f0a500" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#8a8a8e" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#8a8a8e" }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#141416", border: "1px solid #2a2a2e", borderRadius: "8px", fontSize: "12px" }}
                      labelStyle={{ color: "#8a8a8e" }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#f0a500" fill="url(#portGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Spending Pie */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="p-5 rounded-lg border border-border bg-card"
            >
                <h3 className="font-mono text-xs font-bold tracking-widest text-muted-foreground">MONTHLY SPENDING</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                    <Pie
                      data={spendingCategories}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {spendingCategories.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: "#141416", border: "1px solid #2a2a2e", borderRadius: "8px", fontSize: "12px" }}
                    />
                  </RePieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-2">
                {spendingCategories.slice(0, 4).map((cat) => (
                  <div key={cat.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                      <span className="text-muted-foreground">{cat.name}</span>
                    </div>
                    <span className="font-mono">${cat.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Transactions & Goals */}
          <div className="grid lg:grid-cols-2 gap-5">
            {/* Recent Transactions */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="p-5 rounded-lg border border-border bg-card"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-mono text-xs font-bold tracking-widest text-muted-foreground">RECENT TRANSACTIONS</h3>
                <span className="text-xs text-muted-foreground font-mono">8 entries</span>
              </div>
              <div className="space-y-3">
                {transactions.map((txn, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-md flex items-center justify-center ${
                        txn.amount > 0 ? "bg-emerald-500/10" : "bg-red-500/10"
                      }`}>
                        {txn.amount > 0 ? (
                          <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4 text-red-400" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{txn.description}</p>
                        <p className="text-[11px] text-muted-foreground font-mono">{txn.date}</p>
                      </div>
                    </div>
                    <span className={`font-mono text-sm font-medium ${
                      txn.amount > 0 ? "text-emerald-400" : "text-red-400"
                    }`}>
                      {txn.amount > 0 ? "+" : ""}${Math.abs(txn.amount).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Financial Goals */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.5 }}
              className="p-5 rounded-lg border border-border bg-card"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-mono text-xs font-bold tracking-widest text-muted-foreground">FINANCIAL GOALS</h3>
                <button
                  onClick={() => toast("Feature coming soon")}
                  className="text-xs text-amber font-medium hover:opacity-80"
                >
                  + Add Goal
                </button>
              </div>
              <div className="space-y-5">
                {goals.map((goal) => {
                  const pct = Math.round((goal.current / goal.target) * 100);
                  return (
                    <div key={goal.name}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">{goal.name}</span>
                        <span className="font-mono text-xs text-muted-foreground">
                          ${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.8, delay: 0.3 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: goal.color }}
                        />
                      </div>
                      <p className="text-[11px] font-mono text-muted-foreground mt-1">{pct}% complete</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
