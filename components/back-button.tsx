"use client";

import { useRouter } from "next/navigation";

export function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/")}
      className="text-sm text-foreground/40 hover:text-foreground/60 transition-colors duration-150"
    >
      &larr; tools
    </button>
  );
}
