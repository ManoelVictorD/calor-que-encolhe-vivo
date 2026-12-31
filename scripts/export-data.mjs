// export-data.mjs: gera data/ a partir de src/ (fonte única).
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { gerarCsv, gerarResumoTexto, linhasTabela, validarAvisos } from "../src/analytics.mjs";
import { AVISOS, ESTADOS_QUE_SAIRAM, FONTE, FRESCOR, LACUNAS } from "../src/data.mjs";
const problemas = validarAvisos(AVISOS);
if (problemas.length) {
  console.error("Dados inválidos:\n" + problemas.join("\n"));
  process.exit(1);
}
const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(join(raiz, "data"), { recursive: true });
writeFileSync(join(raiz, "data", "avisos.json"),
  JSON.stringify({ fonte: FONTE, frescor: FRESCOR, avisos: AVISOS,
    estadosQueSairam: ESTADOS_QUE_SAIRAM, lacunas: LACUNAS }, null, 2) + "\n", "utf8");
writeFileSync(join(raiz, "data", "avisos.csv"), gerarCsv(linhasTabela()), "utf8");
writeFileSync(join(raiz, "data", "resumo-recorte.txt"), gerarResumoTexto(), "utf8");
writeFileSync(join(raiz, "data", "modelo-avisos.csv"),
  "data;municipios;pessoas_milhoes\n2026-12-27;1940;98,2\n", "utf8");
console.log("data/avisos.json, data/avisos.csv, data/resumo-recorte.txt e data/modelo-avisos.csv gerados.");
