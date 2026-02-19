import { type SimulationResult } from "@/lib/berekening";
import { Separator } from "@/components/ui/separator";

interface Props {
  result: SimulationResult;
  bedragKleuter: number;
  bedragRemediering: number;
  lestijdenTeldatum: number;
}

export function SimulatieResultaat({ result, bedragKleuter, bedragRemediering, lestijdenTeldatum }: Props) {
  const totaalBedrag = bedragKleuter + bedragRemediering;
  const totaalLestijden = lestijdenTeldatum + result.totaalAfgerond;

  return (
    <section className="mt-6 overflow-hidden rounded border border-border bg-card shadow-sm">
      <div className="section-header">
        <h2 className="text-base font-semibold">Resultaat</h2>
      </div>
      <div className="p-5 space-y-4">
        {/* Overzicht werkingsmiddelen */}
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-2">Overzicht werkingsmiddelen</h4>
          <div className="grid gap-2">
            <ResultRow label="Bedrag voorinstructie kleuter & 1e leerjaar" value={`€ ${bedragKleuter.toFixed(2)}`} />
            <ResultRow label="Bedrag remediëring lager onderwijs" value={`€ ${bedragRemediering.toFixed(2)}`} />
            <div className="border-t border-border pt-1">
              <ResultRow label="Totaal bedrag" value={`€ ${totaalBedrag.toFixed(2)}`} bold />
            </div>
          </div>
        </div>

        <Separator />

        {/* Overzicht lestijden */}
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-2">Overzicht lestijden Taalhelden</h4>
          <div className="grid gap-2">
            <ResultRow label="Lestijden teldatum 1/2/2026 (dienstbrief)" value={String(lestijdenTeldatum)} />
            <ResultRow label="Categorie 1 (simulatie)" value={String(Math.round(result.componentC))} />
            <ResultRow label="Categorie 2 (simulatie)" value={String(Math.round(result.componentB))} />
            <ResultRow label="Categorie 3 (simulatie)" value={String(Math.round(result.componentA))} />
            <div className="border-t border-border pt-1">
              <ResultRow label="Totaal lestijden" value={String(totaalLestijden)} bold />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ResultRow({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between rounded px-3 py-1.5 text-sm">
      <span className={bold ? "font-semibold text-foreground" : "text-muted-foreground"}>{label}</span>
      <span className={`font-mono ${bold ? "font-bold text-foreground" : "text-foreground"}`}>{value}</span>
    </div>
  );
}
