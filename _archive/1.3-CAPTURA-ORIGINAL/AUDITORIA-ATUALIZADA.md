# Auditoria atualizada — Seção 1.3

## Resultado do ZIP recebido

- 32 arquivos JPEG presentes em `assets/`.
- 32/32 arquivos abrem como JPEG válidos.
- 30 imagens únicas por SHA-256.
- 2 pares duplicados byte a byte.
- 30 dos 31 registros da captura possuem arquivo local correspondente.
- O índice 30 não possui arquivo local correspondente e não deve ser tratado como imagem editorial sem investigação.

## Arquivos que estavam pendentes na auditoria anterior

- Índice 5 — Boston Whaler Outrage 330: agora presente.
- Índice 14 — resultado com alt-text "Neil Peart...": agora presente. O alt-text do resultado não basta para julgar a pertinência; avaliar a imagem visualmente antes de descartar.
- Índice 15 — stand-up paddle: agora presente.

## Duplicidades

Foram encontrados dois pares de arquivos com SHA-256 idêntico. A duplicidade deve ser resolvida na etapa de normalização editorial, mantendo uma cópia e registrando a origem de ambas no manifesto.

## Limites da auditoria

Esta conferência valida integridade dos arquivos, correspondência com os identificadores da captura e duplicidade binária. Não conclui licenciamento de uso nem valida automaticamente a correspondência entre cada imagem e cada componente DIL. A seção contém 18 componentes DIL; componentes AsyncImageGroup podem corresponder a múltiplos resultados.

## Próxima etapa

Fazer o mapeamento editorial dos componentes DIL usando as consultas originais e o contexto da subseção. Só então gerar a versão editorial com referências locais.
