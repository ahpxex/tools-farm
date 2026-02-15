"use client";

import { useState } from "react";
import { generate } from "./utils";

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    setPassword(generate(length, { upper, lower, numbers, symbols }));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!password) return;
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Length: {length}
        </label>
        <input
          type="range"
          min={8}
          max={128}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="flex flex-wrap gap-4">
        {[
          { label: "Uppercase", checked: upper, set: setUpper },
          { label: "Lowercase", checked: lower, set: setLower },
          { label: "Numbers", checked: numbers, set: setNumbers },
          { label: "Symbols", checked: symbols, set: setSymbols },
        ].map((opt) => (
          <label key={opt.label} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={opt.checked}
              onChange={(e) => opt.set(e.target.checked)}
            />
            {opt.label}
          </label>
        ))}
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleGenerate}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Generate
        </button>
        <button
          onClick={handleCopy}
          disabled={!password}
          className="border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150 disabled:opacity-30"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      {password && (
        <input
          type="text"
          readOnly
          value={password}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      )}
    </div>
  );
}
