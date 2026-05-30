import { Leaf } from "lucide-react";
import { getEcoScoreLevel, getEcoScoreLabel } from "@/data/mockProducts";

interface EcoScoreBadgeProps {
  score: number;
  size?: "sm" | "md" | "lg";
}

const EcoScoreBadge = ({ score, size = "md" }: EcoScoreBadgeProps) => {
  const level = getEcoScoreLevel(score);
  const label = getEcoScoreLabel(score);

  const sizeClasses = {
    sm: "w-10 h-10 text-xs",
    md: "w-14 h-14 text-sm",
    lg: "w-20 h-20 text-lg",
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-bold eco-score-${level} border-2`}
        style={{ borderColor: `hsl(var(--eco-${level}))` }}
      >
        {score.toFixed(1)}
      </div>
      <div className="flex items-center gap-1">
        <Leaf className="w-3 h-3 text-primary" />
        <span className={`text-xs font-medium eco-score-${level}`} style={{ color: `hsl(var(--eco-${level}))` }}>
          {label}
        </span>
      </div>
    </div>
  );
};

export default EcoScoreBadge;
