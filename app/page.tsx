import { SearchBar } from "@/components/search-bar";
import { CategoryFilter } from "@/components/category-filter";
import { ToolGrid } from "@/components/tool-grid";

export default function Home() {
  return (
    <div className="min-h-screen px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-medium tracking-tight">tools.farm</h1>
        <p className="mt-2 text-foreground/40">
          Developer tools that get out of your way.
        </p>
        <div className="mt-8">
          <SearchBar />
        </div>
        <div className="mt-4">
          <CategoryFilter />
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl">
        <ToolGrid />
      </div>
    </div>
  );
}
