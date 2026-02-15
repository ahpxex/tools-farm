"use client";

import { useState } from "react";
import { convert } from "./utils";

const UNITS = ["px", "rem", "em", "pt", "%"];

export default function CssUnitConverter() {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("px");
  const [basePx, setBasePx] = useState("16");

  const num = Number(value);
  const base = Number(basePx) || 16;
  const result = value && !isNaN(num) ? convert(num, fromUnit, base) : null;

  return (
    <div className="space-y-6">
      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Base Font Size (px)
        </label>
        <input
          type="text"
          value={basePx}
          onChange={(e) => setBasePx(e.target.value)}
          placeholder="16"
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div className="grid grid-cols-[1fr_auto] gap-4">
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Value
          </label>
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="16"
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Unit
          </label>
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg"
          >
            {UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </div>

      {result && (
        <div className="space-y-3">
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Conversions
          </label>
          {UNITS.map((u) => (
            <div key={u} className="flex items-center gap-3">
              <span className="w-10 font-mono text-xs text-foreground/40">{u}</span>
              <input
                type="text"
                readOnly
                value={result[u]}
                className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
