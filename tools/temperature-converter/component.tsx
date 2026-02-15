"use client";

import { useState } from "react";
import { convert } from "./utils";

const UNITS = [
  { label: "Celsius", value: "celsius" },
  { label: "Fahrenheit", value: "fahrenheit" },
  { label: "Kelvin", value: "kelvin" },
];

export default function TemperatureConverter() {
  const [value, setValue] = useState("");
  const [from, setFrom] = useState("celsius");

  const num = Number(value);
  const result = value && !isNaN(num) ? convert(num, from) : null;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-[1fr_auto] gap-4">
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Value
          </label>
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="100"
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            From
          </label>
          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg"
          >
            {UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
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
            <div key={u.value} className="flex items-center gap-3">
              <span className="w-24 font-mono text-xs text-foreground/40">{u.label}</span>
              <input
                type="text"
                readOnly
                value={result[u.value as keyof typeof result]}
                className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
