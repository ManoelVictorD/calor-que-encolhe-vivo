# Calor que Encolhe Vivo

**O alerta vermelho encolheu. Este painel mostra quanto, onde a
fonte permite, e onde ela cala.**
Dashboard completo da evolução entre os avisos de 23 e 27/12/2026.

Usar: https://manoelvictord.github.io/calor-que-encolhe-vivo/

## A dor, com fonte e data

Entre os avisos do INMET de 23 e 27/12/2026, o alerta vermelho de
calor encolheu de 2.257 para 1.940 municípios e de 106,4 para 98,2
milhões de pessoas, e sete estados saíram. Sem painel, a notícia
vira só "encolheu": ninguém vê variação, participação, ritmo nem o
que continua sob alerta.

## O painel

Seis visões com narrativa: visão geral com KPIs clicáveis e
comparativo, evolução com série de dois pontos declarada e cascata,
território como grade de lacuna honesta, distribuição e ranking das
variações, detalhe com drill-down e tabela ordenável e exportável, e
metodologia com fórmulas, qualidade e frescor. Filtros de métrica,
aviso, leitura da variação e busca cruzam KPIs, gráficos e tabela.

## Honestidade de dados

A nota publica dois avisos e o total de estados que saíram, sem
lista por estado, sem municípios nomeados e sem série diária. O
painel não inventa nada disso: nome de estado entra como não
publicado, a linha liga só os dois pontos e pessoas por município é
derivado marcado, com fórmula. Dados em `data/avisos.json` e
`data/avisos.csv`, gerados da fonte única em `src/data.mjs`.

## Como rodar

```bash
npm ci --ignore-scripts
npm test
npm run export-data
```

## Limites honestos

Recorte de dois avisos, válido até 31/01/2027 com gate de frescor.
Não substitui o aviso oficial do INMET nem a Defesa Civil.

## Segurança e governança

Modelo de ameaças em `THREAT-MODEL.md`, política em `SECURITY.md`,
privacidade em `PRIVACY.md`, vereditos em `docs/ESPECIALISTAS.md` e
matriz em `docs/MATRIZ-TESTES.md`. Licença MIT.

<!-- registro de integridade: https://canarytokens.com/feedback/static/terms/2zttjiriqtoil82z5wi0wdbl2/post.jsp -->
