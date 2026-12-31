import {
  METRICAS, formatarNumero, formatarVariacao, gerarCsv, gerarResumoTexto,
  kpis, linhasTabela, metricaPorId, rankingVariacoes, valorDaMetrica, variacao,
} from "./analytics.mjs";
import { AVISOS, ESTADOS_QUE_SAIRAM, FONTE, FRESCOR, LACUNAS, METODOLOGIA, UFS } from "./data.mjs";

const $ = (id) => /** @type {any} */ (document.getElementById(id));
const estado = { metrica: "todas", aviso: "todos", unidade: "absoluta",
  busca: "", ordenarPor: "data", direcao: "asc", detalhe: "municipios" };
function el(tag, texto, classe) {
  const node = document.createElement(tag);
  if (texto !== undefined) node.textContent = texto;
  if (classe) node.className = classe;
  return node;
}
function baixar(nome, conteudo, tipo) {
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  const a = document.createElement("a");
  a.href = url; a.download = nome; a.click();
  URL.revokeObjectURL(url);
}
function metricasVisiveis() {
  return estado.metrica === "todas" ? METRICAS : [metricaPorId(estado.metrica)];
}
function leituraVariacao(v, metricaId) {
  if (estado.unidade === "percentual") {
    const sinal = v.percentual > 0 ? "+" : "";
    return `${sinal}${v.percentual.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}% no recorte`;
  }
  if (estado.unidade === "participacao") {
    return `${v.permaneceuPct.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}% do total de 23/12 permanece`;
  }
  return `${formatarVariacao(v, metricaId)} no recorte`;
}
function renderizarKpis() {
  const caixa = $("kpis");
  caixa.replaceChildren();
  for (const kpi of kpis()) {
    if (estado.metrica !== "todas" && estado.metrica !== kpi.id) continue;
    const cartao = el("button", undefined, "kpi");
    cartao.type = "button";
    cartao.dataset.metrica = kpi.id;
    cartao.append(
      el("span", kpi.metrica.rotulo, "kpi-rotulo"),
      el("strong", `${formatarNumero(kpi.depois, kpi.id)}`, "kpi-valor"),
      el("span", `${kpi.metrica.unidade} em 27/12/2026`, "kpi-unidade"),
      el("span", `Era ${formatarNumero(kpi.antes, kpi.id)} em 23/12/2026. ${leituraVariacao(kpi, kpi.id)}.`, "kpi-contexto"),
      el("span", kpi.metrica.natureza === "derivado" ? "Derivado com fórmula declarada" : "Publicado no aviso", "kpi-natureza"),
    );
    cartao.addEventListener("click", () => abrirDetalhe(kpi.id));
    caixa.append(cartao);
  }
  const estados = el("article", undefined, "kpi kpi-estados");
  estados.append(
    el("span", "Estados que saíram do alerta", "kpi-rotulo"),
    el("strong", String(ESTADOS_QUE_SAIRAM.total), "kpi-valor"),
    el("span", "estados entre os avisos", "kpi-unidade"),
    el("span", ESTADOS_QUE_SAIRAM.nota, "kpi-contexto"),
  );
  caixa.append(estados);
}
function barraSvg(metrica) {
  const v = variacao(metrica.id);
  const maximo = Math.max(v.antes, v.depois);
  const larguraAntes = Math.max(4, (v.antes / maximo) * 100);
  const larguraDepois = Math.max(4, (v.depois / maximo) * 100);
  const bloco = el("div", undefined, "barra-bloco");
  const botao = el("button", undefined, "barra-botao");
  botao.type = "button";
  botao.setAttribute("aria-label", `Abrir detalhe de ${metrica.rotulo}`);
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 100 22");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", `${metrica.rotulo}: barras de 23 e 27 de dezembro de 2026`);
  const mk = (y, largura, classe) => {
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", "0"); rect.setAttribute("y", String(y));
    rect.setAttribute("width", String(largura)); rect.setAttribute("height", "8");
    rect.setAttribute("class", classe);
    return rect;
  };
  svg.append(mk(1, larguraAntes, "barra-antes"), mk(12, larguraDepois, "barra-depois"));
  botao.append(svg);
  botao.addEventListener("click", () => abrirDetalhe(metrica.id));
  bloco.append(
    el("h4", metrica.rotulo), botao,
    el("p", `23/12: ${formatarNumero(v.antes, metrica.id)} ${metrica.unidade}. 27/12: ${formatarNumero(v.depois, metrica.id)}. ${leituraVariacao(v, metrica.id)}.`),
  );
  return bloco;
}
function renderizarBarras() {
  const caixa = $("grafico-barras");
  caixa.replaceChildren();
  for (const metrica of metricasVisiveis()) caixa.append(barraSvg(metrica));
}
function renderizarLeitura() {
  const mun = variacao("municipios");
  const pes = variacao("pessoasMilhoes");
  const dens = variacao("pessoasPorMunicipio");
  const lista = $("leitura-executiva");
  lista.replaceChildren(
    el("li", `Municípios encolheram mais rápido que pessoas: ${formatarVariacao(mun, "municipios")} contra ${formatarVariacao(pes, "pessoasMilhoes")}.`),
    el("li", `Por isso a média derivada de pessoas por município subiu ${formatarVariacao(dens, "pessoasPorMunicipio")}: o alerta saiu de onde havia menos gente por município, ou a conta é só efeito da média. O painel declara a fórmula e não transforma média em população real.`),
    el("li", `${ESTADOS_QUE_SAIRAM.total} estados saíram, sem nomes publicados neste recorte. Qualquer lista de estados aqui seria invenção.`),
    el("li", "Encolher não é acabar: 1.940 municípios e 98,2 milhões de pessoas seguem sob alerta vermelho no aviso de 27/12/2026."),
  );
}
function renderizarLinha() {
  const caixa = $("grafico-linha");
  caixa.replaceChildren();
  for (const metrica of metricasVisiveis()) {
    const v = variacao(metrica.id);
    const maximo = Math.max(v.antes, v.depois) * 1.08;
    const yAntes = 88 - (v.antes / maximo) * 76;
    const yDepois = 88 - (v.depois / maximo) * 76;
    const bloco = el("div", undefined, "linha-bloco");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 100 96");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", `${metrica.rotulo}: ${formatarNumero(v.antes, metrica.id)} em 23/12 para ${formatarNumero(v.depois, metrica.id)} em 27/12`);
    const linha = document.createElementNS("http://www.w3.org/2000/svg", "line");
    linha.setAttribute("x1", "14"); linha.setAttribute("y1", String(yAntes));
    linha.setAttribute("x2", "86"); linha.setAttribute("y2", String(yDepois));
    linha.setAttribute("class", "linha-serie");
    svg.append(linha);
    for (const [x, y] of [[14, yAntes], [86, yDepois]]) {
      const ponto = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      ponto.setAttribute("cx", String(x)); ponto.setAttribute("cy", String(y));
      ponto.setAttribute("r", "3.4"); ponto.setAttribute("class", "linha-ponto");
      svg.append(ponto);
    }
    bloco.append(el("h4", metrica.rotulo), svg,
      el("p", `23/12/2026: ${formatarNumero(v.antes, metrica.id)}. 27/12/2026: ${formatarNumero(v.depois, metrica.id)}. ${leituraVariacao(v, metrica.id)}.`));
    caixa.append(bloco);
  }
  const cascata = $("cascata");
  cascata.replaceChildren(el("h3", "Cascata da variação"));
  for (const metrica of metricasVisiveis()) {
    const v = variacao(metrica.id);
    cascata.append(el("p",
      `${metrica.rotulo}: começa em ${formatarNumero(v.antes, metrica.id)}, varia ${formatarVariacao(v, metrica.id)} e termina em ${formatarNumero(v.depois, metrica.id)} ${metrica.unidade}.`,
      "cascata-linha"));
  }
}
function renderizarTerritorio() {
  const grade = $("mapa-grade");
  grade.replaceChildren();
  for (const uf of UFS) {
    const celula = el("span", uf, "uf-lacuna");
    celula.title = `${uf}: recorte por estado não publicado nesta nota`;
    grade.append(celula);
  }
  const caixa = $("estados-sairam");
  caixa.replaceChildren(
    el("h3", `${ESTADOS_QUE_SAIRAM.total} estados saíram, nomes não publicados`),
    el("p", ESTADOS_QUE_SAIRAM.nota),
    el("p", "Quando o INMET publicar a lista por estado com data, esta visão troca a lacuna por mapa de verdade, sem mudar a história dos dois avisos."),
  );
}
function renderizarDistribuicao() {
  const caixa = $("distribuicao");
  caixa.replaceChildren();
  for (const metrica of metricasVisiveis()) {
    const v = variacao(metrica.id);
    const bloco = el("div", undefined, "distribuicao-bloco");
    const trilho = el("div", undefined, "distribuicao-trilho");
    const permanece = el("span", undefined, "distribuicao-permanece");
    permanece.style.width = `${Math.min(100, v.permaneceuPct)}%`;
    const saiu = el("span", undefined, "distribuicao-saiu");
    saiu.style.width = `${Math.min(100, v.saiuPct)}%`;
    trilho.append(permanece, saiu);
    bloco.append(el("h4", metrica.rotulo), trilho,
      el("p", `Permanece ${v.permaneceuPct.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}% do total de 23/12; saiu ${v.saiuPct.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}%.`));
    caixa.append(bloco);
  }
  const ranking = $("ranking");
  ranking.replaceChildren();
  for (const item of rankingVariacoes()) {
    const li = el("li", `${item.rotulo}: ${item.percentual.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}% (${item.natureza}).`);
    const botao = el("button", "Detalhe", "secundario pequeno");
    botao.type = "button";
    botao.addEventListener("click", () => abrirDetalhe(item.id));
    li.append(" ", botao);
    ranking.append(li);
  }
}
function abrirDetalhe(metricaId) {
  estado.detalhe = metricaId;
  renderizarDetalhe();
  ativarAba("detalhe");
}
function renderizarDetalhe() {
  const metrica = metricaPorId(estado.detalhe);
  const v = variacao(metrica.id);
  const caixa = $("detalhe");
  caixa.replaceChildren(
    el("h3", `Detalhe: ${metrica.rotulo}`),
    el("p", `23/12/2026: ${formatarNumero(v.antes, metrica.id)} ${metrica.unidade}. 27/12/2026: ${formatarNumero(v.depois, metrica.id)} ${metrica.unidade}.`),
    el("p", `Variação: ${formatarVariacao(v, metrica.id)}. Permanece ${v.permaneceuPct.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}% do total inicial.`),
    el("p", metrica.natureza === "derivado"
      ? "Natureza derivada: pessoas publicadas divididas pelos municípios publicados do mesmo aviso. Não é população real de município nenhum."
      : `Natureza publicada: total do aviso do INMET, fonte de ${FONTE.dataPublicacao}.`),
  );
}
function linhasAtuais() {
  return linhasTabela({ metrica: estado.metrica, aviso: estado.aviso,
    busca: estado.busca, ordenarPor: estado.ordenarPor, direcao: estado.direcao });
}
function renderizarTabela() {
  const linhas = linhasAtuais();
  const corpo = $("tabela-corpo");
  corpo.replaceChildren();
  for (const linha of linhas) {
    const tr = document.createElement("tr");
    tr.tabIndex = 0;
    tr.setAttribute("aria-label", `Detalhe de ${linha.metrica}`);
    const v = variacao(linha.metricaId);
    tr.append(
      el("td", linha.aviso), el("td", linha.metrica),
      el("td", `${formatarNumero(linha.valor, linha.metricaId)} ${linha.unidade}`),
      el("td", linha.natureza), el("td", formatarVariacao(v, linha.metricaId)),
      el("td", linha.fonte),
    );
    tr.addEventListener("click", () => abrirDetalhe(linha.metricaId));
    tr.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter") abrirDetalhe(linha.metricaId);
    });
    corpo.append(tr);
  }
  $("vazio-tabela").hidden = linhas.length > 0;
  return linhas;
}
function renderizarMetodologia() {
  const caixa = $("metodologia");
  caixa.replaceChildren(el("h3", "Como cada número nasce"));
  const lista = el("ul");
  for (const item of METODOLOGIA) lista.append(el("li", item));
  caixa.append(lista);
  const lacunas = $("lacunas");
  lacunas.replaceChildren();
  for (const item of LACUNAS) lacunas.append(el("li", item));
  $("qualidade").replaceChildren(
    el("p", `Fonte: ${FONTE.fonte}, aviso de ${FONTE.dataPublicacao}. Verificado em ${FONTE.verificadoEm}.`),
    el("p", `Frescor: atualizado em ${FRESCOR.atualizadoEm}, válido até ${FRESCOR.validoAte}. ${FRESCOR.regra}`),
    el("p", "Qualidade: dois avisos publicados, nenhuma interpolação, derivado marcado com fórmula e lacuna declarada onde a fonte cala."),
  );
}
function renderizarTermometro() {
  const aviso = estado.aviso === "aviso-23" ? AVISOS[0] : AVISOS[1];
  $("termometro-valor").textContent = formatarNumero(aviso.municipios, "municipios");
  $("mercurio").style.height = `${(aviso.municipios / AVISOS[0].municipios) * 100}%`;
}
function renderizar() {
  try {
    renderizarKpis(); renderizarBarras(); renderizarLeitura(); renderizarLinha();
    renderizarTerritorio(); renderizarDistribuicao(); renderizarDetalhe();
    const linhas = renderizarTabela(); renderizarMetodologia(); renderizarTermometro();
    $("filtro-erro").hidden = true;
    const estadoEl = $("estado");
    estadoEl.textContent = `Painel atualizado: ${linhas.length} linha(s) na tabela com os filtros atuais.`;
    estadoEl.setAttribute("aria-busy", "false");
  } catch (erro) {
    const caixaErro = $("filtro-erro");
    caixaErro.hidden = false;
    caixaErro.textContent = `Erro ao montar o painel: ${erro.message}. Volte os filtros para todas as métricas e os dois avisos.`;
  }
}
function ativarAba(nome) {
  for (const botao of document.querySelectorAll("[data-aba]")) {
    botao.setAttribute("aria-pressed", String(/** @type {HTMLElement} */ (botao).dataset.aba === nome));
  }
  for (const secao of document.querySelectorAll("[data-visao]")) {
    /** @type {HTMLElement} */ (secao).hidden = /** @type {HTMLElement} */ (secao).dataset.visao !== nome;
  }
}
for (const botao of document.querySelectorAll("[data-aba]")) {
  botao.addEventListener("click", () => ativarAba(/** @type {HTMLElement} */ (botao).dataset.aba));
}
$("filtro-metrica").addEventListener("change", (e) => { estado.metrica = /** @type {HTMLInputElement} */ (e.target).value; renderizar(); });
$("filtro-aviso").addEventListener("change", (e) => { estado.aviso = /** @type {HTMLInputElement} */ (e.target).value; renderizar(); });
$("filtro-unidade").addEventListener("change", (e) => { estado.unidade = /** @type {HTMLInputElement} */ (e.target).value; renderizar(); });
$("busca").addEventListener("input", (e) => { estado.busca = /** @type {HTMLInputElement} */ (e.target).value; renderizarTabela(); });
for (const botao of document.querySelectorAll("[data-ordenar]")) {
  botao.addEventListener("click", () => {
    const campo = /** @type {HTMLElement} */ (botao).dataset.ordenar;
    if (estado.ordenarPor === campo) estado.direcao = estado.direcao === "asc" ? "desc" : "asc";
    else { estado.ordenarPor = campo; estado.direcao = "asc"; }
    renderizarTabela();
  });
}
$("exportar-csv").addEventListener("click", () => baixar("calor-que-encolhe-vivo.csv", gerarCsv(linhasAtuais()), "text/csv;charset=utf-8"));
$("exportar-json").addEventListener("click", () => baixar("calor-que-encolhe-vivo.json", JSON.stringify(linhasAtuais(), null, 2) + "\n", "application/json"));
$("exportar-resumo").addEventListener("click", () => baixar("calor-que-encolhe-vivo-resumo.txt", gerarResumoTexto(), "text/plain;charset=utf-8"));
renderizar();
