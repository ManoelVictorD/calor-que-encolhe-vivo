import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const ler = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");

describe("segurança da página", () => {
  it("CSP fechada, sem innerHTML e sem travessão", () => {
    const html = ler("index.html");
    assert.match(html, /Content-Security-Policy/);
    assert.match(html, /object-src 'none'/);
    assert.ok(!ler("src/app.mjs").includes("innerHTML"));
    for (const f of ["index.html", "styles.css", "src/app.mjs", "src/data.mjs", "src/analytics.mjs"]) {
      assert.ok(!ler(f).includes("\u2014"), f);
    }
  });
  it("identidade própria sem paleta proibida", () => {
    const css = ler("styles.css");
    assert.ok(!css.includes("#0A1628") && !css.includes("#00D4B8") && !css.includes("#FFB020"));
    assert.match(css, /@media \(forced-colors: active\)/);
  });
});
