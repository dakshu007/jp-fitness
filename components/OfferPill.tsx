import { Sparkles } from "lucide-react";
import { planOfferLabel } from "@/lib/data";

export default function OfferPill() {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-brand/60 bg-brand/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white">
      <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
      {planOfferLabel}
    </p>
  );
}
