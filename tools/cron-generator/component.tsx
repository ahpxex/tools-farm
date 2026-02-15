"use client";

import { useState } from "react";
import { build, describe } from "./utils";

export default function CronGenerator() {
  const [minute, setMinute] = useState("*");
  const [hour, setHour] = useState("*");
  const [dom, setDom] = useState("*");
  const [month, setMonth] = useState("*");
  const [dow, setDow] = useState("*");
  const [copied, setCopied] = useState(false);

  const expression = build(minute, hour, dom, month, dow);
  const description = describe(expression);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(expression);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const fields = [
    { label: "Minute", value: minute, set: setMinute, placeholder: "0-59 or *" },
    { label: "Hour", value: hour, set: setHour, placeholder: "0-23 or *" },
    { label: "Day of Month", value: dom, set: setDom, placeholder: "1-31 or *" },
    { label: "Month", value: month, set: setMonth, placeholder: "1-12 or *" },
    { label: "Day of Week", value: dow, set: setDow, placeholder: "0-6 or *" },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-5 gap-3">
        {fields.map((f) => (
          <div key={f.label}>
            <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
              {f.label}
            </label>
            <input
              type="text"
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
              placeholder={f.placeholder}
              className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
            />
          </div>
        ))}
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Expression
        </label>
        <div className="flex gap-2 items-center">
          <input
            type="text"
            readOnly
            value={expression}
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
          <button
            onClick={handleCopy}
            className="border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150 shrink-0"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Description
        </label>
        <div className="w-full border border-foreground/10 bg-transparent p-3 text-sm rounded-lg">
          {description}
        </div>
      </div>
    </div>
  );
}
