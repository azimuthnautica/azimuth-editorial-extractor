# Azimuth Editorial Extractor

Ferramentas para extração, recuperação, organização e validação de conteúdos editoriais produzidos em conversas do ChatGPT, com foco nos projetos educacionais da **Azimuth Náutica**.

O projeto busca preservar a integridade do conteúdo original, sua organização editorial e os vínculos entre conversas, mensagens, seções, textos e recursos visuais.

---

## 1. Objetivo

O Azimuth Editorial Extractor tem como finalidade transformar conversas do ChatGPT em fontes estruturadas e reutilizáveis para a produção de e-books, apostilas, cursos e outros materiais didáticos da Azimuth Náutica.

O processo deve preservar:

- O texto das respostas do assistente.
- A ordem original das mensagens.
- A identificação das conversas e mensagens de origem, quando disponível.
- A hierarquia de títulos, módulos e seções.
- Os componentes e metadados DIL presentes nas exportações.
- As referências e URLs de imagens.
- O contexto textual associado a cada recurso visual.
- A correspondência entre o conteúdo original e os arquivos extraídos.

O extrator não deve realizar alterações editoriais silenciosas. A revisão, padronização e adaptação didática pertencem a uma etapa posterior do fluxo editorial.

## 2. Requisitos

Ambiente de referência:

- Windows 10 ou 11.
- Python 3.10 ou superior para as ferramentas desenvolvidas em Python.
- Google Chrome ou navegador compatível para a captura de conteúdo na interface original do ChatGPT.
- Arquivo ZIP de exportação oficial do ChatGPT.
- PowerShell para execução de comandos e automações locais.

A necessidade de bibliotecas externas depende da ferramenta utilizada. Os requisitos específicos devem ser documentados junto de cada implementação.

## 3. Estrutura do repositório

A estrutura principal separa ferramentas, projetos editoriais, documentação e materiais históricos.

```text
azimuth-editorial-extractor/
│
├── _archive/
│
├── azimuth-editorial-extractor-2.0/
│
├── projects/
│   └── guia-arrais-amador/
│       │
│       ├── sources/
│       │
│       ├── extractions/
│       │   ├── raw/
│       │   ├── manifest/
│       │   └── reports/
│       │
│       └── images/
│           ├── original/
│           └── processed/
│
├── tools/
│
├── README.md
│
└── .gitignore
```

As pastas específicas de cada projeto podem ser ampliadas conforme a evolução do sistema. Não é necessário criar antecipadamente diretórios que ainda não tenham utilização.

### 3.1. Raiz do repositório

Contém a documentação principal e os diretórios que organizam o sistema.

Não deve ser utilizada como destino habitual de arquivos temporários, capturas ou imagens extraídas.

### 3.2. `_archive/`

Área de preservação histórica.

Destinada a versões antigas, experimentos, protótipos e materiais que não fazem parte do fluxo operacional atual.

**Regra:** não apagar, sobrescrever ou reorganizar arquivos dessa pasta sem autorização explícita.

### 3.3. `azimuth-editorial-extractor-2.0/`

Contém a implementação e os materiais próprios da versão 2.0 do extrator.

Esse diretório deve manter sua documentação, código e estrutura interna sem misturar arquivos específicos de projetos editoriais.

### 3.4. `projects/`

Contém os projetos editoriais processados pelo sistema.

Cada projeto possui seu próprio espaço de fontes, extrações e recursos visuais.

O primeiro projeto de referência é:

`projects/guia-arrais-amador/`

### 3.5. `sources/`

Armazena as fontes originais utilizadas no processo, como:

- Exportações oficiais do ChatGPT.
- Arquivos ZIP originais.
- Documentos de referência fornecidos para extração.
- Outros materiais de origem necessários à rastreabilidade.

Os arquivos originais devem ser preservados sem alterações.

### 3.6. `extractions/`

Armazena os resultados do processo de extração.

**`raw/` — Capturas brutas**

Contém os arquivos produzidos diretamente pelas ferramentas de captura, sem edição ou tratamento posterior.

As capturas devem ser separadas por seção ou unidade editorial.

Exemplo:

```text
extractions/
└── raw/
    ├── 1.1/
    ├── 1.2/
    └── 1.3/
```

**`manifest/` — Manifestos e índices**

Contém arquivos estruturados que registram a relação entre:

- Conversas.
- Mensagens.
- Módulos e seções.
- Arquivos extraídos.
- Imagens e outros recursos visuais.
- Posição e contexto dos elementos na fonte original.

O manifesto deve permitir rastrear a origem de cada elemento extraído.

**`reports/` — Relatórios**

Contém relatórios de execução, validação, diagnóstico e cobertura da extração.

Esses relatórios devem registrar problemas encontrados, itens pendentes e limitações conhecidas.

### 3.7. `images/`

Armazena os recursos visuais recuperados e preparados para uso editorial.

**`original/`**

Imagens recuperadas da fonte original, preservadas sem alterações sempre que possível.

**`processed/`**

Imagens derivadas que passaram por tratamento, conversão, redimensionamento, recorte ou preparação para publicação.

A imagem processada não deve substituir a original.

### 3.8. `tools/`

Contém scripts e utilitários independentes utilizados na extração, captura, conversão e organização dos dados.

Exemplos de ferramentas existentes ou em desenvolvimento:

| Ferramenta | Finalidade |
|---|---|
| `Azimuth_Capturador_Imagens_v1.js` | Protótipo anterior de captura de imagens na interface do ChatGPT. |
| `azimuth_chatgpt_image_extractor.py` | Ferramenta Python para extração de imagens. |
| `azimuth_extractor_v2_1.py` | Implementação de extração textual. |
| `azimuth_organizar_imagens.py` | Utilitário de organização de imagens. |
| `Azimuth_Conversation_Capture_v0.1.js` | Protótipo de captura de texto, URLs e metadados de imagens de uma seção na interface original do ChatGPT. |

A relação acima identifica ferramentas presentes ou previstas no fluxo de trabalho. A existência de um script não significa que todas as suas funcionalidades estejam validadas.

Novas versões devem ser identificadas e documentadas sem sobrescrever versões anteriores sem necessidade.

---

## 4. Fontes de dados e estratégia de extração

O processo utiliza duas fontes complementares.

### 4.1. Exportação oficial do ChatGPT

A exportação oficial é a fonte estrutural primária para recuperar:

- Histórico das conversas.
- Conteúdo textual das mensagens.
- Identificadores disponíveis.
- Ordem das mensagens.
- Hierarquia e conteúdo Markdown.
- Componentes DIL e seus parâmetros.
- Referências e metadados presentes no conteúdo exportado.

A exportação deve ser armazenada em `sources/`.

O arquivo original não deve ser modificado.

### 4.2. Interface original do ChatGPT

A interface original é utilizada como fonte complementar para recuperar elementos visuais efetivamente renderizados.

Essa etapa é necessária porque a exportação textual ou JSON pode não conter os arquivos binários das imagens ou as URLs finais dos recursos exibidos.

A captura pela interface pode recuperar:

- URLs de imagens renderizadas.
- Endereços efetivos carregados pelo navegador.
- Texto alternativo.
- Dimensões naturais e renderizadas.
- Contexto textual próximo à imagem.
- Estrutura do elemento visual no DOM.
- Informações úteis para relacionar imagem e mensagem.

A captura pela interface não substitui a exportação oficial. Ela complementa os dados que não podem ser recuperados diretamente do arquivo exportado.

---

## 5. Fluxo operacional

O fluxo de trabalho recomendado é dividido em etapas.

### Etapa 1 — Preservação das fontes

1. Solicitar a exportação oficial dos dados do ChatGPT.
2. Armazenar o ZIP original em `sources/`.
3. Registrar a identificação e a data da exportação.
4. Não modificar o arquivo original.

### Etapa 2 — Identificação da conversa

1. Listar as conversas disponíveis na exportação.
2. Identificar a conversa correspondente ao projeto editorial.
3. Registrar o título e o identificador da conversa, quando disponíveis.
4. Selecionar a conversa que será processada.

### Etapa 3 — Extração textual

1. Extrair as mensagens relevantes do assistente.
2. Preservar sua ordem cronológica.
3. Identificar cabeçalhos e seções numeradas.
4. Separar o conteúdo em arquivos Markdown.
5. Preservar mensagens que não possuam cabeçalhos identificáveis.
6. Manter os componentes DIL e suas propriedades como evidências da fonte.
7. Registrar a origem de cada arquivo extraído.

### Etapa 4 — Captura visual

1. Abrir a conversa original na interface do ChatGPT.
2. Localizar a mensagem ou seção correspondente.
3. Executar a ferramenta de captura.
4. Registrar URLs, metadados e contexto das imagens.
5. Preservar a relação entre imagem, mensagem e seção.
6. Repetir a captura quando o conteúdo estiver distribuído por diferentes mensagens.

A captura deve considerar que a interface pode carregar mensagens progressivamente ou remover elementos antigos do DOM durante a rolagem.

Por isso, uma consulta simples ao DOM não garante que toda a conversa esteja disponível para captura.

### Etapa 5 — Recuperação dos arquivos de imagem

1. Utilizar as URLs recuperadas para localizar os recursos visuais.
2. Baixar os arquivos quando o acesso for permitido e tecnicamente possível.
3. Preservar a extensão e o formato real dos arquivos.
4. Registrar a URL de origem.
5. Registrar a seção e a mensagem associadas.
6. Armazenar os arquivos originais em `images/original/`.

Quando uma imagem não puder ser recuperada, seu registro deve ser preservado no manifesto com o status correspondente.

### Etapa 6 — Manifestação e vinculação

Cada recurso visual deve ser relacionado ao seu contexto de origem.

O manifesto deverá registrar, sempre que disponível:

- Identificador da conversa.
- Identificador da mensagem.
- Ordem da mensagem.
- Número e título da seção.
- Arquivo de origem.
- URL original da imagem.
- Nome local do arquivo recuperado.
- Texto alternativo.
- Contexto textual próximo.
- Posição da imagem na mensagem.
- Status da recuperação.
- Observações de validação.

Não associar imagens a seções somente pela ordem em que aparecem.

### Etapa 7 — Validação

A extração deve ser confrontada com a conversa original.

Verificar:

- Se todas as mensagens esperadas foram consideradas.
- Se a ordem dos textos foi preservada.
- Se os títulos e a hierarquia estão corretos.
- Se os componentes DIL foram preservados.
- Se as imagens capturadas correspondem às imagens exibidas.
- Se cada imagem possui contexto e origem identificáveis.
- Se existem recursos visuais pendentes ou sem associação confirmada.

A extração só deve ser considerada validada quando as pendências estiverem documentadas.

### Etapa 8 — Preparação editorial

Após a validação, os arquivos podem ser utilizados na produção editorial.

Essa etapa pode incluir:

- Padronização de títulos.
- Revisão textual.
- Correção de estrutura Markdown.
- Adequação didática.
- Tratamento de imagens.
- Preparação para e-book ou curso.

O conteúdo editorial revisado deve permanecer distinguível das capturas brutas.

---

## 6. Ferramenta Azimuth Conversation Capture v0.1

O `Azimuth_Conversation_Capture_v0.1.js` é um protótipo de captura executado no Console do navegador, com a conversa original do ChatGPT aberta.

Sua finalidade é identificar um cabeçalho de seção e coletar informações do contêiner correspondente no DOM atual.

### 6.1. Dados coletados

O protótipo registra:

- Número da seção informado pelo usuário.
- Título solicitado.
- Cabeçalho identificado.
- Texto do contêiner localizado.
- Tipo de contêiner identificado.
- URLs das imagens.
- Atributos `src` e `currentSrc`.
- Texto alternativo.
- Dimensões naturais e renderizadas.
- Estado de carregamento.
- Visibilidade no viewport.
- Texto próximo à imagem.
- Estrutura HTML do elemento de imagem.

### 6.2. Arquivos gerados

Para uma captura da seção 1.2, por exemplo, são gerados:

```text
azimuth-capture-1.2.json
azimuth-images-1.2.csv
```

Esses arquivos devem ser armazenados em:

```text
projects/guia-arrais-amador/extractions/raw/1.2/
```

### 6.3. Limitações conhecidas

A versão 0.1:

- Captura somente o contêiner localizado no DOM atual.
- Não percorre automaticamente toda a conversa.
- Não garante a captura de mensagens que não estejam carregadas no DOM.
- Não baixa os arquivos binários das imagens.
- Não garante a recuperação integral de uma seção distribuída por várias mensagens.
- Não estabelece automaticamente a associação editorial definitiva entre imagens e seções.

Os resultados devem ser tratados como capturas brutas experimentais, sujeitas a validação.

---

## 7. Convenções de armazenamento

Os arquivos devem seguir nomes que permitam identificar sua origem e finalidade.

Exemplos:

```text
azimuth-capture-1.2.json
azimuth-images-1.2.csv
manifest-guia-arrais-amador.json
relatorio-validacao-1.2.md
```

Para imagens recuperadas, utilizar nomes descritivos e estáveis, preferencialmente relacionados à seção e ao contexto.

Exemplo:

```text
1.2-categorias-habilitacao-01.jpg
1.2-categorias-habilitacao-02.png
```

O nome local não substitui o registro da URL e dos metadados de origem no manifesto.

---

## 8. Regras de integridade e preservação

As seguintes regras são obrigatórias:

1. Não modificar os arquivos originais de exportação.
2. Não misturar capturas brutas com documentos editoriais revisados.
3. Não apagar materiais históricos sem autorização.
4. Não sobrescrever scripts existentes sem necessidade e autorização.
5. Não associar imagens a seções por mera proximidade ou ordem.
6. Não descartar mensagens sem cabeçalho identificado.
7. Não substituir URLs originais por caminhos locais sem preservar a referência de origem.
8. Não declarar a extração completa sem validar a cobertura da conversa.
9. Registrar falhas, omissões e associações incertas.
10. Manter a rastreabilidade entre o material publicado e sua fonte original.

---

## 9. Estado de desenvolvimento

O projeto evolui por etapas. Protótipos e ferramentas em desenvolvimento não devem ser considerados funcionalidades concluídas.

O estado de cada componente deve ser registrado com clareza:

| Componente | Estado |
|---|---|
| Exportação oficial do ChatGPT | Fonte de dados disponível. |
| Extração textual | Implementação existente; deve ser validada por projeto e conversa. |
| Preservação de componentes DIL | Parte do fluxo de extração e conferência. |
| Captura de imagens pela interface | Em desenvolvimento e validação. |
| Recuperação de arquivos binários | Depende da disponibilidade e acessibilidade das URLs. |
| Manifesto de vínculos | Estrutura a consolidar. |
| Validação de cobertura integral | Depende da captura progressiva e da comparação com a fonte. |
| Preparação editorial | Etapa posterior à extração e validação. |

O estado deve ser atualizado conforme os testes efetivamente realizados.

---

## 10. Próximos objetivos técnicos

A evolução do extrator deverá priorizar:

1. Captura progressiva de mensagens na interface original.
2. Identificação estável de cada mensagem.
3. Preservação do texto integral e da ordem dos turnos.
4. Identificação de imagens renderizadas e suas URLs efetivas.
5. Associação entre imagem, mensagem, seção e contexto.
6. Deduplicação sem perda de referências de origem.
7. Geração automática de manifestos estruturados.
8. Relatórios de cobertura e pendências.
9. Recuperação de arquivos de imagem quando tecnicamente possível.
10. Validação da extração contra a conversa original.

A automação deve evoluir sem comprometer a rastreabilidade e a integridade dos dados.

---

## 11. Projeto de referência: Guia do Arrais-Amador

O primeiro projeto utilizado para desenvolver e validar o fluxo é o **Guia do Arrais-Amador**.

Diretório:

```text
projects/guia-arrais-amador/
```

Os arquivos extraídos e capturados devem permanecer vinculados a esse projeto.

A organização por módulo e seção deve permitir reconstruir o conteúdo editorial sem depender de cópia e colagem manual entre conversas.

A recuperação de imagens deve preservar a relação com o texto e com a mensagem original, evitando que os recursos visuais sejam tratados como arquivos isolados.

---

## 12. Princípio central

O Azimuth Editorial Extractor deve produzir uma base editorial rastreável, não apenas uma coleção de arquivos Markdown e imagens.

Cada elemento extraído precisa manter, sempre que possível, sua origem, posição, contexto e vínculo com os demais elementos da conversa.

A prioridade é preservar a fonte e sua estrutura. A organização editorial e a preparação para publicação vêm depois.

---

## 13. Escopo funcional e responsabilidades

### 13.1. Princípio de funcionamento

O Azimuth Editorial Extractor é uma ferramenta de captura, extração e organização de conteúdo. Não tem como objetivo realizar a revisão editorial ou determinar automaticamente a associação definitiva entre imagens e trechos do texto.

A automação deve preservar informações e evidências para permitir posterior conferência humana.

### 13.2. Responsabilidades do extrator

O sistema deverá:

- Capturar o conteúdo textual das mensagens relevantes.
- Preservar a ordem e a identificação das mensagens, quando disponíveis.
- Identificar cabeçalhos, módulos e seções.
- Capturar URLs e metadados dos recursos visuais.
- Preservar texto alternativo, dimensões e contexto próximo.
- Registrar a posição dos elementos na mensagem.
- Detectar possíveis duplicidades técnicas.
- Gerar manifestos estruturados.
- Registrar falhas, limitações e elementos não recuperados.
- Preservar a origem e a rastreabilidade dos dados.

### 13.3. Responsabilidades da revisão humana

A revisão editorial será responsável por:

- Confirmar a organização e a hierarquia do conteúdo.
- Revisar e aprovar os textos extraídos.
- Selecionar as imagens pertinentes.
- Associar imagens aos trechos correspondentes.
- Decidir a posição definitiva das imagens.
- Identificar imagens redundantes ou inadequadas.
- Aprovar os recursos destinados à publicação.

### 13.4. Tratamento de mensagens conversacionais

Mensagens de interação que não façam parte do conteúdo editorial deverão ser identificadas e excluídas da versão editorial derivada.

Exemplos:

- Você disse:
- ChatGPT disse:
- Prossiga.
- Continue.
- OK.
- Certo.
- Pode continuar.

A exclusão deverá ocorrer somente quando esses elementos forem identificados como rótulos de interface ou turnos conversacionais independentes.

A captura bruta deverá preservar os registros originais. Palavras e expressões semelhantes presentes em parágrafos, citações ou conteúdos didáticos deverão ser mantidas.

A lista de expressões deverá ser configurável.

### 13.5. Produtos gerados pelo processo

O processo deverá produzir três conjuntos distintos:

1. **Captura bruta:** conteúdo, mensagens, imagens, URLs e metadados preservados sem interpretação editorial.
2. **Manifesto de extração:** índice estruturado dos elementos encontrados e de suas respectivas origens.
3. **Pacote de revisão humana:** materiais organizados para conferência, seleção e aprovação editorial.

### 13.6. Critério de sucesso

O sucesso da extração será medido pela cobertura, preservação e rastreabilidade dos dados, e não pela capacidade de tomar decisões editoriais automaticamente.

Nenhuma associação editorial deverá ser considerada definitiva sem revisão humana.

---

**Projeto:** Azimuth Náutica  
**Ferramenta:** Azimuth Editorial Extractor  
**Projeto de referência:** Guia do Arrais-Amador  
**Finalidade:** extração, recuperação, organização e validação de conteúdo editorial produzido em conversas do ChatGPT.