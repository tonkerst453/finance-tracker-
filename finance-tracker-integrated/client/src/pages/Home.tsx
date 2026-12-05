import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Shield, ArrowLeftRight, TrendingUp, BarChart3, Sparkles,
  Target, Lock, Activity, PieChart, Terminal, Server,
  Database, Globe, Cpu, ArrowRight,
} from "lucide-react";
import { portfolioData } from "@/lib/mockData";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";

const features = [
  { icon: Shield, title: "Bank Linking API", desc: "Secure integration with 10,000+ banks. Real-time balance updates and transaction syncing with end-to-end encryption.", meta: "OAuth2 · E2E Encrypted" },
  { icon: ArrowLeftRight, title: "Currency Converter", desc: "Live exchange rates via Forex APIs. Multi-currency wallet support with historical conversion charts.", meta: "9 Currencies · Live API" },
  { icon: TrendingUp, title: "Stock Market Scanner", desc: "External API integration for live market data. Custom filters, alerts for stock movements and trading signals.", meta: "Alpha Vantage · Yahoo Finance" },
  { icon: BarChart3, title: "Interactive Charts", desc: "Line, bar, candlestick, pie, and heatmap charts. Dynamic dashboards with drag-and-drop widgets.", meta: "Recharts · D3" },
  { icon: Sparkles, title: "AI Recommendations", desc: "AI-powered investment recommendations based on your risk profile and market conditions.", meta: "ML Engine · 94.7% Accuracy" },
  { icon: Target, title: "Goal Tracker", desc: "Set financial goals with progress bars. Automated savings plans and milestone notifications.", meta: "Push · Email · SMS" },
];

const stats = [
  { label: "Connected Banks", value: "10,000+" },
  { label: "Tracked Assets", value: "2.4M" },
  { label: "AI Predictions", value: "94.7%" },
  { label: "Avg. Returns", value: "+18.3%" },
];

const systemStatus = [
  { label: "API Gateway", status: "ONLINE", latency: "12ms" },
  { label: "Auth Service", status: "ONLINE", latency: "8ms" },
  { label: "Analytics Engine", status: "ONLINE", latency: "45ms" },
  { label: "Data Pipeline", status: "ONLINE", latency: "23ms" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 relative overflow-hidden">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber/20 bg-amber/5 mb-8">
                  <Activity className="w-3.5 h-3.5 text-amber" />
                  <span className="text-[10px] font-mono font-bold tracking-widest text-amber">SYSTEMS ACTIVE</span>
                </div>
                <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.08] mb-6">
                  Track. Analyze.{" "}
                  <span className="text-amber">Outperform.</span>
                </h1>
                <p className="text-base text-muted-foreground mb-8 max-w-lg leading-relaxed">
                  Institutional-grade financial analysis platform. Real-time market data,
                  AI-powered insights, and interactive visualization — engineered for precision.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/dashboard">
                    <span className="inline-flex items-center gap-2 px-6 py-3 bg-amber text-primary-foreground rounded-md font-semibold text-sm hover:opacity-90 transition-opacity active:scale-[0.97] duration-160">
                      Connect Portfolio
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                  <Link href="/analysis">
                    <span className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-md font-medium text-sm text-muted-foreground hover:text-foreground hover:border-amber/40 transition-colors active:scale-[0.97] duration-160">
                      Run Analysis
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Terminal Preview Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="lg:col-span-5"
            >
              <div className="rounded-lg border border-border bg-card overflow-hidden">
                {/* Terminal Header */}
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-muted/30">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber" />
                  <div className="w-2.5 h-2.5 rounded-full bg-muted" />
                  <div className="w-2.5 h-2.5 rounded-full bg-muted" />
                  <span className="ml-2 text-[10px] font-mono text-muted-foreground">ledger-terminal</span>
                </div>
                {/* Portfolio Chart */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono text-muted-foreground tracking-widest">PORTFOLIO</span>
                    <span className="text-[10px] font-mono text-amber">+$11,300 (+26.5%)</span>
                  </div>
                  <div className="h-36">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={portfolioData}>
                        <defs>
                          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f0a500" stopOpacity={0.25} />
                            <stop offset="95%" stopColor="#f0a500" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                        <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#8a8a8e" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 9, fill: "#8a8a8e" }} axisLine={false} tickLine={false} width={35} />
                        <Tooltip
                          contentStyle={{ backgroundColor: "#141416", border: "1px solid #2a2a2e", borderRadius: "6px", fontSize: "11px" }}
                          labelStyle={{ color: "#8a8a8e" }}
                        />
                        <Area type="monotone" dataKey="value" stroke="#f0a500" fill="url(#colorValue)" strokeWidth={1.5} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  {/* Stats Row */}
                  <div className="grid grid-cols-4 gap-2 mt-3 pt-3 border-t border-border">
                    {stats.map((s) => (
                      <div key={s.label} className="text-center">
                        <p className="font-mono text-sm font-bold text-amber">{s.value}</p>
                        <p className="text-[9px] text-muted-foreground mt-0.5">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* System Status Bar */}
      <section className="border-y border-border bg-card/30">
        <div className="container py-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              {systemStatus.map((s) => (
                <div key={s.label} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-[10px] font-mono text-muted-foreground">{s.label}</span>
                  <span className="text-[10px] font-mono text-amber">{s.latency}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-mono text-lg font-bold text-amber">{stat.value}</p>
                  <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-px bg-amber" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-amber">CORE CAPABILITIES</span>
            </div>
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-3">
              Engineered for <span className="text-amber">precision</span>
            </h2>
            <p className="text-muted-foreground max-w-xl text-sm">
              Every module built to institutional standards. From bank linking to AI recommendations,
              the entire platform operates as a unified financial analysis system.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-lg overflow-hidden border border-border">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className="p-6 bg-card group hover:bg-card/80 transition-colors"
              >
                <div className="w-9 h-9 rounded-md bg-muted flex items-center justify-center mb-4 group-hover:bg-muted/80 transition-colors">
                  <feature.icon className="w-4.5 h-4.5 text-muted-foreground" />
                </div>
                <h3 className="font-display font-semibold text-sm mb-1.5">{feature.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">{feature.desc}</p>
                <div className="flex items-center gap-1.5">
                  <Terminal className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[10px] font-mono text-muted-foreground">{feature.meta}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section className="py-16 bg-card/30 border-y border-border">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-px bg-amber" />
                <span className="text-[10px] font-mono font-bold tracking-widest text-amber">INFRASTRUCTURE</span>
              </div>
              <h2 className="font-display font-bold text-2xl md:text-3xl mb-4">
                Backend architecture<br />
                <span className="text-amber">built to scale</span>
              </h2>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                Microservices architecture with containerized deployment. OAuth2/JWT authentication,
                encrypted storage, and real-time dashboards powered by WebSockets.
              </p>
              <div className="space-y-3">
                {[
                  { label: "OAuth2 / JWT Authentication", detail: "Multi-factor auth with role-based access control" },
                  { label: "Microservices Architecture", detail: "Docker/Kubernetes with auto-scaling" },
                  { label: "Event-Driven Notifications", detail: "Push, email, SMS via Kafka/RabbitMQ" },
                  { label: "AI/ML Analytics Engine", detail: "Predictive savings & investment insights" },
                ].map((item) => (
                  <div key={item.label} className="flex gap-3">
                    <div className="w-1 rounded-full bg-amber shrink-0 mt-1" />
                    <div>
                      <p className="font-mono text-xs font-medium">{item.label}</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Terminal Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-7"
            >
              <div className="rounded-lg border border-border bg-card overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-muted/30">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber" />
                  <div className="w-2.5 h-2.5 rounded-full bg-muted" />
                  <div className="w-2.5 h-2.5 rounded-full bg-muted" />
                  <span className="ml-2 text-[10px] font-mono text-muted-foreground">ledger-core.service</span>
                </div>
                <div className="p-5">
                  <div className="font-mono text-xs">
                    <div className="flex items-center gap-2 mb-3 p-2 rounded bg-background border border-border">
                      <span className="text-amber">$</span>
                      <span>kubectl get pods -n ledger</span>
                    </div>
                    <div className="space-y-2 pl-2">
                      {[
                        ["auth-service-7b8f4", "Running", "1/1"],
                        ["txn-service-3c2a1", "Running", "1/1"],
                        ["analytics-engine-9d4e", "Running", "1/1"],
                        ["notif-service-5f6b", "Running", "1/1"],
                        ["ui-renderer-8a1c", "Running", "1/1"],
                      ].map(([name, status, ready]) => (
                        <div key={name} className="flex items-center justify-between text-[11px]">
                          <span className="text-foreground">{name}</span>
                          <span className="text-muted-foreground">{ready}</span>
                          <span className="text-emerald-400 font-medium">{status}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center gap-2 p-2 rounded bg-background border border-border">
                      <span className="text-amber">$</span>
                      <span className="typing-cursor">_</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-3 justify-center">
              <div className="w-6 h-px bg-amber" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-amber">GET STARTED</span>
              <div className="w-6 h-px bg-amber" />
            </div>
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-3">
              Ready to <span className="text-amber">deploy</span> your financial edge?
            </h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-8">
              Connect your accounts. Run analysis. Let the data work for you.
            </p>
            <Link href="/dashboard">
              <span className="inline-flex items-center gap-2 px-8 py-4 bg-amber text-primary-foreground rounded-md font-semibold text-sm hover:opacity-90 transition-opacity active:scale-[0.97] duration-160">
                Launch Terminal
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
