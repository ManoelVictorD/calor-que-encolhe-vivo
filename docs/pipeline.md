# Pipeline de dados: Calor que Encolhe Vivo

1. **Fonte:** avisos de onda de calor do INMET de 23 e 27/12/2026,
   registrados em `src/data.mjs` com fonte, data e validade.
2. **Validação:** `validarAvisos` confere forma, ordem cronológica e
   valores positivos; CSV futuro entra por `scripts/ingest.mjs` com
   cabeçalho fechado `data;municipios;pessoas_milhoes`.
3. **Exportação:** `npm run export-data` gera `data/avisos.json`,
   `data/avisos.csv`, `data/resumo-recorte.txt` e
   `data/modelo-avisos.csv` da fonte única.
4. **Lacuna:** estado, município e dia não publicados nunca são
   preenchidos pelo pipeline; entram como não publicado.
