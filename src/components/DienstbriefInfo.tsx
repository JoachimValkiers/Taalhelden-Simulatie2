import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText } from "lucide-react";

interface Props {
  bedragKleuter: string;
  setBedragKleuter: (v: string) => void;
  bedragRemediering: string;
  setBedragRemediering: (v: string) => void;
  lestijdenTeldatum: string;
  setLestijdenTeldatum: (v: string) => void;
}

export function DienstbriefInfo({
  bedragKleuter,
  setBedragKleuter,
  bedragRemediering,
  setBedragRemediering,
  lestijdenTeldatum,
  setLestijdenTeldatum,
}: Props) {
  return (
    <section className="overflow-hidden rounded border border-border bg-card shadow-sm">
      <div className="section-header">
        <FileText className="h-4 w-4" />
        <h2 className="text-base font-semibold">Informatie uit dienstbrief</h2>
      </div>
      <div className="p-5 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="bedragKleuter" className="text-sm font-semibold">
            Bedrag voorinstructie kleuteronderwijs en 1e leerjaar
          </Label>
          <div className="relative max-w-[220px]">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">€</span>
            <Input
              id="bedragKleuter"
              type="number"
              min="0"
              step="0.01"
              value={bedragKleuter}
              onChange={(e) => setBedragKleuter(e.target.value)}
              placeholder="0"
              className="pl-7"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="bedragRemediering" className="text-sm font-semibold">
            Bedrag remediëring lager onderwijs vanaf 2e leerjaar
          </Label>
          <div className="relative max-w-[220px]">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">€</span>
            <Input
              id="bedragRemediering"
              type="number"
              min="0"
              step="0.01"
              value={bedragRemediering}
              onChange={(e) => setBedragRemediering(e.target.value)}
              placeholder="0"
              className="pl-7"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="lestijdenTeldatum" className="text-sm font-semibold">
            Aantal lestijden Taalhelden teldatum 1/2/2026
          </Label>
          <Input
            id="lestijdenTeldatum"
            type="number"
            min="0"
            value={lestijdenTeldatum}
            onChange={(e) => setLestijdenTeldatum(e.target.value)}
            placeholder="0"
            className="max-w-[220px]"
          />
        </div>
      </div>
    </section>
  );
}
