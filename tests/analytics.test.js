import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  formatarNumero, formatarVariacao, gerarCsv, gerarResumoTexto, kpis,
  linhasTabela, metricaPorId, ordenarLinhas, rankingVariacoes,
  validarAvisos, valorDaMetrica, variacao,
} from "../src/analytics.mjs";
import { AVISOS, ESTADOS_QUE_SAIRAM } from "../src/data.mjs";

describe("dashboard do calor", () => {
  it("totais publicados dos dois avisos", () => {
    assert.equal(AVISOS[0].municipios, 2257);
    assert.equal(AVISOS[1].municipios, 1940);
    assert.equal(AVISOS[0].pessoasMilhoes, 106.4);
    assert.equal(AVISOS[1].pessoasMilhoes, 98.2);
    assert.equal(ESTADOS_QUE_SAIRAM.total, 7);
    assert.equal(ESTADOS_QUE_SAIRAM.nomes, null);
  });
  it("variação de municípios e pessoas com percentual", () => {
    const mun = variacao("municipios");
    assert.equal(mun.absoluta, -317);
    assert.ok(Math.abs(mun.percentual + 14.0452) < 0.01);
    const pes = variacao("pessoasMilhoes");
    assert.ok(Math.abs(pes.absoluta + 8.2) < 1e-9);
    assert.ok(Math.abs(pes.percentual + 7.7068) < 0.01);
    assert.ok(Math.abs(mun.permaneceuPct - 85.9548) < 0.01);
  });
  it("pessoas por município é derivado e sobe", () => {
    const dens = variacao("pessoasPorMunicipio");
    assert.ok(dens.absoluta > 3000);
    assert.equal(metricaPorId("pessoasPorMunicipio").natureza, "derivado");
    assert.throws(() => valorDaMetrica(AVISOS[0], "temperatura"), RangeError);
    assert.throws(() => metricaPorId("chuva"), RangeError);
  });
  it("KPIs e ranking ordenado por módulo", () => {
    assert.equal(kpis().length, 3);
    const ranking = rankingVariacoes();
    assert.equal(ranking[0].id, "municipios");
    assert.ok(Math.abs(ranking[0].percentual) >= Math.abs(ranking[1].percentual));
  });
  it("filtros cruzados de métrica, aviso e busca", () => {
    assert.equal(linhasTabela().length, 6);
    assert.equal(linhasTabela({ metrica: "municipios" }).length, 2);
    assert.equal(linhasTabela({ aviso: "aviso-27" }).length, 3);
    assert.equal(linhasTabela({ busca: "derivado" }).length, 2);
    assert.equal(linhasTabela({ busca: "inexistente" }).length, 0);
  });
  it("ordenação por valor e por data", () => {
    const porValor = ordenarLinhas(linhasTabela(), "valor", "desc");
    assert.ok(porValor[0].valor >= porValor[1].valor);
    const porData = ordenarLinhas(linhasTabela(), "data", "asc");
    assert.equal(porData[0].data, "2026-12-23");
  });
  it("formatação pt-BR e CSV seguro exportável", () => {
    assert.equal(formatarNumero(2257, "municipios"), "2.257");
    assert.match(formatarVariacao(variacao("municipios"), "municipios"), /-317/);
    const csv = gerarCsv(linhasTabela({ metrica: "municipios" }));
    assert.match(csv, /aviso;data;metrica/);
    assert.match(csv, /2.257|2257/);
    assert.match(gerarResumoTexto(), /nomes não publicados/);
  });
  it("validação dos avisos reprova recorte quebrado", () => {
    assert.deepEqual(validarAvisos(), []);
    assert.ok(validarAvisos([AVISOS[0]]).length > 0);
    assert.ok(validarAvisos([AVISOS[1], AVISOS[0]]).length > 0);
  });
});

describe("exportação segura", () => {
  it("célula com fórmula é neutralizada no CSV", () => {
    const csv = gerarCsv([{ aviso: "=2+2", data: "2026-12-27", metrica: "Municípios",
      valor: 1940, unidade: "municípios", natureza: "publicado",
      variacaoAbsoluta: -317, variacaoPercentual: -14.05, fonte: "INMET" }]);
    assert.match(csv, /"'=2\+2"/);
  });
});

describe("ramos de formatação e validação", () => {
  it("formata milhões e variação positiva", () => {
    assert.equal(formatarNumero(98.2, "pessoasMilhoes"), "98,2");
    assert.match(formatarVariacao({ absoluta: 10, percentual: 1.5 }, "municipios"), /\+10/);
    assert.equal(formatarNumero(50619.4, "pessoasPorMunicipio"), "50.619");
  });
  it("ordenação textual descendente e filtros padrão", () => {
    const linhas = ordenarLinhas(linhasTabela(), "metrica", "desc");
    assert.ok(linhas[0].metrica >= linhas[1].metrica);
    assert.equal(linhasTabela({}).length, 6);
    assert.equal(linhasTabela({ metrica: "todas", aviso: "todos", busca: "  " }).length, 6);
  });
  it("validação aponta cada defeito", () => {
    const quebrado = [
      { id: "a", data: "23/12/2026", municipios: 0, pessoasMilhoes: -1 },
      { id: "b", data: "2026-12-27", municipios: 10, pessoasMilhoes: 1 },
    ];
    assert.ok(validarAvisos(quebrado).length >= 3);
  });
});
