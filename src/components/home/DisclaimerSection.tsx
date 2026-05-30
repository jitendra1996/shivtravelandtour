"use client";

import { useState } from "react";

import { disclaimerText } from "@/config/site";

const PREVIEW_LENGTH = 320;

export function DisclaimerSection() {
  const [expanded, setExpanded] = useState(false);
  const showToggle = disclaimerText.length > PREVIEW_LENGTH;
  const visible =
    expanded || !showToggle
      ? disclaimerText
      : `${disclaimerText.slice(0, PREVIEW_LENGTH).trim()}…`;

  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-3 py-8 sm:px-6 sm:py-10">
        <h2 className="text-lg font-bold text-slate-900">Disclaimer</h2>
        <p className="mt-3 text-xs leading-relaxed text-slate-600">{visible}</p>
        {showToggle ? (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-2 text-xs font-semibold text-[#e67e22] hover:underline"
          >
            {expanded ? "read less" : "read more"}
          </button>
        ) : null}
      </div>
    </section>
  );
}
