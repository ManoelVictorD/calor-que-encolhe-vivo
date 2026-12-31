import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { linhasTabela, ordenarLinhas } from "../src/analytics.mjs";
import { analisarCsvAvisos } from "../src/pipeline.mjs";

describe("fuzz determinístico", () => {
  it("filtros hostis não quebram a tabela", () => {
    let semente = 20261231;
    const rnd = () => { semente = (semente * 1103515245 + 12345) % 2147483648; return semente / 2147483648; };
    const metricas = ["todas", "municipios", "pessoasMilhoes", "pessoasPorMunicipio"];
    for (let i = 0; i < 2000; i += 1) {
      const linhas = linhasTabela({
        metrica: metricas[Math.floor(rnd() * metricas.length)],
        aviso: ["todos", "aviso-23", "aviso-27"][Math.floor(rnd() * 3)],
        busca: ["", "municípios", "derivado", "xyz", "=formula"][Math.floor(rnd() * 5)],
        ordenarPor: ["data", "valor", "metrica"][Math.floor(rnd() * 3)],
        direcao: rnd() > 0.5 ? "asc" : "desc",
      });
      assert.ok(Array.isArray(linhas));
      assert.ok(linhas.every((l) => Number.isFinite(l.valor)));
    }
    assert.ok(Array.isArray(ordenarLinhas([], "valor")));
  });
  it("CSV hostil não quebra o pipeline", () => {
    for (const entrada of ["", ";;;", "data;municipios;pessoas_milhoes\n;;", "\u0000\u0001"]) {
      const r = analisarCsvAvisos(entrada);
      assert.ok(Array.isArray(r.linhas));
    }
  });
});
