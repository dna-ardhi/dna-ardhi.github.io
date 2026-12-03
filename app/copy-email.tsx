"use client";

import { useRef, useState } from "react";

// The address as text with a copy button: a visitor without a mail app set up still has a way to write.
const LABELS = { label: "Copy the address", copied: "Address copied.", failed: "Copy failed. Select the address instead." };

// quiet: the copy button as a text link, for places where the email button is already the one action
export default function CopyEmail({ address, labels = LABELS, quiet = false }: { address: string; labels?: typeof LABELS; quiet?: boolean }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setState("copied");
    } catch {
      setState("failed"); // clipboard refused (insecure context, permissions): the address stays selectable
    }
    clearTimeout(timer.current); // a second click restarts the 2s, rather than the first click's timer cutting it short
    timer.current = setTimeout(() => setState("idle"), 2000);
  }

  return (
    <p className={quiet ? "copy-email copy-email--quiet" : "copy-email"}>
      <span className="copy-email__address">{address}</span>
      <button className={quiet ? "copy-email__copy" : "btn btn--secondary"} type="button" onClick={copy}>
        {labels.label}
      </button>
      <span className="copy-email__status" role="status">
        {state === "copied" ? labels.copied : state === "failed" ? labels.failed : ""}
      </span>
    </p>
  );
}
