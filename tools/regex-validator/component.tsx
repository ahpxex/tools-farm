"use client";

import { useState } from "react";
import { validate, test } from "./utils";

export default function RegexValidatorTool() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("");
  const [testInput, setTestInput] = useState("");
  const [validity, setValidity] = useState<{
    valid: boolean;
    error?: string;
  } | null>(null);
  const [matchResult, setMatchResult] = useState<boolean | null>(null);

  function handleValidate() {
    const result = validate(pattern, flags);
    setValidity(result);
    setMatchResult(null);
  }

  function handleTest() {
    const result = validate(pattern, flags);
    setValidity(result);
    if (result.valid) {
      setMatchResult(test(pattern, flags, testInput));
    } else {
      setMatchResult(null);
    }
  }

  function handleClear() {
    setPattern("");
    setFlags("");
    setTestInput("");
    setValidity(null);
    setMatchResult(null);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          Regex Pattern
        </label>
        <input
          type="text"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          placeholder="^[a-zA-Z0-9]+$"
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div className="flex flex-col">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          Flags
        </label>
        <input
          type="text"
          value={flags}
          onChange={(e) => setFlags(e.target.value)}
          placeholder="gi"
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div className="flex flex-col">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          Test String
        </label>
        <textarea
          value={testInput}
          onChange={(e) => setTestInput(e.target.value)}
          placeholder="Enter a string to test against the pattern..."
          rows={4}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleValidate}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Validate Pattern
        </button>
        <button
          onClick={handleTest}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Test Match
        </button>
        <button
          onClick={handleClear}
          className="border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Clear
        </button>
      </div>

      {validity && (
        <div className="flex flex-col gap-2">
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
            Pattern Validity
          </label>
          <p
            className={`font-mono text-sm ${
              validity.valid ? "text-green-500" : "text-red-500"
            }`}
          >
            {validity.valid ? "Valid pattern" : `Invalid: ${validity.error}`}
          </p>
        </div>
      )}

      {matchResult !== null && (
        <div className="flex flex-col gap-2">
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
            Match Result
          </label>
          <p
            className={`font-mono text-sm ${
              matchResult ? "text-green-500" : "text-red-500"
            }`}
          >
            {matchResult ? "Match found" : "No match"}
          </p>
        </div>
      )}
    </div>
  );
}
