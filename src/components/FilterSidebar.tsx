import { Leaf, SlidersHorizontal } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { categories, materials } from "@/data/mockProducts";
import { Switch } from "@/components/ui/switch";

export interface Filters {
  category: string;
  priceRange: [number, number];
  ecoScoreMin: number;
  material: string;
  recyclableOnly: boolean;
  sortBySustainability: boolean;
}

interface FilterSidebarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

const FilterSidebar = ({ filters, onChange }: FilterSidebarProps) => {
  const update = (partial: Partial<Filters>) => onChange({ ...filters, ...partial });

  return (
    <aside className="eco-card p-5 space-y-6">
      <div className="flex items-center gap-2 text-foreground font-semibold font-sans">
        <SlidersHorizontal className="w-4 h-4" />
        Filters
      </div>

      {/* Sort by sustainability toggle */}
      <div className="flex items-center justify-between">
        <Label className="flex items-center gap-2 text-sm cursor-pointer">
          <Leaf className="w-4 h-4 text-primary" />
          Sort by Sustainability
        </Label>
        <Switch
          checked={filters.sortBySustainability}
          onCheckedChange={(v) => update({ sortBySustainability: v })}
        />
      </div>

      {/* Category */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Category</Label>
        <Select value={filters.category} onValueChange={(v) => update({ category: v })}>
          <SelectTrigger>
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">
          Price Range: ${filters.priceRange[0]} – ${filters.priceRange[1]}
        </Label>
        <Slider
          value={filters.priceRange}
          min={0}
          max={50}
          step={1}
          onValueChange={(v) => update({ priceRange: v as [number, number] })}
          className="mt-2"
        />
      </div>

      {/* Eco Score Min */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">
          Min Eco Score: {filters.ecoScoreMin}
        </Label>
        <Slider
          value={[filters.ecoScoreMin]}
          min={0}
          max={10}
          step={0.5}
          onValueChange={(v) => update({ ecoScoreMin: v[0] })}
          className="mt-2"
        />
      </div>

      {/* Material */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Material</Label>
        <Select value={filters.material} onValueChange={(v) => update({ material: v })}>
          <SelectTrigger>
            <SelectValue placeholder="All Materials" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Materials</SelectItem>
            {materials.map((m) => (
              <SelectItem key={m} value={m}>{m}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Recyclable Only */}
      <div className="flex items-center gap-2">
        <Checkbox
          id="recyclable"
          checked={filters.recyclableOnly}
          onCheckedChange={(v) => update({ recyclableOnly: v === true })}
        />
        <Label htmlFor="recyclable" className="text-sm cursor-pointer">
          Recyclable Only
        </Label>
      </div>
    </aside>
  );
};

export default FilterSidebar;
