import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { analisarCsvAvisos } from "../src/pipeline.mjs";

describe("pipeline de avisos", () => {
  it("CSV válido entra com forma fechada", () => {
    const r = analisarCsvAvisos("data;municipios;pessoas_milhoes\n2026-12-27;1940;98,2\n");
    assert.equal(r.erro, null);
    assert.deepEqual(r.linhas, [{ data: "2026-12-27", municipios: 1940, pessoasMilhoes: 98.2 }]);
  });
  it("cabeçalho errado e linha quebrada falham alto", () => {
    assert.match(analisarCsvAvisos("x;y\n1;2").erro, /cabeçalho/);
    const r = analisarCsvAvisos("data;municipios;pessoas_milhoes\n27/12/2026;-1;0\n");
    assert.equal(r.linhas.length, 0);
    assert.equal(r.rejeitadas.length, 1);
    assert.match(analisarCsvAvisos("").erro, /vazio/);
  });
});

describe("pipeline: ramos de rejeição", () => {
  it("municípios e pessoas inválidos são rejeitados por linha", () => {
    const r = analisarCsvAvisos([
      "data;municipios;pessoas_milhoes",
      "2026-12-27;abc;98,2",
      "2026-12-27;1940;xyz",
      "2026-12-27;1940;-1",
    ].join("\n"));
    assert.equal(r.linhas.length, 0);
    assert.equal(r.rejeitadas.length, 3);
  });
  it("CSV acima do teto é recusado", () => {
    assert.match(analisarCsvAvisos("x".repeat(1024 * 1024 + 1)).erro, /1 MB/);
  });
});

describe("pipeline: entradas limite", () => {
  it("não texto e espaços são recusados", () => {
    assert.match(analisarCsvAvisos(null).erro, /vazio/);
    assert.match(analisarCsvAvisos("   ").erro, /vazio/);
  });
});

describe("pipeline: célula ausente", () => {
  it("linha curta é rejeitada sem quebrar", () => {
    const r = analisarCsvAvisos("data;municipios;pessoas_milhoes\n2026-12-27;1940\n");
    assert.equal(r.rejeitadas.length, 1);
  });
});
