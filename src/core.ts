// core.ts — DNA transcription/translation + Punnett square (standard code).
export interface Input { dna: string; parent1: string; parent2: string }
export const DEMO: Input = { dna: "ATGGCTTACGGTTAA", parent1: "Aa", parent2: "Aa" };

const BASES = "TCAG";
const AMINO = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";
const NAMES: Record<string, string> = {
  F: "Phe", L: "Leu", S: "Ser", Y: "Tyr", "*": "Stop", C: "Cys", W: "Trp",
  P: "Pro", H: "His", Q: "Gln", R: "Arg", I: "Ile", M: "Met", T: "Thr",
  N: "Asn", K: "Lys", V: "Val", A: "Ala", D: "Asp", E: "Glu", G: "Gly",
};
export function codonAmino(codon: string): string {
  const idx = [...codon].reduce((acc, b) => acc * 4 + BASES.indexOf(b), 0);
  return NAMES[AMINO[idx]];
}
export function transcribe(dna: string): string {
  return dna.replaceAll("T", "U");
}
export function translate(mrna: string): string[] {
  const out: string[] = [];
  for (let i = 0; i + 3 <= mrna.length; i += 3) {
    out.push(codonAmino(mrna.slice(i, i + 3).replaceAll("U", "T")));
  }
  return out;
}
export function punnett(p1: string, p2: string): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const a of p1) for (const b of p2) {
    const g = [a, b].sort((x, y) => (x === x.toUpperCase() ? 0 : 1) - (y === y.toUpperCase() ? 0 : 1)).join("");
    counts[g] = (counts[g] ?? 0) + 25;
  }
  return counts;
}
const r2 = (x: number): number => Math.round(x * 100) / 100;

export function analyze(data: unknown): Record<string, unknown> {
  if (typeof data !== "object" || data === null) throw new Error("input must be a JSON object");
  const inp = data as Partial<Input>;
  const dna = String(inp.dna ?? "").toUpperCase().replace(/\s/g, "");
  if (!/^[ACGT]+$/.test(dna)) throw new Error("dna must contain only A, C, G, T");
  if (dna.length > 3000) throw new Error("dna is limited to 3000 bases in this lab");
  const parents = [String(inp.parent1 ?? ""), String(inp.parent2 ?? "")];
  for (const p of parents) {
    if (!/^[A-Za-z]{2}$/.test(p) || p[0].toLowerCase() !== p[1].toLowerCase())
      throw new Error("genotypes must look like AA, Aa or aa (same letter)");
  }
  const mrna = transcribe(dna);
  const protein = translate(mrna);
  const gc = [...dna].filter((b) => b === "G" || b === "C").length;
  const gcPct = r2((100 * gc) / dna.length);
  const square = punnett(parents[0], parents[1]);
  const letter = parents[0][0].toUpperCase();
  const homDom = square[letter + letter] ?? 0;
  const het = square[letter + letter.toLowerCase()] ?? 0;
  const homRec = square[letter.toLowerCase() + letter.toLowerCase()] ?? 0;
  const dominant = homDom + het;
  return {
    headline: dominant, headline_unit: "%",
    metrics: [
      { id: "m1", value: dna.length, unit: "bp" },
      { id: "m2", value: gcPct, unit: "%" },
      { id: "m3", value: protein.length, unit: "" },
      { id: "m4", value: dominant, unit: "%" }],
    rows: [
      { id: "r1", value: mrna, unit: "" },
      { id: "r2", value: protein.join("-"), unit: "" },
      { id: "r3", value: homDom, unit: "%" },
      { id: "r4", value: het, unit: "%" },
      { id: "r5", value: homRec, unit: "%" }],
    series: [
      { label: letter + letter, value: homDom },
      { label: letter + letter.toLowerCase(), value: het },
      { label: letter.toLowerCase() + letter.toLowerCase(), value: homRec }],
    dna, mrna, protein, gc_percent: gcPct, punnett: square,
    dominant_phenotype_percent: dominant,
  };
}
