import { ExternalLink, Recycle, Leaf, Zap, Star, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import EcoScoreBadge from "./EcoScoreBadge";
import type { Product } from "@/data/mockProducts";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="eco-card p-5 flex flex-col gap-4 group">
      {/* Image placeholder */}
      <div className="relative h-44 rounded-lg overflow-hidden bg-secondary flex items-center justify-center">
        <div className="text-5xl">
          {product.category === "Water Bottles" && "🍶"}
          {product.category === "Toothbrush" && "🪥"}
          {product.category === "Cleaning Products" && "🧹"}
          {product.category === "Clothing" && "👕"}
          {product.category === "Electronics" && "💡"}
        </div>
        {product.isEcoFriendly && (
          <div className="absolute top-2 right-2 eco-badge eco-score-excellent">
            <Leaf className="w-3 h-3" />
            Eco Pick
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col gap-2">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-semibold text-card-foreground leading-tight font-sans text-sm">
            {product.name}
          </h3>
          <EcoScoreBadge score={product.ecoScore} size="sm" />
        </div>

        <p className="text-xs text-muted-foreground line-clamp-2">{product.description}</p>

        {/* Badges */}
        <div className="flex flex-wrap gap-1.5 mt-1">
          {product.recyclable && (
            <span className="eco-badge bg-secondary text-secondary-foreground">
              <Recycle className="w-3 h-3" /> Recyclable
            </span>
          )}
          {product.organic && (
            <span className="eco-badge bg-secondary text-secondary-foreground">
              <Leaf className="w-3 h-3" /> Organic
            </span>
          )}
          {product.energyEfficient && (
            <span className="eco-badge bg-secondary text-secondary-foreground">
              <Zap className="w-3 h-3" /> Efficient
            </span>
          )}
        </div>

        {/* Carbon + Rating */}
        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <TrendingDown className="w-3 h-3" />
            {product.carbonFootprint} kg CO₂
          </span>
          <span className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-current text-amber-500" />
            {product.rating}
          </span>
        </div>

        {/* Price */}
        <div className="text-lg font-bold text-foreground mt-1">
          ${product.price.toFixed(2)}
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <Button variant="outline" size="sm" className="flex-1 text-xs" asChild>
          <a href={product.amazonUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-3 h-3 mr-1" /> Amazon
          </a>
        </Button>
        <Button variant="outline" size="sm" className="flex-1 text-xs" asChild>
          <a href={product.flipkartUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-3 h-3 mr-1" /> Flipkart
          </a>
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
