"use client";

import { useState } from "react";
import { parseColor } from "./utils";

export default function ColorConverter() {
  const [input, setInput] = useState("");
  const result = parseColor(input);

  return (
    <div className="space-y-6">
      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Color Value
        </label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="#ff6600 or rgb(255, 102, 0) or hsl(24, 100%, 50%)"
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      {result && (
        <div className="space-y-4">
          <div
            className="h-20 w-full rounded-lg border border-foreground/10"
            style={{ backgroundColor: result.hex }}
          />

          <div className="grid gap-3">
            {(["hex", "rgb", "hsl"] as const).map((fmt) => (
              <div key={fmt}>
                <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
                  {fmt}
                </label>
                <input
                  type="text"
                  readOnly
                  value={result[fmt]}
                  className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
