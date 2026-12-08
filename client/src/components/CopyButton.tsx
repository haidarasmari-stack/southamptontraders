import { Check, Copy } from "lucide-react";
import { useState } from "react";

/** Copies text to the clipboard and confirms for a couple of seconds. Nothing is sent anywhere. */
export default function CopyButton({ text, label = "Copy", className = "button button-outline button-full" }: { text: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try { document.execCommand("copy"); } finally { document.body.removeChild(area); }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return <button type="button" className={className} onClick={copy} aria-live="polite">
    {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />} {copied ? "Copied" : label}
  </button>;
}
