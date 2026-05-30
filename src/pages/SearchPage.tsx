import { useState, useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import FilterSidebar, { type Filters } from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import ComparisonPanel from "@/components/ComparisonPanel";
import AiSearchResults from "@/components/AiSearchResults";
import ScrollReveal from "@/components/ScrollReveal";
import { products } from "@/data/mockProducts";
import { Leaf, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const defaultFilters: Filters = {
  category: "all",
  priceRange: [0, 50],
  ecoScoreMin: 0,
  material: "all",
  recyclableOnly: false,
  sortBySustainability: false,
};

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [showFilters, setShowFilters] = useState(false);
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.material.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = filters.category === "all" || p.category === filters.category;
      const matchesPrice = p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1];
      const matchesEco = p.ecoScore >= filters.ecoScoreMin;
      const matchesMaterial = filters.material === "all" || p.material === filters.material;
      const matchesRecyclable = !filters.recyclableOnly || p.recyclable;
      return matchesQuery && matchesCategory && matchesPrice && matchesEco && matchesMaterial && matchesRecyclable;
    });

    if (filters.sortBySustainability) {
      result = [...result].sort((a, b) => b.ecoScore - a.ecoScore);
    }

    return result;
  }, [query, filters]);

  // Find comparison pairs (non-eco vs eco in same category)
  const comparisons = useMemo(() => {
    const pairs: { original: typeof products[0]; alternative: typeof products[0] }[] = [];
    const nonEco = filtered.filter((p) => !p.isEcoFriendly);
    nonEco.forEach((orig) => {
      const alt = products.find((p) => p.isEcoFriendly && p.category === orig.category);
      if (alt) pairs.push({ original: orig, alternative: alt });
    });
    return pairs.slice(0, 2);
  }, [filtered]);

  const handleSearch = () => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Search header */}
      <div className="bg-primary/5 py-10">
        <div className="container mx-auto px-4 space-y-4">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Find Eco-Friendly Products</h1>
            <p className="text-muted-foreground">Search and discover sustainable alternatives</p>
          </div>
          <div className="flex justify-center">
            <SearchBar value={query} onChange={setQuery} onSubmit={handleSearch} />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Mobile filter toggle */}
        <div className="lg:hidden mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </Button>
        </div>

        <div className="grid lg:grid-cols-[280px,1fr] gap-6">
          {/* Sidebar */}
          <div className={`${showFilters ? "block" : "hidden"} lg:block`}>
            <FilterSidebar filters={filters} onChange={setFilters} />
          </div>

          {/* Results */}
          <div className="space-y-6">
            {/* AI Insights */}
            {query && <AiSearchResults query={query} />}

            {/* Comparison panels */}
            {comparisons.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold flex items-center gap-2 font-sans">
                  <Leaf className="w-5 h-5 text-primary" />
                  Eco Comparisons
                </h2>
                {comparisons.map((c, i) => (
                  <ComparisonPanel key={i} original={c.original} alternative={c.alternative} />
                ))}
              </div>
            )}

            {/* Results count */}
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
                {query && <> for "<span className="text-foreground font-medium">{query}</span>"</>}
              </p>
              {filters.sortBySustainability && (
                <span className="eco-badge eco-score-excellent text-xs">
                  <Leaf className="w-3 h-3" /> Sorted by Sustainability
                </span>
              )}
            </div>

            {/* Product grid */}
            {filtered.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((p, i) => (
                  <ScrollReveal key={p.id} delay={i * 0.05} distance={20}>
                    <ProductCard product={p} />
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 space-y-3">
                <div className="text-5xl">🌿</div>
                <p className="text-lg font-medium text-foreground">No products found</p>
                <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SearchPage;
