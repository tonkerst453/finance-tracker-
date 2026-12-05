import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { VisualsProvider } from "./contexts/VisualsContext";
import Dither from "./components/Dither";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Currency from "./pages/Currency";
import StockScanner from "./pages/StockScanner";
import Analysis from "./pages/Analysis";
import AIInsights from "./pages/AIInsights";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/currency"} component={Currency} />
      <Route path={"/stocks"} component={StockScanner} />
      <Route path={"/analysis"} component={Analysis} />
      <Route path={"/ai-insights"} component={AIInsights} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <VisualsProvider>
          <TooltipProvider>
            <Toaster />
            <div
              className="fixed inset-0 pointer-events-none"
              style={{ zIndex: 0 }}
              aria-hidden="true"
            >
              <Dither
                waveColor="#d99a2b"
                backgroundColor="#080b12"
                colorNum={4}
                pixelSize={3}
                waveSpeed={0.025}
                waveFrequency={2.6}
                waveAmplitude={0.28}
                mouseEffect="reveal"
                mouseRadius={0.42}
                mouseStrength={0.45}
              />
            </div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <Router />
            </div>
          </TooltipProvider>
        </VisualsProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
