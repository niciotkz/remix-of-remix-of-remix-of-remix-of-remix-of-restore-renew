import { useState } from "react";
import { Check, Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export function CopyButton({ text }: { text: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable — do nothing
    }
  }

  return (
    <Button variant="outline" size="sm" className="shrink-0" onClick={() => void copy()}>
      {copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
      {copied ? t.templates.copied : t.templates.copy}
    </Button>
  );
}
