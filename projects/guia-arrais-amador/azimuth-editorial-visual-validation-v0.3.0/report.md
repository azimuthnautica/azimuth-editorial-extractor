# Azimuth Editorial Extractor — Inventário de Validação Visual v0.3.0

Gerado em UTC: 2026-12-28T18:34:32.847116+00:00

## Finalidade

Organizar a revisão humana dos 798 componentes de mídia identificados nas conversas originais. Esta versão cria uma fila de trabalho e critérios de decisão; não valida imagens automaticamente e não altera o manuscrito.

## Estado da validação

- Componentes inventariados: **798**.
- Componentes com consulta DIL: **789**.
- Componentes sem consulta DIL: **9** (os 9 blocos SVG).
- Componentes com consulta repetida: **6**.
- Assinaturas de consulta repetidas: **3**.
- Validações visuais realizadas nesta etapa: **0**.
- Vínculos editoriais confirmados: **0**.

## Priorização da fila

| Prioridade | Critério | Ação |
|---|---|---|
| P1 | Sem correspondência automática com seção do manuscrito | Localizar na conversa original e atribuir seção manualmente |
| P2 | Consulta DIL repetida | Comparar a imagem renderizada; decidir se é duplicata, reutilização legítima ou variante |
| P3 | Demais componentes | Conferir imagem, contexto e seção candidata |

## Repetições detectadas

Foi feita apenas uma comparação textual exata das consultas após normalização (acentos, caixa e pontuação). Foram encontrados 3 grupos de consultas repetidas, envolvendo 6 componentes. Isso não prova que as imagens renderizadas sejam iguais: a mesma consulta pode produzir imagens diferentes, e consultas diferentes podem produzir imagens semelhantes.

## Campos de revisão

- `visual_validation`: `not_performed`, `confirmed_in_original_chat`, `not_found` ou `ambiguous`.
- `editorial_decision`: `confirmed`, `duplicate`, `variant`, `pending` ou `discarded`.
- `raw_dil`: trecho original do componente, preservado para rastreabilidade.
- `component_id`: chave de rastreabilidade que combina conversa, mensagem e posição no texto.

## Limites

- A fila não recupera arquivos binários nem captura a imagem renderizada.
- O número da seção é uma hipótese contextual. A existência de arquivo com esse número não confirma a associação.
- Os 68 grupos `AsyncImageGroup` podem conter várias consultas internas; a contagem de componentes não equivale à quantidade de imagens finais.
- Os nove SVGs são componentes vetoriais DIL, não imagens rasterizadas.
- Não há inserção, remoção ou alteração de conteúdo no manuscrito-mestre.

## Arquivos

- `validation_manifest.json` — inventário integral com metadados, consultas e trechos DIL.
- `visual_review_queue.csv` — fila de revisão editável em planilha.
- `duplicate_query_groups.json` — grupos de consultas repetidas.
- `report.md` — este relatório.
