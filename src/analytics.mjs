// Analítica pura do dashboard: variação, participação, ranking,
// filtros cruzados, ordenação e exportação. Sem DOM, sem rede.
import { AVISOS, ESTADOS_QUE_SAIRAM, FONTE } from "./data.mjs";

export const METRICAS = Object.freeze([
  { id: "municipios", rotulo: "Municípios em alerta vermelho", unidade: "municípios", natureza: "publicado" },
  { id: "pessoasMilhoes", rotulo: "Pessoas sob o alerta", unidade: "milhões de pessoas", natureza: "publicado" },
  { id: "pessoasPorMunicipio", rotulo: "Pessoas por município (derivado)", unidade: "pessoas por município", natureza: "derivado" },
]);
export function metricaPorId(id) {
  const metrica = METRICAS.find((m) => m.id === id);
  if (!metrica) throw new RangeError(`métrica desconhecida: ${id}`);
  return metrica;
}
export function valorDaMetrica(aviso, metricaId) {
  if (metricaId === "municipios") return aviso.municipios;
  if (metricaId === "pessoasMilhoes") return aviso.pessoasMilhoes;
  if (metricaId === "pessoasPorMunicipio") {
    return (aviso.pessoasMilhoes * 1_000_000) / aviso.municipios;
  }
  throw new RangeError(`métrica desconhecida: ${metricaId}`);
}
export function variacao(metricaId, avisos = AVISOS) {
  const [antes, depois] = avisos;
  const valorAntes = valorDaMetrica(antes, metricaId);
  const valorDepois = valorDaMetrica(depois, metricaId);
  const absoluta = valorDepois - valorAntes;
  const percentual = (absoluta / valorAntes) * 100;
  return { metrica: metricaPorId(metricaId), antes: valorAntes, depois: valorDepois,
    absoluta, percentual, permaneceuPct: (valorDepois / valorAntes) * 100,
    saiuPct: Math.abs(percentual) };
}
export function kpis() {
  return METRICAS.map((m) => ({ ...variacao(m.id), id: m.id }));
}
export function rankingVariacoes() {
  return kpis()
    .map((k) => ({ id: k.id, rotulo: k.metrica.rotulo, percentual: k.percentual,
      absoluta: k.absoluta, unidade: k.metrica.unidade, natureza: k.metrica.natureza }))
    .sort((a, b) => Math.abs(b.percentual) - Math.abs(a.percentual));
}
export function linhasTabela(filtro = {}) {
  const metricaId = filtro.metrica && filtro.metrica !== "todas" ? filtro.metrica : null;
  const avisoId = filtro.aviso && filtro.aviso !== "todos" ? filtro.aviso : null;
  const busca = String(filtro.busca ?? "").trim().toLowerCase();
  const linhas = [];
  for (const aviso of AVISOS) {
    if (avisoId && aviso.id !== avisoId) continue;
    for (const metrica of METRICAS) {
      if (metricaId && metrica.id !== metricaId) continue;
      const v = variacao(metrica.id);
      linhas.push({
        aviso: aviso.rotulo, data: aviso.data, metrica: metrica.rotulo,
        metricaId: metrica.id, valor: valorDaMetrica(aviso, metrica.id),
        unidade: metrica.unidade, natureza: metrica.natureza,
        variacaoAbsoluta: v.absoluta, variacaoPercentual: v.percentual,
        fonte: `${FONTE.fonte}, ${aviso.data}`,
      });
    }
  }
  const filtradas = busca
    ? linhas.filter((l) => `${l.aviso} ${l.metrica} ${l.natureza}`.toLowerCase().includes(busca))
    : linhas;
  return ordenarLinhas(filtradas, filtro.ordenarPor ?? "data", filtro.direcao ?? "asc");
}
export function ordenarLinhas(linhas, campo, direcao = "asc") {
  const sinal = direcao === "desc" ? -1 : 1;
  return [...linhas].sort((a, b) => {
    const va = a[campo]; const vb = b[campo];
    if (typeof va === "number" && typeof vb === "number") return (va - vb) * sinal;
    return String(va).localeCompare(String(vb), "pt-BR") * sinal;
  });
}
export function formatarNumero(valor, metricaId) {
  if (metricaId === "municipios") return Math.round(valor).toLocaleString("pt-BR");
  if (metricaId === "pessoasMilhoes") return valor.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return Math.round(valor).toLocaleString("pt-BR");
}
export function formatarVariacao(v, metricaId) {
  const sinal = v.absoluta > 0 ? "+" : "";
  return `${sinal}${formatarNumero(v.absoluta, metricaId)} (${sinal}${v.percentual.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%)`;
}
function csvSeguro(valor) {
  const texto = String(valor ?? "");
  const protegido = /^[=+\-@]/.test(texto) ? `'${texto}` : texto;
  return `"${protegido.replaceAll('"', '""')}"`;
}
export function gerarCsv(linhas) {
  const cabecalho = ["aviso", "data", "metrica", "valor", "unidade", "natureza",
    "variacao_absoluta", "variacao_percentual", "fonte"];
  const corpo = linhas.map((l) => [l.aviso, l.data, l.metrica,
    String(l.valor).replace(".", ","), l.unidade, l.natureza,
    String(l.variacaoAbsoluta).replace(".", ","),
    l.variacaoPercentual.toFixed(2).replace(".", ","), l.fonte].map(csvSeguro).join(";"));
  return [cabecalho.join(";"), ...corpo].join("\n") + "\n";
}
export function gerarResumoTexto() {
  const mun = variacao("municipios");
  const pes = variacao("pessoasMilhoes");
  return [
    "Calor que Encolhe Vivo: resumo do recorte",
    `Fonte: ${FONTE.fonte}, aviso de ${FONTE.dataPublicacao}.`,
    `Municípios: ${formatarNumero(mun.antes, "municipios")} em 23/12/2026 para ${formatarNumero(mun.depois, "municipios")} em 27/12/2026, variação ${formatarVariacao(mun, "municipios")}.`,
    `Pessoas: ${formatarNumero(pes.antes, "pessoasMilhoes")} milhões para ${formatarNumero(pes.depois, "pessoasMilhoes")} milhões, variação ${formatarVariacao(pes, "pessoasMilhoes")}.`,
    `Estados que saíram: ${ESTADOS_QUE_SAIRAM.total}, nomes não publicados neste recorte.`,
  ].join("\n") + "\n";
}
export function validarAvisos(avisos = AVISOS) {
  const problemas = [];
  if (avisos.length !== 2) problemas.push("recorte precisa de exatamente dois avisos publicados");
  for (const aviso of avisos) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(aviso.data)) problemas.push(`data inválida em ${aviso.id}`);
    if (!(aviso.municipios > 0)) problemas.push(`municípios inválidos em ${aviso.id}`);
    if (!(aviso.pessoasMilhoes > 0)) problemas.push(`pessoas inválidas em ${aviso.id}`);
  }
  if (avisos[0] && avisos[1] && avisos[0].data >= avisos[1].data) {
    problemas.push("avisos fora de ordem cronológica");
  }
  return problemas;
}
