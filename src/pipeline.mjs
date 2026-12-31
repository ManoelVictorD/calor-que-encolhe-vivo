// Pipeline de validação e importação: CSV de avisos futuros entra com
// forma fechada, sem presumir número que a fonte não publicou.
export const MAX_BYTES_CSV = 1024 * 1024;
export function analisarCsvAvisos(conteudo) {
  if (typeof conteudo !== "string" || conteudo.trim() === "") {
    return { linhas: [], rejeitadas: [], erro: "CSV vazio" };
  }
  if (conteudo.length > MAX_BYTES_CSV) {
    return { linhas: [], rejeitadas: [], erro: "CSV acima de 1 MB" };
  }
  const [cabecalho, ...corpo] = conteudo.trim().split(/\r?\n/);
  if (cabecalho.trim() !== "data;municipios;pessoas_milhoes") {
    return { linhas: [], rejeitadas: [], erro: "cabeçalho esperado: data;municipios;pessoas_milhoes" };
  }
  const linhas = []; const rejeitadas = [];
  corpo.forEach((linha, indice) => {
    const numero = indice + 2;
    const celulas = linha.split(";").map((c) => c.trim());
    const data = celulas[0] || ""; const municipios = celulas[1] || ""; const pessoas = celulas[2] || "";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) {
      rejeitadas.push({ numero, motivo: "data fora do formato AAAA-MM-DD" }); return;
    }
    const mun = Number(municipios); const pes = Number(String(pessoas).replace(",", "."));
    if (!Number.isInteger(mun) || mun <= 0) {
      rejeitadas.push({ numero, motivo: "municípios precisa ser inteiro positivo" }); return;
    }
    if (!Number.isFinite(pes) || pes <= 0) {
      rejeitadas.push({ numero, motivo: "pessoas_milhoes precisa ser número positivo" }); return;
    }
    linhas.push({ data, municipios: mun, pessoasMilhoes: pes });
  });
  return { linhas, rejeitadas, erro: null };
}
