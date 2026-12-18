import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, codonAmino, DEMO, punnett, transcribe, translate } from "../src/core.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo transcription and translation", () => {
  const s = analyze(DEMO) as any;
  assert.equal(s.mrna, "AUGGCUUACGGUUAA");
  assert.deepEqual(s.protein, ["Met", "Ala", "Tyr", "Gly", "Stop"]);
});
test("demo GC content and length", () => {
  const s = analyze(DEMO) as any;
  assert.equal(s.gc_percent, 40);
  assert.equal(s.metrics[0].value, 15);
  assert.equal(s.metrics[2].value, 5);
});
test("punnett Aa x Aa", () => {
  assert.deepEqual(punnett("Aa", "Aa"), { AA: 25, Aa: 50, aa: 25 });
  const s = analyze(DEMO) as any;
  assert.equal(s.dominant_phenotype_percent, 75);
});
test("punnett AA x aa gives all heterozygotes", () => {
  assert.deepEqual(punnett("AA", "aa"), { Aa: 100 });
});
test("codon table spot checks", () => {
  assert.equal(codonAmino("ATG"), "Met");
  assert.equal(codonAmino("TGG"), "Trp");
  assert.equal(codonAmino("TAA"), "Stop");
  assert.equal(codonAmino("TTT"), "Phe");
});
test("transcribe/translate helpers", () => {
  assert.equal(transcribe("ATGC"), "AUGC");
  assert.deepEqual(translate("AUGGCU"), ["Met", "Ala"]);
});
test("errors", () => {
  assert.throws(() => analyze({ dna: "ATGX", parent1: "Aa", parent2: "Aa" }));
  assert.throws(() => analyze({ dna: "ATG", parent1: "Ab", parent2: "Aa" }));
  assert.throws(() => analyze({ dna: "", parent1: "Aa", parent2: "Aa" }));
  assert.throws(() => analyze(null));
});
test("chart deterministic", () => {
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.ok(gerarGrafico().includes("Aa"));
});
