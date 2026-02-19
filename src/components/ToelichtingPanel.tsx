import { Info, FileText } from "lucide-react";

export function ToelichtingPanel() {
  return (
    <>
      <section className="overflow-hidden rounded border border-border bg-card shadow-sm">
        <div className="section-header">
          <Info className="h-4 w-4" />
          <h2 className="text-sm font-semibold">Toelichting</h2>
        </div>
        <div className="p-4 space-y-3 text-sm text-muted-foreground">
          <p>
            Deze tool berekent het aantal <strong className="text-foreground">aanvullende lestijden voor taalheldklassen</strong> conform de geldende regelgeving.
          </p>

          <div className="space-y-2">
            <h4 className="font-semibold text-foreground">Formule</h4>
            <div className="rounded bg-secondary p-3 font-mono text-xs space-y-1">
              <p><strong>Totaal = Cat.1 + Cat.2 + Cat.3</strong></p>
              <p>Cat. 1 = 1,6 × leerlingen cat. 1</p>
              <p>Cat. 2 = 0,4 × leerlingen cat. 2</p>
              <p>Cat. 3 = 1,2 × leerlingen cat. 3</p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-foreground">Voorwaarden leerlingen</h4>
            <ul className="space-y-1 pl-4 list-disc text-xs">
              <li>Gewoon lager onderwijs</li>
              <li>≥ 7 jaar op 1 januari van het lopend schooljaar</li>
              <li>Leerlingkenmerk art. 78, §1, 1°, c)</li>
              <li><strong>Cat. 1:</strong> niet ingeschreven op 1e schooldag feb. 2025 én feb. 2026</li>
              <li><strong>Cat. 2:</strong> niet ingeschreven op 1e schooldag feb. 2025</li>
              <li><strong>Cat. 3:</strong> niet ingeschreven op 1e schooldag feb. 2026</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-foreground">Afronding</h4>
            <p className="text-xs">
              1e cijfer na komma {'>'} 4 → naar boven afronden.<br />
              1e cijfer na komma ≤ 4 → naar beneden afronden.
            </p>
          </div>
        </div>
      </section>

      <div className="rounded border border-border bg-info p-4 shadow-sm">
        <div className="flex gap-2 text-xs text-info-foreground">
          <FileText className="h-4 w-4 shrink-0 mt-0.5" />
          <p>
            <strong>Disclaimer:</strong> Dit is een simulatietool ter indicatie. De officiële berekening wordt uitgevoerd door AGODI. Raadpleeg steeds de actuele regelgeving.
          </p>
        </div>
      </div>
    </>
  );
}
