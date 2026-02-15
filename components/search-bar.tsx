"use client";

import { useAtom } from "jotai";
import { searchQueryAtom } from "@/lib/atoms";

export function SearchBar() {
  const [query, setQuery] = useAtom(searchQueryAtom);

  return (
    <input
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search tools..."
      aria-label="Search tools"
      className="w-full px-5 py-4 font-mono text-base bg-transparent border border-foreground/10 rounded-lg placeholder:text-foreground/25 focus:border-foreground/40 focus:outline-none transition-colors duration-150"
    />
  );
}
