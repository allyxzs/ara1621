import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and analyze endpoints on 127.0.0.1", async () => {
  const server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as { port: number };
  const base = `http://127.0.0.1:${addr.port}`;
  try {
    const health = await (await fetch(`${base}/api/health`)).json() as any;
    assert.deepEqual(health, { ok: true, agente: "ara1621", porta: 16210 });
    const demo = await (await fetch(`${base}/api/demo`)).json() as any;
    assert.equal(demo.dominant_phenotype_percent, 75);
    const posted = await fetch(`${base}/api/analyze`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ dna: "ATGGCTTAA", parent1: "AA", parent2: "aa" }),
    });
    assert.equal(posted.status, 200);
    assert.equal(((await posted.json()) as any).dominant_phenotype_percent, 100);
    const bad = await fetch(`${base}/api/analyze`, {
      method: "POST", headers: { "content-type": "application/json" }, body: "{" });
    assert.equal(bad.status, 400);
  } finally {
    server.close();
  }
});
