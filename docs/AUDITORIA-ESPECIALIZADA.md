# Auditoria especializada: Calor que Encolhe Vivo

O alerta vermelho de calor encolheu de 2.257 para 1.940 municípios e de 106,4 para 98,2 milhões de pessoas entre os avisos de 23 e 27/12/2026, e sete estados saíram, mas ninguém mostra a evolução com variação, participação e lacuna. O dashboard cruza os dois avisos publicados em seis visões, sem inventar estado, município ou dia.

Fonte e data: INMET, avisos de onda de calor, aviso de 27/12/2026; verificado em 31/12/2026, válido até 31/01/2027.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Identidade painel de partidas noturno, painel split-flap com selo de pista, KPI como placas de terminal, linha do tempo de oito marcos e contagens com valor fora da barra. Diferenciação estrutural dos dashboards anteriores; tokens em `docs/DESIGN.md` |
| AUD-02 Layout visual | PASSA | Screenshots desktop 1440×900, tablet 768×1024 e celular 390×844 olhados (baselines versionadas e tela de explorar): zero sobreposição, zero corte, zero overflow horizontal |
| AUD-03 UX/navegação | PASSA | Percurso KPI, linha do tempo, filtros e busca, detalhe com período, métrica, pico e média diária, contagens, CSV local e checklist exercitado no console-check; estados carregando, vazio com próxima ação e erro testados |
| AUD-04 Acessibilidade/performance | PASSA | Axe-core real no Chromium 0 violações critical/serious nos 3 viewports; cor nunca é o único sinal; orçamento de performance medido e ratchet; foco visível, alvos de pelo menos 44px, movimento reduzido |
| AUD-05 Front-end | PASSA | Console zero no carregamento e na interação, zero innerHTML travado em teste, suíte verde com coverage threshold, maior arquivo de UI abaixo de 500 linhas, dados extremos validados |
| AUD-06 Back-end/dados | PASSA | Recorte do Ato nº 12/2026 com fonte e data e validade de 30 dias, recorte declarado sem prazo inventado, pipeline CSV com rejeição nomeada e teto de 1 MB, nenhum dado sai do navegador (CSP connect-src 'none'), fuzz verde |
| AUD-07 Full-stack | N/A | Superfície inexistente: sem servidor nem integração cliente-servidor (painel estático); contrato interno CSV e JSON validado com testes |
| AUD-08 Arsenal/referências | PASSA | Referência, decisão e evidência em `docs/ARSENAL-2026-12-22.md`: BI como código, tokens como fonte única, gráfico leve próprio, linha do tempo sem biblioteca, arquétipo nomeado |
| AUD-09 Cético independente | PASSA | Refutação tentada: 16 registros conferidos contra Banco Central, CNJ, MP-GO, Tesouro e MPPR, CNJ 46.893.242 chaves e MPPR 530 pessoas com 110 dias até o aviso, contagens por métrica (11 chaves, 3 pessoas, 2 cadastros), soma incompatível e aproximado recusados por código, busca sem acento, CSV hostil rejeitado por linha, recorte vencido dito em texto, canário A49 plantado em 22/12/2026 com URL nunca acessada |
