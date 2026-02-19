import { useState, useEffect } from "react";
import { type SimulationInput } from "@/lib/berekening";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Props {
  onBerekenen: (input: SimulationInput) => void;
}

export function SimulatieFormulier({ onBerekenen }: Props) {
  const [leerlingenA, setLeerlingenA] = useState("");
  const [leerlingenB, setLeerlingenB] = useState("");
  const [leerlingenC, setLeerlingenC] = useState("");

  useEffect(() => {
    onBerekenen({
      leerlingenA: Number(leerlingenA) || 0,
      leerlingenB: Number(leerlingenB) || 0,
      leerlingenC: Number(leerlingenC) || 0,
    });
  }, [leerlingenA, leerlingenB, leerlingenC]);

  return (
    <div className="space-y-4">
      {/* Categorie 1 */}
      <div className="rounded border border-border bg-secondary/50 p-4 space-y-3">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <span className="step-circle text-xs">1</span>
          Categorie 1
        </h3>
        <p className="text-sm font-medium text-foreground">Voorwaarden:</p>
        <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
          <li>Regelmatig ingeschreven leerling op de eerste schooldag van oktober 2026 in het gewoon lager onderwijs</li>
          <li>Minstens 7 jaar op 1 januari 2026</li>
          <li>De leerling beantwoordt aan het leerlingenkenmerk Thuistaal niet-Nederlands</li>
          <li>De leerling was <strong className="text-foreground">niet</strong> in een door de Vlaamse Overheid erkende school ingeschreven op de eerste schooldag van <strong className="text-foreground">februari 2025</strong> én <strong className="text-foreground">februari 2026</strong></li>
        </ul>
        <div className="space-y-1.5">
          <Label htmlFor="leerlingenC" className="text-sm font-semibold">
            Aantal leerlingen <span className="text-destructive">*</span>
          </Label>
          <Input
            id="leerlingenC"
            type="number"
            min="0"
            value={leerlingenC}
            onChange={(e) => setLeerlingenC(e.target.value)}
            placeholder="0"
            className="max-w-[220px]"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Berekening: {leerlingenC || "0"} × 1,6 = <strong className="text-foreground">{((Number(leerlingenC) || 0) * 1.6).toFixed(1)}</strong> lestijden
        </p>
      </div>

      {/* Categorie 2 */}
      <div className="rounded border border-border bg-secondary/50 p-4 space-y-3">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <span className="step-circle text-xs">2</span>
          Categorie 2
        </h3>
        <p className="text-sm font-medium text-foreground">Voorwaarden:</p>
        <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
          <li>Regelmatig ingeschreven leerling op de eerste schooldag van oktober 2026 in het gewoon lager onderwijs</li>
          <li>Minstens 7 jaar op 1 januari 2026</li>
          <li>De leerling beantwoordt aan het leerlingenkenmerk Thuistaal niet-Nederlands</li>
          <li>De leerling was <strong className="text-foreground">niet</strong> in een door de Vlaamse Overheid erkende school ingeschreven op de eerste schooldag van <strong className="text-foreground">februari 2025</strong> (maar wel in februari 2026)</li>
        </ul>
        <div className="space-y-1.5">
          <Label htmlFor="leerlingenB" className="text-sm font-semibold">
            Aantal leerlingen <span className="text-destructive">*</span>
          </Label>
          <Input
            id="leerlingenB"
            type="number"
            min="0"
            value={leerlingenB}
            onChange={(e) => setLeerlingenB(e.target.value)}
            placeholder="0"
            className="max-w-[220px]"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Berekening: {leerlingenB || "0"} × 0,4 = <strong className="text-foreground">{((Number(leerlingenB) || 0) * 0.4).toFixed(1)}</strong> lestijden
        </p>
      </div>

      {/* Categorie 3 */}
      <div className="rounded border border-border bg-secondary/50 p-4 space-y-3">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <span className="step-circle text-xs">3</span>
          Categorie 3
        </h3>
        <p className="text-sm font-medium text-foreground">Voorwaarden:</p>
        <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
          <li>Regelmatig ingeschreven leerling op de eerste schooldag van oktober 2026 in het gewoon lager onderwijs</li>
          <li>Minstens 7 jaar op 1 januari 2026</li>
          <li>De leerling beantwoordt aan het leerlingenkenmerk Thuistaal niet-Nederlands</li>
          <li>De leerling was <strong className="text-foreground">niet</strong> in een door de Vlaamse Overheid erkende school ingeschreven op de eerste schooldag van <strong className="text-foreground">februari 2026</strong> (maar wel in februari 2025)</li>
        </ul>
        <div className="space-y-1.5">
          <Label htmlFor="leerlingenA" className="text-sm font-semibold">
            Aantal leerlingen <span className="text-destructive">*</span>
          </Label>
          <Input
            id="leerlingenA"
            type="number"
            min="0"
            value={leerlingenA}
            onChange={(e) => setLeerlingenA(e.target.value)}
            placeholder="0"
            className="max-w-[220px]"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Berekening: {leerlingenA || "0"} × 1,2 = <strong className="text-foreground">{((Number(leerlingenA) || 0) * 1.2).toFixed(1)}</strong> lestijden
        </p>
      </div>
    </div>
  );
}
