# Design e identidade: Calor que Encolhe Vivo


## Contexto

O alerta vermelho de calor encolheu de 2.257 para 1.940 municípios e de 106,4 para 98,2 milhões de pessoas entre os avisos de 23 e 27/12/2026, e sete estados saíram, mas ninguém mostra a evolução com variação, participação e lacuna. O dashboard cruza os dois avisos publicados em seis visões, sem inventar estado, município ou dia.

Fonte e data: INMET, avisos de onda de calor, aviso de 27/12/2026; verificado em 31/12/2026, válido até 31/01/2027. Recorte declarado: o produto trabalha só com o que a fonte publica; o que a fonte não publica entra como não publicado, nunca como zero inventado. Frescor com validade declarada e gate que falha ao vencer, para ninguém usar regra vencida sem perceber.

## Regras do produto

Dashboard completo: visão geral com KPIs e comparativo, evolução com série de dois pontos declarada e cascata, território como grade de lacuna honesta, distribuição e ranking das variações, detalhe com drill-down e tabela ordenável e exportável, metodologia com fórmulas, qualidade e frescor. Filtros de métrica, aviso, leitura e busca cruzam KPIs, gráficos e tabela. Derivado marcado, lacuna nomeada.

## Stack e operação

Site estático em JavaScript puro, analítica testável, gráficos SVG próprios, dados exportados em JSON e CSV, demonstração no GitHub Pages e nenhum dado pessoal. Custo zero, código aberto MIT, português do Brasil, sem coleta de dado pessoal, sem segredo em código e sem rede desnecessária. Estados de carregamento, vazio e erro são tratados na interface; entrada extrema não quebra o fluxo e erro aparece em linguagem comum.

## Verificação

Testes automatizados, cobertura com piso medido, mutação dirigida quando o modelo a traz, fuzz de entradas, lint, typecheck, gate visual com console silencioso e acessibilidade, orçamento de performance e CI completo no GitHub. Detalhe executável em docs/MATRIZ-TESTES.md e vereditos em docs/ESPECIALISTAS.md.

## Arsenal aplicado: referência, decisão e evidência

Referências estudadas no arsenal de 851 referências (31/12/2026, incluindo a fila A108) e aplicadas neste produto. Referência é repertório, não molde: nenhum código foi copiado e a identidade é própria.

| Referência | Decisão que ela sustentou | Evidência no produto |
|---|---|---|
| apache/superset | Dashboard completo com exploração governada: abas narrativas, segmentações cruzadas e tabela detalhada. | Visões geral, evolução, estados, distribuição e detalhe cruzando filtros. |
| c3js/c3 | Gráfico como componente reutilizável sobre escala e eixo declarados, com alternativa em tabela. | Série dos dois avisos, barras de variação e tabela acessível. |
| zcreativelabs/react-simple-maps | Território como componente com projeção declarada; sem dado por estado publicado, o mapa declara a lacuna em vez de pintar número inventado. | Visão territorial honesta com sete estados que saíram sem nome publicado. |
| dbt-labs/metricflow | Métrica definida uma vez: municípios, pessoas e variações calculados de uma só definição versionada. | Definições de métrica e qualidade declaradas no painel. |
| bruin-data/dac | Painel como código revisável: visões e filtros versionados, não clique perdido em ferramenta. | Estado do painel na URL e exportação da tabela filtrada. |
