import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Leaf, Star, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import ReactMarkdown from "react-markdown";
import EcoScoreBadge from "./EcoScoreBadge";

type Recommendation = {
  product: string;
  eco_score: number;
  price: number;
  description?: string;
  buy_link?: string;
  image?: string;
};

type Message = {
  role: "user" | "assistant";
  content: string;
  recommendations?: Recommendation[];
};

const generateBuyLinks = (productName: string) => ({
  amazon: `https://www.amazon.in/s?k=${encodeURIComponent(productName + " eco friendly")}`,
  flipkart: `https://www.flipkart.com/search?q=${encodeURIComponent(productName + " eco friendly")}`,
});

const RecommendationCard = ({ rec }: { rec: Recommendation }) => {
  const buyLinks = generateBuyLinks(rec.product);
  return (
    <div className="rounded-xl border border-border bg-card p-3 space-y-2">
      {/* Product Image */}
      <div className="relative h-24 rounded-lg overflow-hidden bg-secondary flex items-center justify-center">
        {rec.image ? (
          <img src={rec.image} alt={rec.product} className="w-full h-full object-cover" />
        ) : (
          <div className="text-3xl opacity-60">🌿</div>
        )}
      </div>
      <div className="flex items-center justify-between gap-2">
        <h4 className="font-semibold text-card-foreground text-sm leading-tight">{rec.product}</h4>
        <EcoScoreBadge score={rec.eco_score} size="sm" />
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="font-bold text-foreground text-base">₹{rec.price}</span>
      </div>
      {rec.description && (
        <p className="text-xs text-muted-foreground line-clamp-2">{rec.description}</p>
      )}
      <div className="flex gap-2 pt-1">
        <Button size="sm" variant="outline" className="text-xs flex-1" asChild>
          <a href={rec.buy_link || buyLinks.amazon} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-3 h-3 mr-1" /> Amazon
          </a>
        </Button>
        <Button size="sm" variant="outline" className="text-xs flex-1" asChild>
          <a href={buyLinks.flipkart} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-3 h-3 mr-1" /> Flipkart
          </a>
        </Button>
      </div>
    </div>
  );
};

const AiChatAssistant = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "🌿 Hi! I'm your **EcoSortAI Assistant**. Ask me anything about eco-friendly products, sustainability tips, or green alternatives!\n\nTry: *\"recommend eco-friendly water bottle\"* or *\"what is eco score?\"*",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: "user", content: input.trim() };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("eco-ai", {
        body: {
          messages: updated.map((m) => ({ role: m.role, content: m.content })),
          mode: "chat",
        },
      });

      if (error) throw error;

      if (data.type === "recommendations" && data.recommendations?.length) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.response || "Here are eco-friendly recommendations:",
            recommendations: data.recommendations,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.response },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, I encountered an error. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full eco-gradient shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
          aria-label="Open AI Chat"
        >
          <MessageCircle className="w-6 h-6 text-primary-foreground" />
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-3rem)] flex flex-col rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="eco-gradient px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-primary-foreground" />
              <span className="font-semibold text-primary-foreground text-sm">EcoSortAI Assistant</span>
              <Leaf className="w-3 h-3 text-primary-foreground/70" />
            </div>
            <button onClick={() => setOpen(false)} className="text-primary-foreground/80 hover:text-primary-foreground">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "assistant" && (
                  <div className="w-7 h-7 rounded-full eco-gradient flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
                <div className="max-w-[85%] space-y-2">
                  <div
                    className={`rounded-xl px-3 py-2 text-sm ${
                      m.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {m.role === "assistant" ? (
                      <div className="prose prose-sm dark:prose-invert max-w-none [&>p]:m-0 [&>ul]:m-0 [&>ol]:m-0">
                        <ReactMarkdown>{m.content}</ReactMarkdown>
                      </div>
                    ) : (
                      m.content
                    )}
                  </div>

                  {/* Product recommendation cards */}
                  {m.recommendations && m.recommendations.length > 0 && (
                    <div className="space-y-2">
                      {m.recommendations.map((rec, j) => (
                        <RecommendationCard key={j} rec={rec} />
                      ))}
                    </div>
                  )}
                </div>
                {m.role === "user" && (
                  <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex gap-2">
                <div className="w-7 h-7 rounded-full eco-gradient flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-primary-foreground" />
                </div>
                <div className="bg-secondary rounded-xl px-3 py-2">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:0ms]" />
                    <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:150ms]" />
                    <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="p-3 border-t border-border flex gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about eco products..."
              className="flex-1 text-sm"
              disabled={loading}
            />
            <Button size="icon" type="submit" disabled={loading || !input.trim()} className="eco-gradient shrink-0">
              <Send className="w-4 h-4 text-primary-foreground" />
            </Button>
          </form>
        </div>
      )}
    </>
  );
};

export default AiChatAssistant;
