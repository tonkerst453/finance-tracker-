import { Link, useLocation } from "wouter";
import { TrendingUp, LayoutDashboard, ArrowLeftRight, BarChart3, Sparkles, Bot, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/currency", label: "Currency", icon: ArrowLeftRight },
  { href: "/stocks", label: "Stocks", icon: TrendingUp },
  { href: "/analysis", label: "Analysis", icon: BarChart3 },
  { href: "/ai-insights", label: "AI Insights", icon: Bot },
];

export default function Navbar() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <nav className="container flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-2">
            <img
              src="/manus-storage/logo_08d3117e.png"
              alt="Ledger"
              className="w-8 h-8"
            />
            <span className="font-display font-bold text-lg tracking-tight">
              Ledger{" "}
              <span className="text-amber">Pro</span>

            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-200 ${
                  location === link.href
                    ? "bg-accent/10 text-amber"
                    : "text-muted-foreground hover:text-foreground hover:bg-card"
                }`}
              >
                {link.icon && <link.icon className="w-4 h-4" />}
                {link.label}
              </span>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/dashboard">
            <span className="px-4 py-2 bg-amber text-primary-foreground rounded-md text-sm font-semibold hover:opacity-90 transition-opacity duration-200 active:scale-[0.97]">
              Launch App
            </span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-muted-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="md:hidden border-t border-border bg-background"
          >
            <div className="container py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium ${
                      location === link.href
                        ? "bg-accent/10 text-amber"
                        : "text-muted-foreground"
                    }`}
                  >
                    {link.icon && <link.icon className="w-4 h-4" />}
                    {link.label}
                  </span>
                </Link>
              ))}
              <Link href="/dashboard">
                <span
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 block text-center px-4 py-2 bg-amber text-primary-foreground rounded-md text-sm font-semibold"
                >
                  Launch App
                </span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
