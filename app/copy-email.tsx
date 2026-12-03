"use client";

import { useRef, useState } from "react";

// The address as text with a copy button: a visitor without a mail app set up still has a way to write.
const LABELS = { label: "Copy the address", copied: "Address copied.", failed: "Copy failed. Select the address instead." };

// The button is an icon; its name comes from aria-label, and a tooltip shows the same words on hover and focus.
export default function CopyEmail({ address, labels = LABELS }: { address: string; labels?: typeof LABELS }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const [hideTip, setHideTip] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  async function copy() {
    setHideTip(false);
    try {
      await navigator.clipboard.writeText(address);
      setState("copied");
    } catch {
      setState("failed"); // clipboard refused (insecure context, permissions): the address stays selectable
    }
    clearTimeout(timer.current); // a second click restarts the 2s, rather than the first click's timer cutting it short
    timer.current = setTimeout(() => setState("idle"), 2000);
  }

  const status = state === "copied" ? labels.copied : state === "failed" ? labels.failed : "";

  return (
    <p className="copy-email">
      <span className="copy-email__address">{address}</span>
      <button
        className="copy-email__copy"
        type="button"
        aria-label={labels.label}
        data-state={state}
        data-tip-hidden={hideTip || undefined}
        onClick={copy}
        onKeyDown={(e) => e.key === "Escape" && setHideTip(true)}
        onPointerLeave={() => setHideTip(false)}
        onBlur={() => setHideTip(false)}
      >
        <svg className="copy-email__icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          {state === "copied" ? (
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          ) : (
            <>
              <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
              <path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
            </>
          )}
        </svg>
        <span className="copy-email__tip" aria-hidden="true">{status || labels.label}</span>
      </button>
      <span className="copy-email__status" role="status">{status}</span>
    </p>
  );
}
