"use client";

import { useState } from "react";
import { validate } from "./utils";

export default function EmailValidatorTool() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<{
    valid: boolean;
    issues: string[];
  } | null>(null);

  function handleValidate() {
    setResult(validate(email));
  }

  function handleClear() {
    setEmail("");
    setResult(null);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          Email Address
        </label>
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="user@example.com"
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleValidate}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Validate
        </button>
        <button
          onClick={handleClear}
          className="border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Clear
        </button>
      </div>

      {result && (
        <div className="flex flex-col gap-2">
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
            Result
          </label>
          <p
            className={`font-mono text-sm ${
              result.valid ? "text-green-500" : "text-red-500"
            }`}
          >
            {result.valid ? "Valid email address" : "Invalid email address"}
          </p>
          {result.issues.length > 0 && (
            <ul className="flex flex-col gap-1">
              {result.issues.map((issue, i) => (
                <li key={i} className="font-mono text-sm text-red-500">
                  {issue}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
