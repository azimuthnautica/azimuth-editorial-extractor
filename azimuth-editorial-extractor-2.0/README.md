# Azimuth Editorial Extractor 2.0 — versão reutilizável

## Objetivo
Transformar uma conversa selecionada do ChatGPT em arquivos Markdown separados por seção/capítulo, preservando o texto original e os componentes DIL. As imagens são capturadas na interface original e organizadas em uma etapa complementar.

## Fluxo
1. Informar o ZIP oficial da exportação do ChatGPT.
2. Listar conversas e selecionar uma pelo título ou ID.
3. Extrair as respostas do assistente em ordem cronológica.
4. Separar cabeçalhos Markdown numerados explícitos (`2.1`, `2.2`, `3.1` etc.). Se uma resposta contiver duas seções, ela pode gerar dois arquivos.
5. Preservar respostas sem cabeçalho como arquivos independentes, sem descartá-las.
6. Gerar `manifest.json` com IDs de origem, ordem, número/título da seção e caminho do arquivo.
7. Capturar imagens na interface original e associá-las à mensagem/seção usando os IDs/contextos disponíveis.

## Uso
Requer Python 3.10+; não usa dependências externas.

Listar as conversas:
```bash
python extractor/azimuth_extractor.py caminho/da-exportacao.zip --list
```

Extrair por título:
```bash
python extractor/azimuth_extractor.py caminho/da-exportacao.zip --title "Editorial 02 - Arrais-Amador" --output ./saida
```

Extrair por ID:
```bash
python extractor/azimuth_extractor.py caminho/da-exportacao.zip --conversation-id ID_DA_CONVERSA --output ./saida
```

## Regras de segurança editorial
- O ZIP de exportação nunca é modificado.
- A extração não reescreve nem corrige o conteúdo.
- Componentes DIL são preservados como texto.
- A divisão é estrutural, não semântica: só separa quando encontra cabeçalho Markdown numerado.
- Respostas sem cabeçalho são preservadas em `SEM-MODULO` ou no módulo corrente.
- Lacunas na numeração (por exemplo, 2.1 para 2.3) não são tratadas como erro. Podem refletir seções agrupadas em outra resposta ou decisões editoriais do autor.
- Colisões de nomes geram sufixos, sem sobrescrever arquivos.
- O autor realiza a auditoria editorial final.

## Limitação conhecida
O JSON oficial nem sempre contém os binários ou URLs finais das imagens que a interface renderiza. Por isso, a captura de imagens é uma etapa separada no chat original. A captura deve ser validada contra as mensagens selecionadas antes de declarar que todos os assets foram recuperados.

## Teste de referência
O pacote-piloto `azimuth-pilot-extraction-arrais-m1-m4.zip` representa a extração validada da conversa Editorial 02 — Guia do Arrais-Amador (1), M1–M4. Use-o para comparar estrutura e conteúdo.
