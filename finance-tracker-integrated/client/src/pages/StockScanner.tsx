import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedString from "@/components/AnimatedString";
import { useVisualsOverrides } from "@/contexts/VisualsContext";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Search, Filter, Bell, BarChart3 } from "lucide-react";
import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { stockList, candlestickData, heatmapData } from "@/lib/mockData";
import { toast } from "sonner";

export default function StockScanner() {
  useVisualsOverrides('stocks', {
    warpIntensity: 1.3,
    brightness: 0.26,
    color1: '#ef4444',
    color2: '#f0a500',
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStock, setSelectedStock] = useState(stockList[4]); // NVDA

  const filtered = stockList.filter(s =>
    s.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
                <span className="text-[10px] font-mono font-bold tracking-widest text-amber">MARKET DATA FEED</span>
              </div>
              <h1 className="font-display font-bold text-3xl">
                <AnimatedString text="Stock Scanner" duration={0.8} />
              </h1>
              <p className="text-muted-foreground mt-1 font-mono text-xs">Live market data &middot; Alpha Vantage API &middot; <span className="text-emerald-400">STREAMING</span></p>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <button
                onClick={() => toast("Feature coming soon")}
                className="px-4 py-2 border border-border rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:border-amber/50 flex items-center gap-2 transition-colors"
              >
                <Bell className="w-4 h-4" /> Alerts
              </button>
              <button
                onClick={() => toast("Feature coming soon")}
                className="px-4 py-2 border border-border rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:border-amber/50 flex items-center gap-2 transition-colors"
              >
                <Filter className="w-4 h-4" /> Filters
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search stocks by symbol or name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-card border border-border rounded-lg pl-11 pr-4 py-3 text-sm font-mono focus:outline-none focus:border-amber/50 transition-colors"
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            {/* Stock List */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-1 p-4 rounded-lg border border-border bg-card max-h-[500px] overflow-y-auto"
            >
              <h3 className="font-mono text-xs font-bold tracking-widest text-muted-foreground mb-3">MARKET TICKERS</h3>
              <div className="space-y-2">
                {filtered.map((stock) => (
                  <button
                    key={stock.symbol}
                    onClick={() => setSelectedStock(stock)}
                    className={"w-full flex items-center justify-between p-3 rounded-md transition-colors " + (
                      selectedStock.symbol === stock.symbol
                        ? "bg-amber/10 border border-amber/30"
                        : "hover:bg-muted border border-transparent"
                    )}
                  >
                    <div className="text-left">
                      <p className="font-mono text-sm font-bold">{stock.symbol}</p>
                      <p className="text-[11px] text-muted-foreground truncate max-w-[120px]">{stock.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm">{"$" + stock.price.toFixed(2)}</p>
                      <p className={"text-[11px] font-mono flex items-center justify-end gap-0.5 " + (
                        stock.change >= 0 ? "text-emerald-400" : "text-red-400"
                      )}>
                        {stock.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {stock.change >= 0 ? "+" : ""}{stock.pct.toFixed(2)}%
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Selected Stock Detail */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="lg:col-span-2 space-y-5"
            >
              {/* Stock Header */}
              <div className="p-5 rounded-lg border border-border bg-card">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="font-display font-bold text-xl">{selectedStock.symbol}</h2>
                      <span className="text-sm text-muted-foreground">{selectedStock.name}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => toast("Feature coming soon")}
                    className="px-3 py-1.5 border border-border rounded-md text-xs font-mono text-muted-foreground hover:text-amber hover:border-amber/50 transition-colors"
                  >
                    <BarChart3 className="w-3.5 h-3.5 inline mr-1" />
                    Candlestick View
                  </button>
                </div>
                <div className="flex items-end gap-4">
                  <span className="font-mono text-3xl font-bold">{"$" + selectedStock.price.toFixed(2)}</span>
                  <span className={"font-mono text-sm flex items-center gap-1 " + (
                    selectedStock.change >= 0 ? "text-emerald-400" : "text-red-400"
                  )}>
                    {selectedStock.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {selectedStock.change >= 0 ? "+" : ""}{selectedStock.change.toFixed(2)} ({selectedStock.change >= 0 ? "+" : ""}{selectedStock.pct.toFixed(2)}%)
                  </span>
                </div>
              </div>

              {/* Price History Chart */}
              <div className="p-5 rounded-lg border border-border bg-card">
                <h3 className="font-mono text-xs font-bold tracking-widest text-muted-foreground mb-4">7-DAY PRICE ACTION</h3>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={candlestickData.slice(0, 7)}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis
                        dataKey="date"
                        tick={{ fontSize: 10, fill: "#8a8a8e" }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(val) => val.slice(5)}
                      />
                      <YAxis tick={{ fontSize: 10, fill: "#8a8a8e" }} axisLine={false} tickLine={false} domain={["auto", "auto"]} />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#141416", border: "1px solid #2a2a2e", borderRadius: "8px", fontSize: "12px" }}
                        labelStyle={{ color: "#8a8a8e" }}
                      />
                      <Bar dataKey="high" fill="#f0a500" opacity={0.3} />
                      <Bar dataKey="close" fill="#f0a500" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Heatmap */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mt-5 p-5 rounded-lg border border-border bg-card"
          >
            <h3 className="font-mono text-xs font-bold tracking-widest text-muted-foreground mb-4">MARKET HEATMAP &mdash; SECTOR PERFORMANCE</h3>
            <div className="grid grid-cols-5 md:grid-cols-5 gap-2">
              {heatmapData.map(([symbol, change, pct]) => {
                const intensity = Math.abs(pct as number) / 3;
                const isPositive = (pct as number) >= 0;
                return (
                  <div
                    key={symbol as string}
                    className="p-3 rounded-md text-center"
                    style={{
                      backgroundColor: isPositive
                        ? "rgba(16, 185, 129, " + (0.1 + intensity * 0.4) + ")"
                        : "rgba(239, 68, 68, " + (0.1 + intensity * 0.4) + ")",
                    }}
                  >
                    <p className="font-mono text-xs font-bold">{symbol as string}</p>
                    <p className={"font-mono text-[11px] mt-1 " + (isPositive ? "text-emerald-400" : "text-red-400")}>
                      {(pct as number) >= 0 ? "+" : ""}{(pct as number).toFixed(2)}%
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
