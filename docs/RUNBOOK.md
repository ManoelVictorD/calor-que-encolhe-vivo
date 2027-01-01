# Calor que Encolhe Vivo: operação do recorte de dois avisos

## O recorte que está no ar

Dois avisos do INMET e nada além deles: 2.257 municípios e 106,4
milhões de pessoas em 23/12/2026, 1.940 municípios e 98,2 milhões em
27/12/2026, sete estados que saíram sem nomes publicados. A fonte
única é `src/data.mjs`; `data/avisos.json`, `data/avisos.csv` e
`data/resumo-recorte.txt` são gerados dela por
`npm run export-data` e nunca editados à mão. Recorte válido até
31/01/2027, com gate de frescor reprovando ao vencer.

## Quando um terceiro aviso chegar

Aviso novo não entra como remendo: ele muda a história de dois pontos
para três, e série, cascata, ranking e metodologia precisam ser
relidos juntos. O caminho é editar `AVISOS`, `FONTE`, `FRESCOR` e
`LACUNAS` em `src/data.mjs`, rodar `npm run export-data`, depois
`npm run contrato-dados` para o contrato conferir forma, volume e
domínio dos arquivos gerados, e `npm test` para a suíte inteira. Se o
aviso novo publicar nomes de estado, `ESTADOS_QUE_SAIRAM.nomes` deixa
de ser null só com a lista conferida na fonte; presumir nome continua
proibido. A subida é o Pages a partir da main, com o CI verde no HEAD.

## Saúde: três relógios diferentes

O uptime horário de `.github/workflows/uptime.yml` abre issue se o
site cair. O frescor é o segundo relógio: depois de 31/01/2027 o
recorte não pode se apresentar como atual, e o gate reprova até novo
aviso ser incorporado com fonte e data. O terceiro é o contrato de
dados no CI, `scripts/contrato-dados.mjs`, que reprova se o JSON
publicado divergir da fonte única ou sair do domínio. Saúde manual:
abrir https://manoelvictord.github.io/calor-que-encolhe-vivo/ e ler os
KPIs de municípios e pessoas nos dois avisos, com a variação de -317
municípios e -14,05% visível e a lacuna dos estados nomeada.

## Diagnóstico dos defeitos prováveis

Gráfico ligando dia que a fonte não publicou: procure interpolação em
`src/analytics.mjs`, porque a evolução só pode ligar os dois pontos
declarados. Média lida como população de cidade: confira o rótulo de
derivado e a fórmula ao lado do número. CSV importado pelo visitante
rejeitado: o pipeline de `src/pipeline.mjs` tem teto de 1 MB e rejeita
por linha com motivo; modelo aceito é `data/modelo-avisos.csv`.
Contrato reprovando no CI com mensagem de domínio: o arquivo em
`data/` foi editado à mão ou a fonte mudou sem exportar; regenere com
`npm run export-data` e confira o diff antes de empurrar.

## Rollback do recorte

Se um aviso for incorporado errado, rollback é reverter o commit na
main, regenerar `data/` da fonte revertida e republicar pelo Pages;
não há banco nem sessão para desfazer. Como o painel é citado por quem
decide rotina e trabalho ao ar livre, a volta vem com nota de correção
no `CHANGELOG.md` dizendo qual total estava errado e por quanto tempo
ficou no ar. Nunca corrija total publicado editando só o CSV: a fonte
única manda, e o contrato existe para pegar exatamente esse atalho.

## Escalação

Bug e dúvida pelos templates de issue. Vulnerabilidade pelo Private
Vulnerability Reporting ou pelo contato em `.well-known/security.txt`,
com confirmação alvo em até 7 dias, conforme `SECURITY.md`. Quem decide
incorporar aviso novo, encerrar o recorte ou aposentar o painel é o
mantenedor, dono do repositório. Sem ele, o estado seguro é o recorte
datado com lacunas visíveis e o aviso de que ele não substitui o INMET
nem a Defesa Civil.
