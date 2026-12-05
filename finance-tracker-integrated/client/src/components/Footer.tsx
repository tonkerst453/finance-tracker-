import { Link } from "wouter";
import { Shield, Zap, BarChart3, Terminal } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background/80 backdrop-blur-sm">
      <div className="container py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-3">
              <BrandLogo size="small" />
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Institutional-grade financial analysis platform. Track. Analyze. Outperform.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-mono text-[10px] font-bold tracking-widest text-amber mb-4">PLATFORM</h4>
            <ul className="space-y-2.5">
              <li><Link href="/dashboard"><span className="text-xs text-muted-foreground hover:text-foreground transition-colors font-mono">Dashboard</span></Link></li>
              <li><Link href="/analysis"><span className="text-xs text-muted-foreground hover:text-foreground transition-colors font-mono">Analysis</span></Link></li>
              <li><Link href="/stocks"><span className="text-xs text-muted-foreground hover:text-foreground transition-colors font-mono">Stock Scanner</span></Link></li>
              <li><Link href="/currency"><span className="text-xs text-muted-foreground hover:text-foreground transition-colors font-mono">Currency Converter</span></Link></li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="font-mono text-[10px] font-bold tracking-widest text-amber mb-4">MODULES</h4>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                <Shield className="w-3 h-3" /> Bank Linking API
              </li>
              <li className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                <Zap className="w-3 h-3" /> AI Insights
              </li>
              <li className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                <BarChart3 className="w-3 h-3" /> Interactive Charts
              </li>
              <li className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                <Terminal className="w-3 h-3" /> Real-time Dashboards
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-mono text-[10px] font-bold tracking-widest text-amber mb-4">SYSTEM</h4>
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground font-mono">
                Built with precision. Designed for performance.
              </p>
              <div className="flex gap-2">
                <span className="px-2.5 py-1 border border-border rounded text-[10px] text-muted-foreground font-mono">v1.0.0</span>
                <span className="px-2.5 py-1 border border-border rounded text-[10px] text-muted-foreground font-mono">2024</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-border flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-[11px] text-muted-foreground font-mono">
            &copy; 2024 LedgerPro. All financial data is simulated for demonstration purposes.
          </p>
          <div className="flex gap-5">
            <span className="text-[11px] text-muted-foreground hover:text-foreground cursor-pointer transition-colors font-mono">Privacy</span>
            <span className="text-[11px] text-muted-foreground hover:text-foreground cursor-pointer transition-colors font-mono">Terms</span>
            <span className="text-[11px] text-muted-foreground hover:text-foreground cursor-pointer transition-colors font-mono">Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
