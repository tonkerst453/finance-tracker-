import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedString from "@/components/AnimatedString";
import { useVisualsOverrides } from "@/contexts/VisualsContext";
import { motion } from "framer-motion";
import { ArrowLeftRight, TrendingUp, TrendingDown, Globe, RefreshCw } from "lucide-react";
import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { currencyRates } from "@/lib/mockData";
import { toast } from "sonner";

const currencies = ["USD", "EUR", "GBP", "JPY", "CHF", "CAD", "AUD", "CNY", "INR"];

const historicalData = [
  { date: "Jan", USD_EUR: 0.92, USD_GBP: 0.79, USD_JPY: 148.2 },
  { date: "Feb", USD_EUR: 0.91, USD_GBP: 0.78, USD_JPY: 149.1 },
  { date: "Mar", USD_EUR: 0.93, USD_GBP: 0.80, USD_JPY: 150.3 },
  { date: "Apr", USD_EUR: 0.92, USD_GBP: 0.79, USD_JPY: 149.8 },
  { date: "May", USD_EUR: 0.91, USD_GBP: 0.78, USD_JPY: 148.5 },
  { date: "Jun", USD_EUR: 0.92, USD_GBP: 0.79, USD_JPY: 149.2 },
  { date: "Jul", USD_EUR: 0.92, USD_GBP: 0.79, USD_JPY: 149.5 },
];

export default function Currency() {
  useVisualsOverrides('currency', {
    warpIntensity: 0.9,
    brightness: 0.24,
    color1: '#3b82f6',
    color2: '#8b5cf6',
  });

  const [amount, setAmount] = useState("1000");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [selectedPair, setSelectedPair] = useState<"USD_EUR" | "USD_GBP" | "USD_JPY">("USD_EUR");

  const handleConvert = () => {
    const rate = currencyRates.find(r => r.from === fromCurrency && r.to === toCurrency);
    const result = rate ? (parseFloat(amount) * rate.rate).toFixed(2) : "0.00";
    toast.success(`${amount} ${fromCurrency} = ${result} ${toCurrency}`);
  };

  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-6 h-px bg-amber" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-amber">FOREX MODULE</span>
            </div>
            <h1 className="font-display font-bold text-3xl">
              <AnimatedString text="Currency Converter" duration={0.8} />
            </h1>
            <p className="text-muted-foreground mt-1 font-mono text-xs">Live exchange rates · Updated every 60s · <span className="text-emerald-400">CONNECTED</span></p>
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            {/* Converter */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-2 p-6 rounded-lg border border-border bg-card"
            >
              <h3 className="font-mono text-xs font-bold tracking-widest text-muted-foreground mb-6 flex items-center gap-2">
                <ArrowLeftRight className="w-3.5 h-3.5 text-muted-foreground" />
                CONVERT CURRENCY
              </h3>

              <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 items-end mb-6">
                <div>
                  <label className="text-xs font-mono text-muted-foreground mb-1.5 block">FROM</label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-background border border-border rounded-md px-4 py-3 font-mono text-lg focus:outline-none focus:border-amber/50 transition-colors"
                  />
                  <select
                    value={fromCurrency}
                    onChange={(e) => setFromCurrency(e.target.value)}
                    className="mt-2 w-full bg-background border border-border rounded-md px-3 py-2 text-sm font-mono focus:outline-none focus:border-amber/50"
                  >
                    {currencies.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() => {
                    const temp = fromCurrency;
                    setFromCurrency(toCurrency);
                    setToCurrency(temp);
                  }}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-amber/50 hover:bg-amber/10 transition-colors active:scale-90 duration-160"
                >
                  <ArrowLeftRight className="w-4 h-4 text-amber" />
                </button>

                <div>
                  <label className="text-xs font-mono text-muted-foreground mb-1.5 block">TO</label>
                  <div className="w-full bg-background border border-border rounded-md px-4 py-3 font-mono text-lg text-amber">
                    {amount ? (parseFloat(amount) * (currencyRates.find(r => r.from === fromCurrency && r.to === toCurrency)?.rate || 1)).toFixed(2) : "0.00"}
                  </div>
                  <select
                    value={toCurrency}
                    onChange={(e) => setToCurrency(e.target.value)}
                    className="mt-2 w-full bg-background border border-border rounded-md px-3 py-2 text-sm font-mono focus:outline-none focus:border-amber/50"
                  >
                    {currencies.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={handleConvert}
                className="w-full py-3 bg-amber text-primary-foreground rounded-md font-semibold text-sm hover:opacity-90 transition-opacity active:scale-[0.97] duration-160"
              >
                Convert Now
              </button>
            </motion.div>

            {/* Quick Rates */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="p-5 rounded-lg border border-border bg-card"
            >
              <h3 className="font-mono text-xs font-bold tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-muted-foreground" />
                LIVE RATES (USD)
              </h3>
              <div className="space-y-3">
                {currencyRates.map((rate) => (
                  <div key={rate.to} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-medium">{rate.to}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm">{rate.rate}</p>
                      <p className={`text-[11px] font-mono flex items-center gap-0.5 ${
                        rate.change >= 0 ? "text-emerald-400" : "text-red-400"
                      }`}>
                        {rate.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {rate.change >= 0 ? "+" : ""}{rate.change.toFixed(4)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => toast("Rates refreshed")}
                className="mt-4 w-full py-2 border border-border rounded-md text-xs font-mono text-muted-foreground hover:text-foreground hover:border-amber/50 flex items-center justify-center gap-2 transition-colors"
              >
                <RefreshCw className="w-3 h-3" /> Refresh Rates
              </button>
            </motion.div>
          </div>

          {/* Historical Chart */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mt-5 p-5 rounded-lg border border-border bg-card"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
              <h3 className="font-mono text-xs font-bold tracking-widest text-muted-foreground">HISTORICAL EXCHANGE RATES</h3>
              <div className="flex gap-2 mt-3 md:mt-0">
                {(["USD_EUR", "USD_GBP", "USD_JPY"] as const).map((pair) => (
                  <button
                    key={pair}
                    onClick={() => setSelectedPair(pair)}
                    className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
                      selectedPair === pair
                        ? "bg-amber/10 text-amber border border-amber/30"
                        : "text-muted-foreground hover:text-foreground border border-border"
                    }`}
                  >
                    {pair.replace("_", "/")}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historicalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#8a8a8e" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#8a8a8e" }} axisLine={false} tickLine={false} domain={["auto", "auto"]} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#141416", border: "1px solid #2a2a2e", borderRadius: "8px", fontSize: "12px" }}
                    labelStyle={{ color: "#8a8a8e" }}
                  />
                  <Line
                    type="monotone"
                    dataKey={selectedPair}
                    stroke="#f0a500"
                    strokeWidth={2}
                    dot={{ fill: "#f0a500", r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
