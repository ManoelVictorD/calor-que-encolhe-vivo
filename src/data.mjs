// Dados datados com fonte. Recorte honesto: a nota publica dois avisos
// do INMET e o total de estados que saíram, sem lista por estado e sem
// série diária. Nada aqui inventa município, estado ou dia que a fonte
// não publicou; derivado é marcado como derivado, com fórmula.
export const FONTE = Object.freeze({
  titulo: "Alerta vermelho de calor encolheu entre 23 e 27/12/2026",
  fonte: "Instituto Nacional de Meteorologia (INMET), avisos de onda de calor",
  dataPublicacao: "2026-12-27",
  verificadoEm: "2026-12-31",
  validoAte: "2027-01-31",
  url: "https://alertas2.inmet.gov.br/",
});
export const FRESCOR = Object.freeze({
  atualizadoEm: "2026-12-31",
  validoAte: "2027-01-31",
  regra: "Recorte dos avisos de 23 e 27/12/2026. Depois de 31/01/2027 o gate de frescor reprova até novo aviso ser incorporado com fonte e data.",
});
export const AVISOS = Object.freeze([
  Object.freeze({ id: "aviso-23", data: "2026-12-23", rotulo: "Aviso de 23/12/2026",
    municipios: 2257, pessoasMilhoes: 106.4, natureza: "publicado" }),
  Object.freeze({ id: "aviso-27", data: "2026-12-27", rotulo: "Aviso de 27/12/2026",
    municipios: 1940, pessoasMilhoes: 98.2, natureza: "publicado" }),
]);
export const ESTADOS_QUE_SAIRAM = Object.freeze({
  total: 7,
  nomes: null,
  nota: "Sete estados saíram do alerta vermelho entre os avisos. A nota não publica quais são: os nomes entram como não publicado, nunca como lista presumida.",
});
export const LACUNAS = Object.freeze([
  "Lista de municípios por aviso: não publicada neste recorte.",
  "Nomes dos sete estados que saíram: não publicados neste recorte.",
  "Série diária entre 23 e 27/12/2026: não publicada; o painel mostra só os dois avisos, sem interpolar dia nenhum.",
  "Temperatura por município ou estado: não publicada neste recorte.",
]);
export const UFS = Object.freeze([
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS",
  "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC",
  "SP", "SE", "TO",
]);
export const METODOLOGIA = Object.freeze([
  "Municípios e pessoas são os totais publicados em cada aviso, sem soma entre avisos.",
  "Variação absoluta é aviso de 27/12 menos aviso de 23/12; variação percentual divide pela base de 23/12.",
  "Pessoas por município é derivado: pessoas publicadas divididas pelos municípios publicados do mesmo aviso. Não é população real de município nenhum.",
  "Participação que saiu é o módulo da variação dividido pelo total de 23/12; participação que permanece é o total de 27/12 dividido pelo de 23/12.",
  "Ranking ordena as variações derivadas por módulo percentual, com a fórmula ao lado de cada linha.",
  "Mapa é grade de unidades da federação em estado de lacuna declarada, porque a fonte não publica o recorte por estado.",
]);
