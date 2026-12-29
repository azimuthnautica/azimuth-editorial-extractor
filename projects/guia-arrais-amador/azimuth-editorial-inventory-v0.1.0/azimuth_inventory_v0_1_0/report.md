# Azimuth Editorial Extractor — Inventário DIL e mídia v0.1.0

Gerado em UTC: 2026-12-28T18:22:13.895183+00:00

## Integridade e escopo

- Leitura somente; arquivos de origem não foram alterados.
- ZIP do export: `chatgpt-export-2026-12-20.zip` — SHA-256 `83ed926a3debf35d4afd4f46396acd9825e96a9952b52c0dcbeca812bbd23108`.
- ZIP da captura manual: `Guia do Arrais Amador COMPLETO (M01-M10) - extração-manual-v3.zip` — SHA-256 `bb6fb734e3d5c1b046ff124eb9d85b91874a35c5073bba16ed9e9a00bbbb4cb6`.
- Conversas processadas pela cadeia ativa (`current_node` → `parent`), em ordem cronológica.

## Conversas processadas

| Conversa | Nós na cadeia ativa | Nós assistant | Mensagens assistant com texto |
|---|---:|---:|---:|
| Editorial 02 — Guia do Arrais-Amador (1) | 157 | 112 | 44 |
| Editorial 02 — Guia do Arrais-Amador (2) | 318 | 235 | 82 |

## Componentes identificados

- Componentes DIL identificados: **5611**.
- `AsyncImage` (tag exata): **721**.
- `AsyncImageGroup` (tag exata): **68**.
- Total de componentes de imagem: **789**.
- `svg`: **9**.

| Tag | Ocorrências |
|---|---:|
| `box` | 1081 |
| `AsyncImage` | 721 |
| `text` | 655 |
| `row` | 489 |
| `divider` | 355 |
| `badge` | 313 |
| `Cite` | 299 |
| `icon` | 298 |
| `title` | 285 |
| `button` | 210 |
| `Link` | 186 |
| `grid-item` | 134 |
| `list-item` | 109 |
| `radio` | 96 |
| `radio-group` | 96 |
| `AsyncImageGroup` | 68 |
| `caption` | 51 |
| `grid` | 47 |
| `path` | 30 |
| `list` | 19 |
| `checkbox` | 12 |
| `table-cell` | 10 |
| `svg` | 9 |
| `FileCite` | 6 |
| `Entity` | 5 |
| `circle` | 5 |
| `table-row` | 5 |
| `WritingBlock` | 4 |
| `rect` | 4 |
| `MemoryCite` | 3 |
| `marker` | 3 |
| `defs` | 2 |
| `table` | 1 |

## Limitações e interpretação

- `AsyncImage` e `AsyncImageGroup` preservam consultas e atributos DIL. Este inventário **não baixa nem recupera as imagens renderizadas**.
- O campo `raw` de cada componente preserva o trecho original capturado, inclusive atributos e conteúdo interno quando o bloco pôde ser balanceado.
- A identificação de módulo e cabeçalho é heurística, registrada como contexto, não como classificação editorial definitiva.
- Apenas a cadeia ativa da conversa foi incluída. Ramos alternativos não foram concatenados.
- A captura manual v3 é inventariada como estrutura de arquivos; seu conteúdo editorial não é alterado nem reescrito.

## Arquivos

- `manifest.json`: inventário completo, componentes, trechos DIL, metadados e mensagens.
- `messages.jsonl`: mensagens assistant com texto, em ordem da cadeia ativa.
- `report.md`: este relatório.
