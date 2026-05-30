import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
}

const SearchBar = ({ value, onChange, onSubmit }: SearchBarProps) => {
  return (
    <form
      className="relative w-full max-w-2xl"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
    >
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search for a product (e.g., plastic bottle)"
        className="pl-12 pr-4 h-12 text-base rounded-full border-2 border-border focus:border-primary bg-card shadow-sm"
      />
    </form>
  );
};

export default SearchBar;
