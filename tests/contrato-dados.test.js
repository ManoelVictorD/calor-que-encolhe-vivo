import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validarContrato } from "../scripts/contrato-dados.mjs";

const ler = (nome) => readFileSync(new URL(`../data/${nome}`, import.meta.url), "utf8");
const valido = () => ({
  json: JSON.parse(ler("avisos.json")),
  csv: ler("avisos.csv"),
  modelo: ler("modelo-avisos.csv"),
});

describe("contrato de dados publicado em data/", () => {
  it("arquivos atuais cumprem forma, volume e dominio", () => {
    assert.deepEqual(validarContrato(valido()), []);
  });

  it("reprova municipio fora do dominio e nome de estado presumido", () => {
    const adulterado = valido();
    adulterado.json.avisos[0].municipios = 99999;
    adulterado.json.estadosQueSairam.nomes = ["SP"];
    const problemas = validarContrato(adulterado);
    assert.ok(problemas.some((p) => p.includes("dominio 1..5570")));
    assert.ok(problemas.some((p) => p.includes("nomes")));
  });

  it("reprova volume errado e cabecalho de CSV divergente", () => {
    const curto = valido();
    curto.json.avisos = curto.json.avisos.slice(0, 1);
    curto.csv = "outro;cabecalho\n1;2\n";
    const problemas = validarContrato(curto);
    assert.ok(problemas.some((p) => p.includes("volume esperado 2")));
    assert.ok(problemas.some((p) => p.includes("cabecalho")));
  });
});
