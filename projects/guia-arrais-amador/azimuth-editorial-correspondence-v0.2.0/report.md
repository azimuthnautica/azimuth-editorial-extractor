# Azimuth Editorial Extractor — Inventário de Correspondência Editorial v0.2.0

Gerado em UTC: 2026-12-28T18:30:38.376209+00:00

## Objetivo

Relacionar cada componente de mídia identificado nas conversas editoriais originais com uma seção candidata do manuscrito-mestre manual v3, mantendo rastreabilidade até conversa, mensagem e posição do componente.

## Resultado geral

- Componentes de mídia inventariados: **798** (inclui imagens, grupos de imagens e SVG).
- `AsyncImage`: **721**.
- `AsyncImageGroup`: **68**.
- `svg`: **9**.
- Seções Markdown numeradas indexadas na captura manual: **94**.
- Componentes com arquivo de seção candidato: **776**.
- Componentes sem identificador de seção: **13**.
- Componentes com identificador que não encontrou arquivo correspondente: **9**.

## Critério de correspondência

A associação foi feita pelo identificador numérico de seção mais próximo antes do componente na mensagem original. Exemplo: uma referência próxima a `8.4` gera a seção candidata `8.4`, que é comparada ao índice de arquivos do manuscrito.

<badge>ATENÇÃO: correspondência heurística, não confirmação editorial.</badge>

Um identificador numérico pode aparecer em uma explicação, legenda, lista ou referência cruzada sem representar a seção à qual a imagem pertence. Portanto, `section_file_found` significa apenas que existe um arquivo com aquele número no manuscrito; não prova que a imagem pertence àquela seção.

## Pendências para revisão humana

- Revisar os componentes classificados como `needs_human_assignment`.
- Revisar os componentes classificados como `section_id_not_in_manual`.
- Auditar amostras dos vínculos automáticos, especialmente quando houver números citados no corpo do texto.
- Confirmar visualmente a posição e a finalidade de cada imagem antes de associá-la ao manuscrito.
- Distinguir imagens repetidas, variações de consulta e imagens de versões anteriores.

## Limites desta versão

- Nenhuma imagem foi baixada ou recuperada como arquivo binário.
- Os componentes `AsyncImage` e `AsyncImageGroup` preservam especificações DIL, não a imagem final renderizada.
- O inventário não altera o manuscrito v3 nem insere imagens nele.
- O CSV é uma planilha de triagem; o JSON é o registro detalhado com trechos DIL originais.

## Arquivos

- `correspondence_manifest.json` — registro integral da correspondência e trechos DIL.
- `media_correspondence.csv` — planilha para revisão e classificação humana.
- `report.md` — este relatório.
