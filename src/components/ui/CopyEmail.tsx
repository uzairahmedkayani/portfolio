"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      setMessage("Couldn't copy. Select the address instead.");
    }
    setTimeout(() => setMessage(""), 3000);
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <button type="button" onClick={copy} className="button selectable">
        Copy email
      </button>
      <span role="status" className="font-mono text-sm text-ink-2">
        {message}
      </span>
    </span>
  );
}
