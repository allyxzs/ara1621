// main.ts — CLI of ARA 1621 DNA and Genetics Lab.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analyze, DEMO } from "./core.ts";
import { gerarGrafico } from "./grafico.ts";
import { I18N } from "./pagina.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

const TITLES: Record<string, string> = {"en": "ARA 1621 — DNA and Genetics Lab (demo, 2026-12-18)", "pt": "ARA 1621 — Laboratório de DNA e Genética (demo, 2026-12-18)", "es": "ARA 1621 — Laboratorio de ADN y Genética (demo, 2026-12-18)"};

type Summary = {
  metrics: { id: string; value: number; unit: string }[];
  rows: { id: string; value: unknown; unit: string }[];
};

export function show(s: Summary, lang = "en"): string {
  const labels = (I18N as Record<string, Record<string, string>>)[lang] ?? I18N.en;
  const lines = [TITLES[lang] ?? TITLES.en];
  for (const m of s.metrics) lines.push(`- ${(labels[m.id] ?? m.id).padEnd(28)} ${m.value} ${m.unit}`);
  for (const r of s.rows) lines.push(`  ${(labels[r.id] ?? r.id).padEnd(28)} ${String(r.value)} ${r.unit}`);
  return lines.join("\n");
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  const langIdx = rest.indexOf("--lang");
  const lang = langIdx >= 0 ? rest[langIdx + 1] : "en";
  try {
    if (cmd === "--version" || cmd === "version") {
      console.log(`ara1621 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "demo") {
      console.log(show(analyze(DEMO) as Summary, lang));
    } else if (cmd === "analyze" || cmd === "analisar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== lang);
      if (!file) throw new Error("usage: ara1621 analyze exemplo/dna.json");
      console.log(show(analyze(JSON.parse(readFileSync(file, "utf-8"))) as Summary, lang));
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      servir(PORTA_PADRAO);
    } else {
      console.error("commands: demo | analyze <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]");
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
