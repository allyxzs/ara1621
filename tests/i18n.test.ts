import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { I18N, paginaHtml } from "../src/pagina.ts";

const root = new URL("..", import.meta.url);

test("en/pt/es dictionaries share the exact same key set, all non-empty", () => {
  const en = Object.keys(I18N.en).sort();
  assert.deepEqual(Object.keys(I18N.pt).sort(), en);
  assert.deepEqual(Object.keys(I18N.es).sort(), en);
  for (const lang of ["en", "pt", "es"] as const) {
    for (const [k, v] of Object.entries(I18N[lang])) {
      assert.ok(typeof v === "string" && v.trim().length > 0, `${lang}.${k} empty`);
    }
  }
});

test("served HTML embeds dictionaries, selector, EN default, localStorage", () => {
  const html = paginaHtml();
  for (const l of ["en", "pt", "es"]) assert.ok(html.includes(`data-lang="${l}"`));
  assert.ok(html.includes('localStorage.getItem("ara1621-lang")'));
  assert.ok(html.includes('localStorage.setItem("ara1621-lang"'));
  assert.ok(html.includes('<html lang="en">'));
  assert.ok(!/https?:\/\/(?!127\.0\.0\.1)/.test(html), "no external resources/CDN");
});

test("the 3 READMEs exist and link to each other at the top", () => {
  const files = ["README.md", "README.pt-BR.md", "README.es.md"];
  for (const f of files) assert.ok(existsSync(new URL(f, root)), `${f} missing`);
  for (const f of files) {
    const text = readFileSync(new URL(f, root), "utf-8");
    const head = text.slice(0, 1200);
    for (const other of files) {
      if (other !== f) assert.ok(head.includes(other), `${f} must link ${other} at the top`);
    }
    assert.ok(text.includes("assets/demo.gif"), `${f} shows demo.gif`);
    assert.ok(text.includes("127.0.0.1:16210"), `${f} documents the local port`);
  }
});
