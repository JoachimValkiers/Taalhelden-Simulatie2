import { Info } from "lucide-react";

export function MeerInfoPanel() {
  return (
    <section className="overflow-hidden rounded border border-border bg-card shadow-sm">
      <div className="section-header">
        <Info className="h-4 w-4" />
        <h2 className="text-sm font-semibold">Meer informatie</h2>
      </div>
      <div className="p-4 space-y-3 text-sm text-muted-foreground">
        <p>
          Zie{" "}
          <a
            href="https://www.vlaanderen.be/onderwijsprofessionals/lesgeven-en-begeleiden/opleidingsinhouden/opleidingsinhouden-basisonderwijs/nieuwe-minimumdoelen-basisonderwijs/ieder-kind-taalheld-nederlands-versterken"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline hover:text-primary/80"
          >
            Ieder kind taalheld: Nederlands versterken | Vlaanderen.be
          </a>{" "}
          voor algemene toelichting.
        </p>
        <p>
          Meer informatie over hoe je de middelen zoals vermeld op de dienstbrief en gesimuleerd met de simulatietool kan aanwenden? Check de omzendbrief.
        </p>
        <p>
          Meer informatie over de berekeningswijze en de regelgeving? Raadpleeg het decreet Taalhelden zoals voorlopig goedgekeurd door de Vlaamse Regering op 6/2/2026 en onder voorbehoud van goedkeuring door het Vlaams Parlement.
        </p>
      </div>
    </section>
  );
}
