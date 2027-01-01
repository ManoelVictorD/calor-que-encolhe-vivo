// contrato-dados.mjs - contrato de dados executavel (A132): qualidade
// de dado dos arquivos publicados em data/ conferida contra a fonte
// unica src/data.mjs. Forma, volume e dominio; qualquer divergencia
// reprova alto no CI, com relatorio linha a linha no stdout.
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { AVISOS, ESTADOS_QUE_SAIRAM, FONTE, FRESCOR, LACUNAS } from "../src/data.mjs";

const DATA_ISO = /^\d{4}-\d{2}-\d{2}$/;

export function validarContrato({ json, csv, modelo }) {
  const problemas = [];
  const ok = (condicao, mensagem) => { if (!condicao) problemas.push(mensagem); };

  // Forma e volume do JSON publicado.
  ok(json && typeof json === "object", "avisos.json: raiz nao e objeto");
  ok(Array.isArray(json?.avisos), "avisos.json: avisos nao e lista");
  ok(json?.avisos?.length === 2, `avisos.json: volume esperado 2 avisos, veio ${json?.avisos?.length}`);
  ok(Array.isArray(json?.lacunas) && json.lacunas.length >= 4,
    "avisos.json: lacunas declaradas abaixo de 4");
  ok(json?.fonte?.fonte === FONTE.fonte, "avisos.json: fonte diverge de src/data.mjs");
  ok(json?.frescor?.validoAte === FRESCOR.validoAte, "avisos.json: frescor diverge de src/data.mjs");
  ok(DATA_ISO.test(json?.frescor?.validoAte || ""), "avisos.json: validoAte fora do formato ISO");
  ok(json?.estadosQueSairam?.total === ESTADOS_QUE_SAIRAM.total,
    "avisos.json: total de estados que sairam diverge da fonte");
  ok(json?.estadosQueSairam?.nomes === null,
    "avisos.json: nomes dos estados devem seguir null (nao publicado, nunca presumido)");

  // Dominio de cada aviso: tipo, faixa e ordem cronologica.
  let dataAnterior = "";
  for (const [i, aviso] of (json?.avisos || []).entries()) {
    const onde = `avisos.json avisos[${i}]`;
    ok(DATA_ISO.test(aviso.data || ""), `${onde}: data fora do formato ISO`);
    ok(aviso.data > dataAnterior, `${onde}: avisos fora de ordem cronologica`);
    dataAnterior = aviso.data || dataAnterior;
    ok(Number.isInteger(aviso.municipios) && aviso.municipios >= 1 && aviso.municipios <= 5570,
      `${onde}: municipios fora do dominio 1..5570 (${aviso.municipios})`);
    ok(typeof aviso.pessoasMilhoes === "number" && aviso.pessoasMilhoes > 0 && aviso.pessoasMilhoes <= 220,
      `${onde}: pessoasMilhoes fora do dominio 0..220 (${aviso.pessoasMilhoes})`);
    ok(aviso.natureza === "publicado", `${onde}: natureza deve ser publicado, veio ${aviso.natureza}`);
    const fonte = AVISOS[i];
    ok(fonte && aviso.municipios === fonte.municipios && aviso.pessoasMilhoes === fonte.pessoasMilhoes,
      `${onde}: valores divergem da fonte unica src/data.mjs`);
  }
  ok(LACUNAS.length >= 4, "src/data.mjs: lacunas declaradas abaixo de 4");

  // Forma, volume e dominio do CSV exportado.
  const linhas = String(csv || "").trimEnd().split("\n");
  ok(linhas[0] === "aviso;data;metrica;valor;unidade;natureza;variacao_absoluta;variacao_percentual;fonte",
    "avisos.csv: cabecalho diverge do contrato");
  ok(linhas.length === 7, `avisos.csv: volume esperado 6 linhas de dado, veio ${linhas.length - 1}`);
  for (const [i, linha] of linhas.slice(1).entries()) {
    const campos = linha.split(";");
    ok(campos.length === 9, `avisos.csv linha ${i + 2}: esperados 9 campos, vieram ${campos.length}`);
    ok(!/^[=+@]/.test(campos[3]?.replaceAll('"', "") || ""),
      `avisos.csv linha ${i + 2}: valor com prefixo de formula de planilha`);
  }
  ok(linhas.some((l) => l.includes('"2257"')) && linhas.some((l) => l.includes('"1940"')),
    "avisos.csv: totais de municipios dos dois avisos ausentes");

  // Modelo de importacao: mesmo cabecalho que o pipeline aceita.
  const modeloLinhas = String(modelo || "").trimEnd().split("\n");
  ok(modeloLinhas[0] === "data;municipios;pessoas_milhoes",
    "modelo-avisos.csv: cabecalho diverge do contrato");
  ok(modeloLinhas.length >= 2, "modelo-avisos.csv: sem linha de exemplo");

  return problemas;
}

function principal() {
  const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
  const ler = (nome) => readFileSync(join(raiz, "data", nome), "utf8");
  const problemas = validarContrato({
    json: JSON.parse(ler("avisos.json")),
    csv: ler("avisos.csv"),
    modelo: ler("modelo-avisos.csv"),
  });
  console.log("Contrato de dados (forma, volume, dominio) sobre data/avisos.json, data/avisos.csv e data/modelo-avisos.csv:");
  if (problemas.length) {
    for (const problema of problemas) console.error(`  REPROVA ${problema}`);
    process.exit(1);
  }
  console.log("  PASSA 2 avisos, 6 linhas de CSV, dominios e fonte unica conferidos.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) principal();
