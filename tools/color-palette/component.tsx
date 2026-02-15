"use client";

import { useState } from "react";
import { generatePalette } from "./utils";

export default function ColorPalette() {
  const [colors, setColors] = useState<string[]>([]);
  const [copied, setCopied] = useState<number | null>(null);

  const handleGenerate = () => {
    setColors(generatePalette(5));
    setCopied(null);
  };

  const handleCopy = async (color: string, index: number) => {
    await navigator.clipboard.writeText(color);
    setCopied(index);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="space-y-4">
      <button
        onClick={handleGenerate}
        className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
      >
        Generate Palette
      </button>

      {colors.length > 0 && (
        <div className="grid grid-cols-5 gap-3">
          {colors.map((color, i) => (
            <button
              key={i}
              onClick={() => handleCopy(color, i)}
              className="flex flex-col items-center gap-2"
            >
              <div
                className="w-full aspect-square rounded-lg border border-foreground/10"
                style={{ backgroundColor: color }}
              />
              <span className="font-mono text-xs text-foreground/60">
                {copied === i ? "Copied" : color}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
