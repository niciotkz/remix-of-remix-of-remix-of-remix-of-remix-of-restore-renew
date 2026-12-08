import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";

import { Certificate } from "@/components/lms/certificate";
import { Button } from "@/components/ui/button";
import { certificateKk as c } from "@/content/kk/certificate";

export const Route = createFileRoute("/certificate")({
  staticData: { chrome: "bare" },
  head: () => ({ meta: [{ title: `Digital AI Zhastar — ${c.label}` }, { name: "robots", content: "noindex" }] }),
  component: CertificatePage,
});

function CertificatePage() {
  return (
    <main className="certificate-page min-h-screen bg-muted/40 p-6">
      <div className="certificate-toolbar mx-auto mb-4 flex max-w-5xl flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{c.hint}</p>
        <Button className="press" onClick={() => window.print()}><Download />{c.download}</Button>
      </div>
      <div className="mx-auto max-w-5xl shadow-[var(--shadow-card)]"><Certificate /></div>
    </main>
  );
}
