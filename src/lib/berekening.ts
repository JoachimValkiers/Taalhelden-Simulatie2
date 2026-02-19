// Calculation logic based on Art. 139vicies bis

export interface SimulationInput {
  leerlingenA: number;
  leerlingenB: number;
  leerlingenC: number;
}

export interface SimulationResult {
  componentA: number;
  componentB: number;
  componentC: number;
  totaalVoorAfronding: number;
  totaalAfgerond: number;
}

/**
 * Afronding conform §6:
 * - eerste cijfer na komma > 4 → afronden naar boven
 * - eerste cijfer na komma ≤ 4 → afronden naar beneden
 */
function afronden(value: number): number {
  const firstDecimal = Math.floor((value % 1) * 10);
  if (firstDecimal > 4) {
    return Math.ceil(value);
  }
  return Math.floor(value);
}

export function berekenSimulatie(input: SimulationInput): SimulationResult {
  const componentA = 1.2 * input.leerlingenA;
  const componentB = 0.4 * input.leerlingenB;
  const componentC = 1.6 * input.leerlingenC;

  const totaalVoorAfronding = componentA + componentB + componentC;

  return {
    componentA,
    componentB,
    componentC,
    totaalVoorAfronding,
    totaalAfgerond: afronden(totaalVoorAfronding),
  };
}
