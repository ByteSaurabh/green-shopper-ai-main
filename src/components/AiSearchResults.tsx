import { useState } from "react";
import { Sparkles, Loader2, ExternalLink, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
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

interface AiSearchResultsProps {
  query: string;
}

const generateBuyLinks = (productName: string) => ({
  amazon: `https://www.amazon.in/s?k=${encodeURIComponent(productName + " eco friendly")}`,
  flipkart: `https://www.flipkart.com/search?q=${encodeURIComponent(productName + " eco friendly")}`,
});

const ProductRecommendationCard = ({ rec }: { rec: Recommendation }) => {
  const buyLinks = generateBuyLinks(rec.product);
  return (
    <div className="eco-card p-4 space-y-3 hover:shadow-lg transition-shadow">
      {/* Product Image */}
      <div className="relative h-32 rounded-lg overflow-hidden bg-secondary flex items-center justify-center">
        {rec.image ? (
          <img src={rec.image} alt={rec.product} className="w-full h-full object-cover" />
        ) : (
          <div className="text-4xl opacity-60">🌿</div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2">
        <h4 className="font-semibold text-card-foreground text-sm leading-tight">{rec.product}</h4>
        <EcoScoreBadge score={rec.eco_score} size="sm" />
      </div>
      <div className="flex items-center justify-between">
        <span className="font-bold text-foreground text-lg">₹{rec.price}</span>
      </div>
      {rec.description && (
        <p className="text-xs text-muted-foreground line-clamp-2">{rec.description}</p>
      )}
      {/* Buy Links */}
      <div className="flex gap-2">
        <Button size="sm" variant="outline" className="text-xs flex-1" asChild>
          <a href={rec.buy_link || buyLinks.amazon} target="_blank" rel="noopener noreferrer">
            <ShoppingCart className="w-3 h-3 mr-1" /> Amazon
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

const AiSearchResults = ({ query }: AiSearchResultsProps) => {
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [asked, setAsked] = useState(false);

  const getAiInsight = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setAsked(true);
    setRecommendations([]);

    try {
      const { data, error } = await supabase.functions.invoke("eco-ai", {
        body: {
          messages: [
            {
              role: "user",
              content: `The user searched for "${query}". Provide a brief sustainability analysis: What should they look for in eco-friendly versions of this product? What materials are best? What's the environmental impact of conventional vs eco-friendly options? Give 2-3 specific tips.`,
            },
          ],
          mode: "chat",
        },
      });

      if (error) throw error;

      if (data.type === "recommendations" && data.recommendations?.length) {
        setRecommendations(data.recommendations);
        setAiInsight(data.response || "Here are eco-friendly recommendations:");
      } else {
        setAiInsight(data.response);
      }
    } catch {
      setAiInsight("Unable to generate AI insights right now. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  if (!query.trim()) return null;

  return (
    <div className="eco-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          AI Sustainability Insights
        </h3>
        {!asked && (
          <Button size="sm" variant="outline" onClick={getAiInsight} className="text-xs gap-1">
            <Sparkles className="w-3 h-3" />
            Get AI Insights
          </Button>
        )}
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="w-4 h-4 animate-spin" />
          Analyzing sustainability data...
        </div>
      )}

      {aiInsight && (
        <div className="prose prose-sm dark:prose-invert max-w-none text-sm">
          <ReactMarkdown>{aiInsight}</ReactMarkdown>
        </div>
      )}

      {recommendations.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
            🌿 Recommended Products
          </h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {recommendations.map((rec, i) => (
              <ProductRecommendationCard key={i} rec={rec} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AiSearchResults;
