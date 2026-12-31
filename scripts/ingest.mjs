// ingest.mjs: valida CSV de avisos futuros e grava JSON local.
import { closeSync, fstatSync, openSync, readFileSync, writeFileSync } from "node:fs";
import { MAX_BYTES_CSV, analisarCsvAvisos } from "../src/pipeline.mjs";
const [entrada, saida = "data/avisos-importados.json"] = process.argv.slice(2);
if (!entrada) {
  console.error("Uso: node scripts/ingest.mjs caminho/avisos.csv [saida.json]");
  process.exit(2);
}
const fd = openSync(entrada, "r");
let conteudo;
try {
  if (fstatSync(fd).size > MAX_BYTES_CSV) {
    console.error("Ingestão recusada: arquivo acima do teto de 1 MB.");
    process.exit(1);
  }
  conteudo = readFileSync(fd, "utf8");
} finally { closeSync(fd); }
const { linhas, rejeitadas, erro } = analisarCsvAvisos(conteudo);
if (erro) { console.error(`Ingestão recusada: ${erro}`); process.exit(1); }
writeFileSync(saida, JSON.stringify(linhas, null, 2) + "\n", "utf8");
console.log(`${linhas.length} avisos gravados em ${saida}; ${rejeitadas.length} linhas rejeitadas.`);
for (const r of rejeitadas.slice(0, 20)) console.log(`  linha ${r.numero}: ${r.motivo}`);
