import { useState } from "react";
import { berekenSimulatie, type SimulationInput, type SimulationResult } from "@/lib/berekening";
import { SimulatieFormulier } from "@/components/SimulatieFormulier";
import { SimulatieResultaat } from "@/components/SimulatieResultaat";
import { MeerInfoPanel } from "@/components/MeerInfoPanel";
import { ToelichtingPanel } from "@/components/ToelichtingPanel";
import { DienstbriefInfo } from "@/components/DienstbriefInfo";
import { BookOpen } from "lucide-react";
import vlaanderenLogo from "@/assets/vlaanderen-logo.png";

const Index = () => {
  const [result, setResult] = useState<SimulationResult>(() =>
    berekenSimulatie({ leerlingenA: 0, leerlingenB: 0, leerlingenC: 0 }),
  );

  const [bedragKleuter, setBedragKleuter] = useState("");
  const [bedragRemediering, setBedragRemediering] = useState("");
  const [lestijdenTeldatum, setLestijdenTeldatum] = useState("");

  const handleBerekenen = (input: SimulationInput) => {
    setResult(berekenSimulatie(input));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header - Vlaanderen style */}
      <header className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-4 flex items-center gap-6">
          <img src={vlaanderenLogo} alt="Vlaanderen is onderwijs & vorming" className="h-12" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wider opacity-80 mb-1">Agentschap voor Onderwijsdiensten</p>
            <h1 className="font-display text-xl font-bold tracking-tight">
              Taalheldklassen — Simulatie middelen
            </h1>
          </div>
        </div>
      </header>

      {/* Thin accent line */}
      <div className="h-1 bg-accent" />

      {/* Intro segment */}
      <div className="bg-secondary border-b border-border">
        <div className="container mx-auto px-4 py-5">
          <p className="text-sm text-muted-foreground leading-relaxed">
            Neem de dienstbrief "Taalhelden" die je op Mijn Onderwijs terugvindt erbij. Vul onderstaande aan op basis
            van de voorlopige berekening voor jouw school voor een volledig overzicht.
          </p>
          <p className="text-sm text-muted-foreground mt-3">Wil je enkel simuleren? Dat kan ook.</p>
        </div>
      </div>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8 space-y-6">
        {/* Row 1: DienstbriefInfo + MeerInfoPanel */}
        <div className="grid gap-8 lg:grid-cols-3 items-start">
          <div className="lg:col-span-2">
            <DienstbriefInfo
              bedragKleuter={bedragKleuter}
              setBedragKleuter={setBedragKleuter}
              bedragRemediering={bedragRemediering}
              setBedragRemediering={setBedragRemediering}
              lestijdenTeldatum={lestijdenTeldatum}
              setLestijdenTeldatum={setLestijdenTeldatum}
            />
          </div>
          <div>
            <MeerInfoPanel />
          </div>
        </div>

        {/* Row 2: Simulatietool + ToelichtingPanel */}
        <div className="grid gap-8 lg:grid-cols-3 items-start">
          <div className="lg:col-span-2 space-y-6">
            <section className="overflow-hidden rounded border border-border bg-card shadow-sm">
              <div className="section-header">
                <h2 className="text-base font-semibold">Simulatietool omkadering 1/10/2026</h2>
              </div>
              <div className="p-5 space-y-4">
                <p className="text-sm text-muted-foreground">
                  Voor een deel van de lestijden die je kan aanwenden voor de Taalheldklas, wordt gewerkt met de teldatum 1 oktober. Deze lestijden kunnen nog niet voorlopig berekend worden. Simuleer deze lestijden met deze simulatietool.
                </p>
                <SimulatieFormulier onBerekenen={handleBerekenen} />
              </div>
            </section>
            <SimulatieResultaat
              result={result}
              bedragKleuter={parseFloat(bedragKleuter) || 0}
              bedragRemediering={parseFloat(bedragRemediering) || 0}
              lestijdenTeldatum={parseInt(lestijdenTeldatum) || 0}
            />
          </div>
          <div className="space-y-6">
            <ToelichtingPanel />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-border bg-primary text-primary-foreground py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm opacity-80">
            <BookOpen className="h-4 w-4" />
            <span>Op basis van het decreet Taalhelden zoals voorlopig goedgekeurd door de Vlaamse Regering op 6/2/2026 en onder voorbehoud van goedkeuring door het Vlaams Parlement — Simulatie, geen officiële berekening</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
