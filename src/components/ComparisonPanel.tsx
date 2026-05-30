import { ArrowRight, TrendingDown, Leaf } from "lucide-react";
import EcoScoreBadge from "./EcoScoreBadge";
import type { Product } from "@/data/mockProducts";

interface ComparisonPanelProps {
  original: Product;
  alternative: Product;
}

const ComparisonPanel = ({ original, alternative }: ComparisonPanelProps) => {
  const carbonReduction = Math.round(
    ((original.carbonFootprint - alternative.carbonFootprint) / original.carbonFootprint) * 100
  );

  return (
    <div className="eco-card p-6">
      <h3 className="text-lg font-semibold font-sans flex items-center gap-2 mb-4">
        <Leaf className="w-5 h-5 text-primary" />
        Product Comparison
      </h3>

      <div className="grid grid-cols-[1fr,auto,1fr] gap-4 items-center">
        {/* Original */}
        <div className="text-center space-y-2 p-4 rounded-lg bg-destructive/5 border border-destructive/20">
          <div className="text-3xl">
            {original.category === "Water Bottles" && "🍶"}
            {original.category === "Toothbrush" && "🪥"}
            {original.category === "Cleaning Products" && "🧹"}
            {original.category === "Clothing" && "👕"}
            {original.category === "Electronics" && "💡"}
          </div>
          <p className="text-sm font-medium">{original.name}</p>
          <EcoScoreBadge score={original.ecoScore} size="sm" />
          <p className="text-xs text-muted-foreground">{original.carbonFootprint} kg CO₂</p>
        </div>

        {/* Arrow */}
        <div className="flex flex-col items-center gap-2">
          <ArrowRight className="w-6 h-6 text-primary" />
          <div className="eco-badge eco-score-excellent text-xs">
            <TrendingDown className="w-3 h-3" />
            {carbonReduction}% less CO₂
          </div>
        </div>

        {/* Alternative */}
        <div className="text-center space-y-2 p-4 rounded-lg bg-primary/5 border border-primary/20">
          <div className="text-3xl">
            {alternative.category === "Water Bottles" && "🍶"}
            {alternative.category === "Toothbrush" && "🪥"}
            {alternative.category === "Cleaning Products" && "🧹"}
            {alternative.category === "Clothing" && "👕"}
            {alternative.category === "Electronics" && "💡"}
          </div>
          <p className="text-sm font-medium">{alternative.name}</p>
          <EcoScoreBadge score={alternative.ecoScore} size="sm" />
          <p className="text-xs text-muted-foreground">{alternative.carbonFootprint} kg CO₂</p>
        </div>
      </div>
    </div>
  );
};

export default ComparisonPanel;
