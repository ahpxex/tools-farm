"use client";

import { useState } from "react";
import { validate } from "./utils";

export default function JsonSchemaValidatorTool() {
  const [jsonInput, setJsonInput] = useState("");
  const [schemaInput, setSchemaInput] = useState("");
  const [result, setResult] = useState<{
    valid: boolean;
    errors: string[];
  } | null>(null);

  function handleValidate() {
    setResult(validate(jsonInput, schemaInput));
  }

  function handleClear() {
    setJsonInput("");
    setSchemaInput("");
    setResult(null);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          JSON Data
        </label>
        <textarea
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder='{"name": "John", "age": 30}'
          rows={8}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div className="flex flex-col">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          JSON Schema
        </label>
        <textarea
          value={schemaInput}
          onChange={(e) => setSchemaInput(e.target.value)}
          placeholder='{"type": "object", "required": ["name"], "properties": {"name": {"type": "string"}}}'
          rows={8}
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
            {result.valid ? "Valid" : "Invalid"}
          </p>
          {result.errors.length > 0 && (
            <ul className="flex flex-col gap-1">
              {result.errors.map((error, i) => (
                <li key={i} className="font-mono text-sm text-red-500">
                  {error}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
