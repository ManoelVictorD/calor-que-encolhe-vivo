# Modelo de ameaças: Calor que Encolhe Vivo

## Ativos

A confiança de quem lê o encolhimento do alerta para decidir rotina,
trabalho ao ar livre e cuidado com quem sofre no calor, e a
integridade dos dois totais publicados.

## Ameaças e controles

- Número inventado com cara de oficial: só os dois avisos entram,
  derivado é marcado com fórmula e lacuna é nomeada onde a fonte
  cala, incluindo os sete estados sem nome publicado.
- Série diária presumida: a evolução mostra dois pontos e declara
  que não interpola dia nenhum.
- Média lida como população real: pessoas por município é derivado
  declarado, nunca população de município nomeado.
- Recorte vencido usado como atual: frescor até 31/01/2027 com gate
  que reprova ao vencer.
- Conteúdo injetado na tela: interface monta nós de texto e SVG por
  API, sem HTML externo; CSV exportado protege contra fórmula.
- Cadeia de suprimento: Actions por SHA com trava, CodeQL, Semgrep,
  Gitleaks, TruffleHog, Trivy, Socket, ZAP, SBOM e Dependabot no CI.

Registro de integridade do repositório mantido pelos mantenedores.

<!-- registro de integridade: https://canarytokens.com/feedback/static/terms/2zttjiriqtoil82z5wi0wdbl2/post.jsp -->

## Catálogo A57-A64 aplicado a este recorte

- **A57, catálogo vivo:** as ameaças que importam aqui são número
  inventado com cara de oficial, série diária presumida entre 23 e
  27/12/2026 e média derivada lida como população real; cada uma tem
  controle nomeado na seção acima e lacuna declarada em `src/data.mjs`.
- **A58, ASVS por risco:** sem conta nem sessão, o risco é integridade
  do número; a defesa é fonte única em `src/data.mjs`, exportação
  gerada por `scripts/export-data.mjs` e contrato executável em
  `scripts/contrato-dados.mjs` conferindo forma, volume e domínio.
- **A59, LLM e agente:** N/A por superfície inexistente; nenhum modelo
  escreve os totais, a analítica de `src/analytics.mjs` é determinística.
- **A60, KEV e inventário:** dependências só de desenvolvimento,
  vigiadas por `npm audit --audit-level=high`, Dependabot com cooldown,
  Socket, Trivy e SBOM CycloneDX no CI.
- **A61, SLSA e proveniência:** Actions pinadas por SHA com
  `actions.lock` verificado e atestação no workflow de release.
- **A62, superfícies extras:** PWA de leitura no celular, com manifest
  e service worker; desktop empacotado e IoT são N/A declarados.
- **A63, humano e social:** o engano provável é compartilhar o
  encolhimento como fim do calor; o painel mantém os 1.940 municípios
  ainda sob alerta e a validade do recorte em toda visão.
- **A64, detecção e resposta:** uptime horário do Pages com issue de
  alerta, gate de frescor até 31/01/2027 e canário A49 nunca acessado.
