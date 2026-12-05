import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedString from "@/components/AnimatedString";
import { AIChatBox, type Message } from "@/components/AIChatBox";
import { useVisualsOverrides } from "@/contexts/VisualsContext";
import { motion } from "framer-motion";
import { Sparkles, Brain, Lightbulb, TrendingUp, Shield, DollarSign, MessageSquareText } from "lucide-react";

const insightCards = [
  {
    icon: TrendingUp,
    label: "Market Outlook",
    value: "Bullish",
    detail: "S&P 500 showing strong momentum",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Shield,
    label: "Risk Score",
    value: "Moderate",
    detail: "Portfolio diversification is healthy",
    color: "text-amber",
    bg: "bg-amber/10",
  },
  {
    icon: DollarSign,
    label: "Savings Opportunity",
    value: "$2,400/yr",
    detail: "Optimize subscriptions & utilities",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: Lightbulb,
    label: "AI Insights",
    value: "12 Active",
    detail: "Based on your financial patterns",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
];

const suggestedQuestions = [
  "Analyze my spending patterns and suggest optimizations",
  "What investment strategy fits my risk profile?",
  "How can I improve my credit score?",
  "Compare high-yield savings accounts vs CDs",
  "Explain dollar-cost averaging with examples",
  "What tax strategies should I consider?",
];

export default function AIInsights() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "system",
      content: "You are an expert financial advisor AI. You provide clear, actionable financial insights, investment advice, and budgeting tips. You analyze data thoughtfully and explain complex concepts in simple terms. Always provide disclaimers when appropriate.",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  useVisualsOverrides("ai-insights", {
    warpIntensity: 0.8,
    brightness: 0.18,
    color1: "#8b5cf6",
    color2: "#f0a500",
  });

  const handleSendMessage = async (content: string) => {
    const newMessages = [...messages, { role: "user" as const, content }];
    setMessages(newMessages);
    setIsLoading(true);

    setTimeout(() => {
      const aiResponses = {
        "Analyze my spending patterns and suggest optimizations":
          "## Spending Analysis\n\nBased on typical financial patterns, here are key insights:\n\n### Current Allocation\n- **Housing**: 35% (within recommended 30-35% range)\n- **Food**: 12% (within 10-15% range)\n- **Transport**: 8%\n- **Entertainment**: 6%\n\n### Optimization Suggestions\n1. **Subscription Audit** - Review recurring subscriptions\n2. **Meal Planning** - Reduce dining out by 20%\n3. **Energy Efficiency** - Switch to LED lighting",
        "What investment strategy fits my risk profile?":
          "## Investment Strategy\n\n### Risk Profiles\n| Profile | Allocation | Time Horizon |\n|---------|-----------|--------------|\n| Conservative | 70% Bonds / 30% Stocks | 0-5 years |\n| Moderate | 50% Bonds / 50% Stocks | 5-10 years |\n| Aggressive | 20% Bonds / 80% Stocks | 10+ years |\n\n### Recommendation\nConsider: 60% Index Funds, 20% International, 10% Bonds, 10% Sector-specific.",
        "How can I improve my credit score?":
          "## Credit Score Improvement\n\n### Key Factors\n1. **Payment History** (35%) - Pay on time\n2. **Credit Utilization** (30%) - Keep below 30%\n3. **Credit History Length** (15%) - Keep old accounts open\n4. **New Credit** (10%) - Limit hard inquiries\n5. **Credit Mix** (10%) - Diverse credit types\n\n### Steps\n- Set up autopay for minimum payments\n- Request credit limit increases\n- Check your credit report annually",
      };

      const response = aiResponses[content as keyof typeof aiResponses] || "## AI Financial Insight\n\nThank you for your question! Here's a personalized analysis:\n\n### Key Takeaways\n- Consider diversifying across asset classes\n- Review your portfolio quarterly\n- Maintain an emergency fund of 3-6 months of expenses\n\n### Quick Tip\n> The stock market is a device for transferring money from the impatient to the patient.\n\nWould you like me to dive deeper into any specific area?";

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: response },
      ]);
      setIsLoading(false);
    }, 1500 + Math.random() * 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-6 h-px bg-amber" />
              <Sparkles className="w-4 h-4 text-amber" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-amber">AI ADVISOR</span>
            </div>
            <h1 className="font-display font-bold text-3xl">
              <AnimatedString text="AI Insights & Advisor" duration={0.8} />
            </h1>
            <p className="text-muted-foreground mt-1 font-mono text-xs">
              Intelligent financial guidance powered by AI &middot; <span className="text-purple-400">GPT-4 ACTIVE</span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {insightCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className="p-5 rounded-lg border border-border bg-card"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-muted-foreground font-mono">{card.label.toUpperCase()}</span>
                  <div className={"w-8 h-8 rounded-md flex items-center justify-center " + card.bg}>
                    <card.icon className={"w-4 h-4 " + card.color} />
                  </div>
                </div>
                <p className="font-mono text-xl font-bold">{card.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{card.detail}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-px bg-amber" />
              <MessageSquareText className="w-4 h-4 text-amber" />
              <h2 className="font-display font-bold text-lg">Ask Your Financial AI</h2>
              <span className="text-[11px] font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded">POWERED BY GPT</span>
            </div>

            <div className="max-w-4xl">
              <AIChatBox
                messages={messages}
                onSendMessage={handleSendMessage}
                isLoading={isLoading}
                placeholder="Ask me anything about your finances..."
                height="600px"
                emptyStateMessage="Start a conversation with your AI financial advisor"
                suggestedPrompts={suggestedQuestions}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-8 p-4 rounded-lg bg-muted/50 border border-border"
          >
            <div className="flex items-start gap-3">
              <Brain className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-muted-foreground">AI Disclaimer</p>
                <p className="text-[11px] text-muted-foreground/70 mt-1 leading-relaxed">
                  The information provided by this AI assistant is for general informational and educational purposes only.
                  It does not constitute financial advice, investment advice, or a recommendation of any kind.
                  Always consult with a qualified financial professional before making any financial decisions.
                  Past performance is not indicative of future results.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
