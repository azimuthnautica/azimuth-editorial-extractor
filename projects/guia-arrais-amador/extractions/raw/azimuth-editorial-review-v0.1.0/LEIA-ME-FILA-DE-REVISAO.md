# Fila de revisão editorial — Azimuth v0.1.0

## Objetivo
Organizar a revisão humana sem alterar o conteúdo extraído.

## Resultado
- Fragmentos inventariados: **345**
- Candidatos consistentes (ainda não aprovados): **104**
- Sem destino automático confirmado: **71**
- Possível inconsistência de segmentação: **170**

## Interpretação
- `CANDIDATO_CONSISTENTE`: o primeiro cabeçalho numerado coincide com a seção atribuída. Não é aprovação editorial.
- `REVISAR_DESTINO`: fragmento sem seção N.N reconhecida. Pode ser introdução, continuação ou conteúdo não reconhecido.
- `REVISAR_SEGMENTACAO`: a seção atribuída não é confirmada pelo primeiro cabeçalho numerado.

Os níveis Markdown são registrados como evidência, não como regra definitiva. A hierarquia isoladamente não determina o destino editorial.

## Procedimento
1. Filtrar por `review_status`.
2. Ordenar por `conversation` e `active_sequence`.
3. Conferir mensagens adjacentes.
4. Decidir: manter, mover, dividir, juntar ou deixar sem classificação.
5. Registrar a decisão em uma cópia da planilha, sem editar os arquivos-fonte.
6. Gerar a versão editorial consolidada somente após a revisão.

## Garantias
Nenhum Markdown original foi alterado. Nenhuma ocorrência repetida foi fundida. O ZIP original e o pacote candidato permanecem intocados.
