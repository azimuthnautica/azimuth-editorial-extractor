# Azimuth Editorial Extractor 2.0

Ferramenta para extrair conversas exportadas do ChatGPT e organizar o conteúdo textual em arquivos Markdown por módulo e seção.

## 1. Requisitos

- Windows 10 ou 11.
- Python 3.10 ou superior.
- Arquivo ZIP de exportação oficial do ChatGPT.

Não requer instalação de bibliotecas externas.

## 2. Estrutura

```text
azimuth-editorial-extractor-2.0-reusable/
├── extractor/
│   └── azimuth_extractor.py
├── browser/
├── docs/
└── README.md
```

## 3. Preparação

Coloque o arquivo ZIP da exportação do ChatGPT na pasta principal do projeto ou informe seu caminho completo nos comandos.

Abra o PowerShell na pasta do projeto:

```powershell
cd D:\projects\azimuthnautica\azimuth-editorial-extractor\azimuth-editorial-extractor-2.0-reusable
```

Verifique a instalação do Python:

```powershell
py --version
```

## 4. Comandos de uso

**Listar conversas disponíveis:**

```powershell
py extractor\azimuth_extractor.py ..\chatgpt-export-2026-12-20.zip --list
```

**Extrair uma conversa pelo título:**

```powershell
py extractor\azimuth_extractor.py ..\chatgpt-export-2026-12-20.zip --title "Editorial 02 — Guia do Arrais-Amador (1)"
```

**Extrair pelo ID da conversa:**

```powershell
py extractor\azimuth_extractor.py ..\chatgpt-export-2026-12-20.zip --conversation-id ID_DA_CONVERSA
```

Substitua o nome do ZIP pelo arquivo de exportação que deseja processar.

## 5. Resultado esperado

O extrator gera uma pasta de saída contendo:

- Arquivos Markdown com o conteúdo das respostas.
- Organização por módulos e seções identificados.
- `manifest.json` com informações da extração.
- `README.md` com informações do resultado.

O texto original e a formatação Markdown são preservados na medida em que estão disponíveis na exportação.

## 6. Captura de imagens

A extração textual e a captura de imagens são etapas distintas.

As imagens precisam ser recuperadas da interface original do ChatGPT, pois nem todas estão disponíveis como arquivos binários na exportação JSON.

A automação de captura e organização de imagens está em desenvolvimento.

## 7. Fluxo recomendado

1. Exportar os dados do ChatGPT.
2. Executar o extrator e listar as conversas.
3. Selecionar a conversa editorial desejada.
4. Extrair os textos em Markdown.
5. Capturar e associar as imagens.
6. Auditar manualmente a organização e a integridade do material.

**Projeto:** Azimuth Náutica  
**Ferramenta:** Azimuth Editorial Extractor 2.0  
**Finalidade:** extração e organização de conteúdo editorial produzido em conversas do ChatGPT.