"use client";

import { useState } from "react";
import { toDate, toTimestamp, now } from "./utils";

export default function UnixTimestamp() {
  const [timestamp, setTimestamp] = useState("");
  const [dateStr, setDateStr] = useState("");
  const [currentTs, setCurrentTs] = useState(now());

  const dateFromTs = (() => {
    const n = Number(timestamp);
    if (!timestamp || isNaN(n)) return "";
    try {
      return toDate(n);
    } catch {
      return "Invalid timestamp";
    }
  })();

  const tsFromDate = (() => {
    if (!dateStr) return "";
    try {
      return String(toTimestamp(dateStr));
    } catch {
      return "Invalid date";
    }
  })();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <label className="text-xs uppercase tracking-widest text-foreground/40">
          Current Timestamp
        </label>
        <span className="font-mono text-sm">{currentTs}</span>
        <button
          onClick={() => setCurrentTs(now())}
          className="border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Refresh
        </button>
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Unix Timestamp to Date
        </label>
        <input
          type="text"
          value={timestamp}
          onChange={(e) => setTimestamp(e.target.value)}
          placeholder="1700000000"
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
        {dateFromTs && (
          <input
            type="text"
            readOnly
            value={dateFromTs}
            className="mt-2 w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
        )}
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Date to Unix Timestamp
        </label>
        <input
          type="text"
          value={dateStr}
          onChange={(e) => setDateStr(e.target.value)}
          placeholder="2024-01-15T12:00:00Z"
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
        {tsFromDate && (
          <input
            type="text"
            readOnly
            value={tsFromDate}
            className="mt-2 w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
        )}
      </div>
    </div>
  );
}
