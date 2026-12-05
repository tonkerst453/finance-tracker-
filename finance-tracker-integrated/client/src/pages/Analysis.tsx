import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedString from "@/components/AnimatedString";
import { useVisualsOverrides } from "@/contexts/VisualsContext";
import { motion } from "framer-motion";
import {
  Sparkles, Brain, TrendingUp, Target, AlertTriangle,
  CheckCircle, ArrowUpRight, ArrowDownRight, Info,
  PieChart as PieChartIcon, BarChart3, Activity,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { aiRecommendations, portfolioData, spendingCategories } from "@/lib/mockData";
import { toast } from "sonner";

const incomeVsExpense = [
  { month: "Jan", income: 5200, expense: 3800 },
  { month: "Feb", income: 5200, expense: 3650 },
  { month: "Mar", income: 6700, expense: 4100 },
  { month: "Apr", income: 5200, expense: 3900 },
  { month: "May", income: 5200, expense: 3750 },
  { month: "Jun", income: 6700, expense: 4200 },
  { month: "Jul", income: 6700, expense: 3570 },
];

const riskProfile = [
  { metric: "Volatility", value: 65 },
  { metric: "Growth", value: 82 },
  { metric: "Stability", value: 70 },
  { metric: "Diversification", value: 75 },
  { metric: "Liquidity", value: 88 },
  { metric: "Risk", value: 45 },
];

const recTypeColors = {
  buy: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
  sell: "text-red-400 bg-red-500/10 border-red-500/30",
  adjust: "text-amber bg-amber/10 border-amber/30",
  info: "text-blue-400 bg-blue-500/10 border-blue-500/30",
};

const recTypeIcons = {
  buy: TrendingUp,
  sell: ArrowDownRight,
  adjust: Brain,
  info: Info,
};

export default function Analysis() {
  useVisualsOverrides('analysis', {
    warpIntensity: 1.0,
    brightness: 0.22,
    color1: '#10b981',
    color2: '#3b82f6',
  });

  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-6 h-px bg-amber" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-amber">ANALYTICS ENGINE</span>
            </div>
            <h1 className="font-display font-bold text-3xl">Financial Analysis</h1>
            <p className="text-muted-foreground mt-1 font-mono text-xs">AI-powered insights and predictive analytics · <span className="text-emerald-400">ML ACTIVE</span></p>
          </div>

          {/* AI Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-px bg-amber" />
              <Sparkles className="w-4 h-4 text-amber" />
              <h2 className="font-display font-bold text-lg">AI Recommendations</h2>
              <span className="text-[11px] font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded">4 new insights</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {aiRecommendations.map((rec, i) => {
                const Icon = recTypeIcons[rec.type];
                return (
                  <motion.div
                    key={rec.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.08 }}
                    className="p-5 rounded-lg border border-border bg-card"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 ${recTypeColors[rec.type].split(" ").slice(1, 3).join(" ")}`}>
                        <Icon className={`w-4 h-4 ${recTypeColors[rec.type].split(" ")[0]}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-sm">{rec.title}</h3>
                          <span className="text-[11px] font-mono text-muted-foreground">
                            {rec.confidence}% confidence
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{rec.description}</p>
                        <div className="flex items-center gap-2 mt-3">
                          <button
                            onClick={() => toast("Action applied")}
                            className="px-3 py-1 bg-amber/10 text-amber rounded text-xs font-medium hover:bg-amber/20 transition-colors"
                          >
                            Apply
                          </button>
                          <button
                            onClick={() => toast("Dismissed")}
                            className="px-3 py-1 text-muted-foreground text-xs hover:text-foreground transition-colors"
                          >
                            Dismiss
                          </button>
                        </div>
                      </div>
                    </div>
                    {/* Confidence bar */}
                    <div className="mt-3 h-1 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-amber transition-all duration-500"
                        style={{ width: `${rec.confidence}%` }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-5 mb-8">
            {/* Income vs Expense */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="p-5 rounded-lg border border-border bg-card"
            >
              <h3 className="font-mono text-xs font-bold tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                <BarChart3 className="w-3.5 h-3.5 text-muted-foreground" />
                INCOME VS EXPENSES
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={incomeVsExpense}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#8a8a8e" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#8a8a8e" }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#141416", border: "1px solid #2a2a2e", borderRadius: "8px", fontSize: "12px" }}
                      labelStyle={{ color: "#8a8a8e" }}
                    />
                    <Legend wrapperStyle={{ fontSize: "12px" }} />
                    <Bar dataKey="income" fill="#f0a500" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="expense" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Risk Profile Radar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="p-5 rounded-lg border border-border bg-card"
            >
              <h3 className="font-mono text-xs font-bold tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-muted-foreground" />
                RISK PROFILE ANALYSIS
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={riskProfile}>
                    <PolarGrid stroke="rgba(255,255,255,0.08)" />
                    <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: "#8a8a8e" }} />
                    <PolarRadiusAxis tick={{ fontSize: 9, fill: "#8a8a8e" }} />
                    <Radar
                      name="Portfolio"
                      dataKey="value"
                      stroke="#f0a500"
                      fill="#f0a500"
                      fillOpacity={0.2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>

          {/* Predictive Insights */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="p-5 rounded-lg border border-border bg-card"
          >
            <h3 className="font-mono text-xs font-bold tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
              <Brain className="w-3.5 h-3.5 text-muted-foreground" />
              PREDICTIVE SAVINGS PROJECTION
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={portfolioData}>
                  <defs>
                    <linearGradient id="predictGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#8a8a8e" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#8a8a8e" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#141416", border: "1px solid #2a2a2e", borderRadius: "8px", fontSize: "12px" }}
                    labelStyle={{ color: "#8a8a8e" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#10b981"
                    fill="url(#predictGrad)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border">
              <div>
                <p className="text-[11px] text-muted-foreground font-mono">PROJECTED 6M</p>
                <p className="font-mono text-lg font-bold text-emerald-400">$68,200</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground font-mono">GROWTH RATE</p>
                <p className="font-mono text-lg font-bold text-amber">+26.7%</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground font-mono">RISK SCORE</p>
                <p className="font-mono text-lg font-bold text-blue-400">Moderate</p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
