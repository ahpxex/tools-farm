"use client";

import { useAtom } from "jotai";
import { selectedCategoryAtom } from "@/lib/atoms";
import { CATEGORIES, type Category } from "@/lib/types";

export function CategoryFilter() {
  const [selected, setSelected] = useAtom(selectedCategoryAtom);

  return (
    <nav aria-label="Filter by category" className="flex flex-wrap gap-x-5 gap-y-2">
      <button
        onClick={() => setSelected(null)}
        className={`text-sm transition-colors duration-150 ${
          selected === null
            ? "text-foreground underline underline-offset-4"
            : "text-foreground/40 hover:text-foreground/60"
        }`}
      >
        All
      </button>
      {CATEGORIES.map((category: Category) => (
        <button
          key={category}
          onClick={() => setSelected(category)}
          className={`text-sm transition-colors duration-150 ${
            selected === category
              ? "text-foreground underline underline-offset-4"
              : "text-foreground/40 hover:text-foreground/60"
          }`}
        >
          {category}
        </button>
      ))}
    </nav>
  );
}
