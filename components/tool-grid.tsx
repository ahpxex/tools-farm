"use client";

import { useAtomValue } from "jotai";
import { searchQueryAtom, selectedCategoryAtom } from "@/lib/atoms";
import { tools } from "@/lib/tool-registry";
import { ToolCard } from "@/components/tool-card";

export function ToolGrid() {
  const query = useAtomValue(searchQueryAtom);
  const category = useAtomValue(selectedCategoryAtom);

  const filtered = tools.filter((t) => {
    if (category && t.meta.category !== category) return false;
    if (query) {
      const q = query.toLowerCase();
      return (
        t.meta.name.toLowerCase().includes(q) ||
        t.meta.description.toLowerCase().includes(q) ||
        t.meta.keywords.some((k) => k.toLowerCase().includes(q))
      );
    }
    return true;
  });

  if (filtered.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-foreground/40">
        No tools found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {filtered.map((t) => (
        <ToolCard key={t.meta.slug} meta={t.meta} />
      ))}
    </div>
  );
}
