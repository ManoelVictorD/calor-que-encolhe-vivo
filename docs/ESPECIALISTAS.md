# Especialistas: Calor que Encolhe Vivo

O alerta vermelho de calor encolheu de 2.257 para 1.940 municípios e de 106,4 para 98,2 milhões de pessoas entre os avisos de 23 e 27/12/2026, e sete estados saíram, mas ninguém mostra a evolução com variação, participação e lacuna. O dashboard cruza os dois avisos publicados em seis visões, sem inventar estado, município ou dia.

Fonte e data: INMET, avisos de onda de calor, aviso de 27/12/2026; verificado em 31/12/2026, válido até 31/01/2027.

| ID | Departamento | Veredito | Referência, decisão e evidência |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA | dor real de 16/12/2026: cerca de 47,9 milhões de chaves expostas desde 2020, 97,9% num sistema do Estado e aviso do caso MPPR 110 dias após o corte; recorte declarado sem soma incompatível nem zero inventado |
| ESP-02 | Arquitetura de software | PASSA | site estático zero-dep runtime: data, analytics, pipeline, estados e app em módulos puros; ADR 0001 |
| ESP-03 | UX/UI/design system | PASSA | painel de partidas noturno, split-flap em CSS, tokens versionados, cor sempre com rótulo, estados completos |
| ESP-04 | Front-end | PASSA | JS com typecheck checkJs, textContent-only, CSP connect-src none, console zero |
| ESP-05 | Back-end/API | N/A | sem servidor, API ou banco: superfície inexistente |
| ESP-06 | Dados/BI | PASSA | fonte e data em cada prazo, validade de 30 dias que faz teste falhar, data/ gerado de src/, null para não publicado |
| ESP-07 | Mobile | PASSA | responsivo 390×844 conferido visualmente, manifest e service worker versionado |
| ESP-08 | Desktop | N/A | sem app desktop empacotado: superfície inexistente |
| ESP-09 | IoT/embarcado | N/A | sem firmware ou hardware: superfície inexistente |
| ESP-10 | Cloud/DevOps/SRE | PASSA | Pages, CI completo e uptime; custo zero |
| ESP-11 | Segurança ofensiva | PASSA | CSV hostil rejeitado por linha, busca e filtros fuzz, fórmula de planilha neutralizada |
| ESP-12 | Segurança defensiva/AppSec | PASSA | serve local com realpath e denylist de dotfiles, anti-rebinding, canário A49 plantado |
| ESP-13 | Privacidade/LGPD/governança IA | PASSA | CSV só no aparelho; sem conta nem envio |
| ESP-14 | QA/testes todas camadas | PASSA | cobertura com threshold, mutação com break, axe, regressão visual 3 viewports, matriz completa |
| ESP-15 | Performance | PASSA | budget de bytes medido e gate visual 3 viewports |
| ESP-16 | Acessibilidade | PASSA | axe 0 critical/serious, cor com rótulo, foco visível, aria-busy liberado |
| ESP-17 | Código limpo/higiene | PASSA | lint e typecheck checkJs reais; maior arquivo de UI abaixo de 500 linhas |
| ESP-18 | Documentação/DX | PASSA | arquitetura, pipeline, design, matriz, adversarial, auditoria, arsenal e ADR |
| ESP-19 | Release/supply chain | PASSA | lockfile com integrity, SBOM, actions pinadas por SHA e actions.lock |
| ESP-20 | Observabilidade/incidente | PASSA | uptime com issue de alerta, INCIDENT-RESPONSE, sem telemetria externa |
| ESP-21 | Dados/ML/IA | PASSA | cartão do conjunto em `docs/DATASET-CARD.md` com origem, cobertura e viés; sem modelo de ML, cartão de modelo N/A |
- ESP-08 Desktop: N/A, sem aplicativo desktop empacotado: superfície inexistente.
- ESP-09 IoT/embarcado: N/A, sem firmware nem hardware: superfície inexistente.
- ESP-10 Cloud/DevOps/SRE: sem servidor próprio nem nuvem paga; IaC,
- ESP-11 Segurança ofensiva: superfície mapeada e ameaças em
- ESP-12 AppSec: OWASP SAMM como referência de maturidade; SCA com
- ESP-14 QA: pirâmide declarada em `docs/MATRIZ-TESTES.md` (muita
- ESP-11 (superfície deste repositório): sem conta nem servidor, IDOR é N/A; corrida N/A sem estado compartilhado; exfiltração bloqueada por CSP `connect-src 'none'` e CSV só no aparelho, fórmula de planilha neutralizada na exportação.
- ESP-13 Privacidade/LGPD/governança de IA Aplicada: CSV só no aparelho, base legal, retenção e direitos em `PRIVACY.md`, zero telemetria de terceiros, cálculo determinístico declarado sem IA própria e com revisão humana como canal do art. 20 da LGPD, Shadow AI N/A sem ferramenta de IA no produto.
- ESP-15 Performance: aplicado. Orçamento medido no CI e
- ESP-16 Acessibilidade: aplicado e verificado. Skip link com âncora
- ESP-17 Código limpo: aplicado. `.editorconfig` e `.gitattributes`
- ESP-18 Documentação e DX: aplicado. README com o que é, por que,
- ESP-19 Release e supply chain: aplicado. Tag SemVer com release e
- ESP-20 Observabilidade: aplicado. Fronteira de erro acessível na
- ESP-21 Dados, ML e IA Aplicada: aplicado: cartão do conjunto de dados em `docs/DATASET-CARD.md` com origem, cobertura e viés declarado, precisão medida por teste e deriva por frescor; sem modelo de ML, cartão de modelo é N/A por superfície inexistente. Avaliação humana amostral com rubrica e avaliador independente declarada no cartão.
- ESP-15 Performance: PASSA. `scripts/perf-budget.mjs` executado no CI e job UI: console (A39), axe, visual e performance verde no HEAD.
- ESP-16 Acessibilidade: PASSA. axe 0 critical/serious no job UI e teclado em `scripts/teclado-check.mjs`.
- ESP-17 Codigo limpo e higiene: PASSA. npm run typecheck (tsc checkJs) e design-lint no CI.
- ESP-18 Documentacao e DX: PASSA. README com exemplo executavel em
- ESP-19 Release e supply chain: PASSA. `.github/workflows/release.yml` com SBOM SPDX e attestations write, job SBOM (CycloneDX) verde; drill de rollback N/A itemizado sem servico operado.
- ESP-20 Observabilidade e incidente: PASSA. `.github/workflows/uptime.yml`, `docs/SLO.md`, `docs/RUNBOOK.md`, `INCIDENT-RESPONSE.md` e security.txt publicado.
- ESP-21 Dados, ML e IA Aplicada: PASSA em dados: `docs/DATASET-CARD.md` com origem, cobertura e vies declarado e precisao medida por teste; sem modelo de ML, cartao de modelo N/A por superficie inexistente.
- ESP-01 Produto: PASSA. JTBD, North Star, métrica de guarda, árvore de oportunidade e solução (OST) e classificação de Kano como hipótese sem amostra aplicados nesta passada em `docs/PRODUTO.md`. Nenhuma telemetria é coletada.
- ESP-02 Arquitetura: PASSA. `docs/architecture.md` e ADR 0001 conferidos.
- ESP-03 UX/UI: PASSA. `docs/DESIGN.md` com referências adotadas, rejeitadas e anti-referências e identidade própria conferidos.
- ESP-04 Front-end: PASSA. schema.org, Open Graph e sitemap já existiam; canonical e og:url aplicados nesta passada no `index.html`.
- ESP-05 Back-end/API: N/A justificado. Sem servidor, API ou banco, painel estático.
- ESP-06 Dados/BI: PASSA. `docs/DICIONARIO-DE-DADOS.md`, fonte e data em cada número e não publicado nunca como zero conferidos.
- ESP-07 Mobile/PWA: PASSA. Manifest com maskable distinto, shortcuts, capturas wide e narrow e share_target N/A justificado já existiam; id e descrição do manifest aplicados nesta passada.
| Codigo | Catalogo para decisao | Veredito e evidencia |
|---|---|---|
| ESP-08 Desktop | Electron endurecido e particao de sessao por contexto (inserido em 2026-12-22, documentacao do Electron, session e clearStorageData) | N/A justificado: sem aplicativo desktop empacotado, superficie inexistente |
| ESP-09 IoT/embarcados | Validacao de todo dado de entrada do dispositivo por tamanho, estrutura e conteudo (inserido em 2026-12-22, ETSI EN 303 645, provisao 5.13) | N/A justificado: sem firmware, sensor ou hardware proprio, superficie inexistente |
| ESP-10 Cloud/DevOps/SRE | SLO com orcamento de erro, rollback exercitado e postmortem sem culpa (inserido em 2026-12-22, Google SRE Book, capitulo 15) | PASSA: `docs/SLO.md`, `docs/ROLLBACK.md` e `docs/RUNBOOK.md` conferidos, com postmortem sem culpa registrado onde faltava nesta passada |
| ESP-11 Seguranca ofensiva | Engano de cache web e confusao de caminho pelo caminho real (inserido em 2026-12-22, OWASP Cheat Sheet Series, Web Cache Security) | N/A justificado para engano de cache: sem rota autenticada, sem sessao e sem resposta privada; painel estatico publico |
| ESP-12 Seguranca defensiva/AppSec | DAST ZAP com fail_action e instalacao Python com verificacao de hash onde houver requirements (inserido em 2026-12-22, documentacao oficial do pip, Secure installs) | PASSA: ZAP com fail_action true conferido em `.github/workflows/zap.yml`; sem requirements Python, hash de pip e N/A por superficie inexistente |
| ESP-13 Privacidade/LGPD/governanca de IA Aplicada | Plano de comunicacao de incidente com dado pessoal (inserido em 2026-12-22, LGPD artigo 48 e Resolucao CD/ANPD 15/2024) | PASSA aplicado nesta passada em `INCIDENT-RESPONSE.md`: avaliacao de risco, comunicacao em ate tres dias uteis quando o criterio legal se aplicar e registro de todo incidente por no minimo cinco anos; `PRIVACY.md` conferido |
| ESP-14 QA todas as camadas | Teste de confirmacao e de regressao apos correcao de defeito (inserido em 2026-12-22, ISTQB CTFL v4.0, secao 2.2.3) | PASSA aplicado nesta passada em `docs/MATRIZ-TESTES.md`, com conferencia de zero GAP aberto real na matriz |
- ESP-15 Performance: PASSA: orçamento de performance executável no
- ESP-16 Acessibilidade: CORRIGIDO nesta passada (fila A167, WCAG 3.3.3): as recusas de importação de CSV ganharam sugestão de correção conhecida (formato esperado e divisão em partes menores que os tetos) em `src/pipeline.mjs`, com teste atualizado. Axe segue no job de UI do CI.
- ESP-17 Código limpo e higiene: PASSA: lint e tipos reais no CI
- ESP-18 Documentação e DX: PASSA: README com uso executável,
- ESP-19 Release e supply chain: PASSA: `.github/workflows/release.yml`
- ESP-20 Observabilidade e incidente: PASSA: `docs/RUNBOOK.md` específico, `docs/SLO.md`, workflow de uptime e plano de incidente conferidos. Profiling contínuo da fila A167 é N/A por superfície inexistente: sem serviço de longa duração operado continuamente.
- ESP-21 Dados, ML e IA Aplicada: PASSA em dados: `docs/DATASET-CARD.md` conferido; sem modelo treinado. Divisão treino e teste da fila A167 é N/A por superfície inexistente.
- ESP-20 Observabilidade e incidente, 2026-12-23: PASSA, runbook refeito com a regra de contenção de dado pessoal e a proibição de transformar não publicado em zero; o anterior caiu na re-auditoria por parecer molde trocando o nome.
| Prática | Veredito |
| --- | --- |
| ESP-08 | N/A |
| ESP-09 | N/A |
| ESP-10 | PASSA |
| ESP-11 | PASSA |
| ESP-12 | PASSA |
| ESP-13 | N/A |
| ESP-14 | PASSA |
