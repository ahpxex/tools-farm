"use client";

import { useState } from "react";
import { convert } from "./utils";

export default function JsonToCsv() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleConvert = () => {
    try {
      setOutput(convert(input));
      setError("");
    } catch {
      setError("Input must be a valid JSON array of objects.");
      setOutput("");
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          Input JSON Array
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='[{"name": "Alice", "age": 30}, ...]'
          rows={12}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleConvert}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Convert
        </button>
      </div>

      {error && (
        <p className="text-red-500 text-sm font-mono">{error}</p>
      )}

      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          Output CSV
        </label>
        <textarea
          value={output}
          readOnly
          rows={12}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>
    </div>
  );
}
