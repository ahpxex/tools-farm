import { BackButton } from "@/components/back-button";
import type { ToolMeta } from "@/lib/types";

export function ToolShell({
  meta,
  children,
}: {
  meta: ToolMeta;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <header className="mb-10">
        <BackButton />
        <h1 className="mt-4 text-2xl font-medium tracking-tight">
          {meta.name}
        </h1>
        <p className="mt-1 text-sm text-foreground/50">{meta.description}</p>
      </header>
      <main>{children}</main>
    </div>
  );
}
