import Link from "next/link";
import type { ToolMeta } from "@/lib/types";

export function ToolCard({ meta }: { meta: ToolMeta }) {
  return (
    <Link
      href={`/tools/${meta.slug}`}
      className="block p-5 rounded-lg bg-foreground/[0.03] hover:bg-foreground/[0.06] transition-colors duration-150"
    >
      <span className="text-xs uppercase tracking-widest text-foreground/40">
        {meta.category}
      </span>
      <h3 className="mt-2 text-base font-medium text-foreground">
        {meta.name}
      </h3>
      <p className="mt-1 text-sm text-foreground/50 line-clamp-2">
        {meta.description}
      </p>
    </Link>
  );
}
