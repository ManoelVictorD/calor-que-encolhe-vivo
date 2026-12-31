import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FONTE, FRESCOR, LACUNAS } from "../src/data.mjs";

describe("frescor e lacuna", () => {
  it("fonte datada com validade declarada", () => {
    assert.equal(FONTE.dataPublicacao, "2026-12-27");
    assert.equal(FRESCOR.validoAte, "2027-01-31");
    assert.ok(new Date(FRESCOR.validoAte) > new Date(FONTE.dataPublicacao));
  });
  it("lacunas nomeadas, sem lista presumida", () => {
    assert.ok(LACUNAS.some((l) => l.includes("sete estados")));
    const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
    assert.match(html, /não publica quais são/);
  });
});
