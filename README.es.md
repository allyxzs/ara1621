<p align="center"><img src="assets/demo.gif" alt="ARA 1621 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1621 logo" width="120"></p>

# ARA 1621 — Laboratorio de ADN y Genética

**Transcríbelo, tradúcelo y crúzalo: del ADN a la proteína al cuadro de Punnett.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1621/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1621 toma una secuencia codificante corta de ADN y dos genotipos parentales: la transcribe a ARNm, la divide en codones, traduce con el código genético estándar, informa el contenido GC y construye el cuadro de Punnett del cruce con las partes de genotipo y de fenotipo dominante.

- Escalera de doble hélice con peldaños de pares de bases
- Tabla completa de codones estándar, con codones de parada
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada

## Interfaz

![ARA 1621](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutarlo localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1621 demo
./bin/ara1621 analyze exemplo/dna.json
./bin/ara1621 grafico assets/grafico.svg
./bin/ara1621 serve   # http://127.0.0.1:16210
make check
```

Campos de entrada: `dna (A/C/G/T), genotipos parent1 y parent2 como Aa`. CLI accepts `--lang en|pt|es`.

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

## Entrada de ejemplo

See [`exemplo/`](exemplo/) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1621","porta":16210}` |
| GET | `/api/demo` | resumen determinístico de la demo |
| POST | `/api/analyze` | analiza la entrada JSON |

## Pruebas

```bash
make test
make check   # pruebas + diff byte a byte del gráfico + demo + ejemplo
```

## Privacidad

Se ejecuta solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN predeterminado, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Modelo educativo: supone que la entrada es la hebra codificante, usa el código estándar y trata un gen con dominancia completa. La genética real tiene intrones, regulación, ligamiento y ambiente; esto no es una herramienta de diagnóstico o ascendencia y no da consejo médico.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
