import { notFound } from "next/navigation";
import { tools, toolsBySlug } from "@/lib/tool-registry";
import { ToolShell } from "@/components/tool-shell";

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.meta.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const entry = toolsBySlug[slug];
    if (!entry) return {};
    return {
      title: `${entry.meta.name} - tools.farm`,
      description: entry.meta.description,
    };
  });
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = toolsBySlug[slug];
  if (!entry) notFound();

  const Component = entry.component;

  return (
    <ToolShell meta={entry.meta}>
      <Component />
    </ToolShell>
  );
}
