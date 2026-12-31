import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const app = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");

describe("dashboard completo nível hard", () => {
  it("seis visões com narrativa", () => {
    for (const visao of ["geral", "evolucao", "territorio", "distribuicao", "detalhe", "metodologia"]) {
      assert.match(html, new RegExp(`data-visao="${visao}"`));
      assert.match(html, new RegExp(`data-aba="${visao}"`));
    }
  });
  it("filtros cruzados, drill-down, tabela e exportação", () => {
    for (const id of ["filtro-metrica", "filtro-aviso", "filtro-unidade", "busca",
      "exportar-csv", "exportar-json", "exportar-resumo", "tabela-dados", "detalhe"]) {
      assert.match(html, new RegExp(`id="${id}"`));
    }
    assert.match(app, /abrirDetalhe/);
    assert.match(app, /data-ordenar|ordenarPor/);
  });
  it("estados vazio, erro e carregamento declarados", () => {
    assert.match(html, /aria-busy="true"/);
    assert.match(html, /id="filtro-erro"[^>]*role="alert"/);
    assert.match(html, /id="vazio-tabela"/);
  });
});
