<p align="center"><img src="assets/demo.gif" alt="ARA 1621 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1621 logo" width="120"></p>

# ARA 1621 — Laboratório de DNA e Genética

**Transcreva, traduza e cruze — do DNA à proteína ao quadro de Punnett.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1621/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1621 recebe uma sequência codificante curta de DNA e dois genótipos parentais: transcreve para mRNA, divide em códons, traduz com o código genético padrão, informa o conteúdo GC e monta o quadro de Punnett do cruzamento com as fatias de genótipo e de fenótipo dominante.

- Escada de dupla hélice com degraus de pares de bases
- Tabela completa de códons padrão, com códons de parada
- Interface trilíngue EN (padrão) / PT / ES com preferência salva

## Interface

![ARA 1621](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1621 demo
./bin/ara1621 analyze exemplo/dna.json
./bin/ara1621 grafico assets/grafico.svg
./bin/ara1621 serve   # http://127.0.0.1:16210
make check
```

Campos de entrada: `dna (A/C/G/T), genótipos parent1 e parent2 como Aa`. CLI accepts `--lang en|pt|es`.

## Demo determinística

```text
ARA 1621 — DNA and Genetics Lab (demo, 2026-12-18)
- Sequence length              15 bp
- GC content                   40 %
- Codons                       5 
- Dominant phenotype           75 %
  mRNA                         AUGGCUUACGGUUAA 
  Protein                      Met-Ala-Tyr-Gly-Stop 
  Homozygous dominant          25 %
  Heterozygous                 50 %
  Homozygous recessive         25 %
```

## Entrada de exemplo

See [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1621","porta":16210}` |
| GET | `/api/demo` | resumo determinístico da demo |
| POST | `/api/analyze` | analisa a entrada JSON |

## Testes

```bash
make test
make check   # testes + diff byte a byte do gráfico + demo + exemplo
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Modelo educacional: supõe que a entrada é a fita codificante, usa o código padrão e trata um gene com dominância completa. A genética real tem íntrons, regulação, ligação e ambiente; isto não é ferramenta de diagnóstico ou ancestralidade e não dá conselho médico.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
