As imagens exigem um tratamento separado. O arquivo `conversations.json` não garante que todas as imagens originais estejam preservadas em formato utilizável.

Precisamos distinguir três situações:

### 1. Imagens anexadas por você
Fotografias, diagramas e ilustrações enviados durante a produção podem estar disponíveis no pacote de exportação, dependendo de como foram armazenados e incluídos no histórico.

### 2. Imagens geradas pelo ChatGPT
Precisamos verificar se os arquivos originais foram incluídos na exportação. O registro textual da conversa pode preservar a referência à imagem, mas não necessariamente o arquivo binário.

### 3. Imagens apenas descritas ou solicitadas
Se uma seção contém uma indicação como `[Inserir imagem: luzes de navegação]`, mas a imagem nunca foi efetivamente criada ou anexada, teremos de produzi-la posteriormente.

## Como vamos preservar o material visual

Minha proposta é criar uma estrutura como esta:

<box border radius="lg" padding={3} gap={2}>
  <row align="center" gap={2}>
    <icon name="folder" color="secondary" size="lg"/>
    **GUIA-ARRAIS-AMADOR**
  </row>
  <box padding={{left:4}} gap={2}>
    <row align="center" gap={2}>
      <icon name="folder" color="secondary"/> 01-modulos
    </row>
    <row align="center" gap={2}>
      <icon name="folder" color="secondary"/> 02-imagens
    </row>
    <box padding={{left:4}} gap={1}>
      <text color="secondary" size="sm">modulo-01/</text>
      <text color="secondary" size="sm">modulo-02/</text>
      <text color="secondary" size="sm">modulo-03/</text>
      <text color="secondary" size="sm">...</text>
    </box>
    <row align="center" gap={2}>
      <icon name="file-text" color="secondary"/> README.md
    </row>
    <row align="center" gap={2}>
      <icon name="file-text" color="secondary"/> inventario-imagens.md
    </row>
  </box>
</box>

Cada imagem será associada ao módulo e à seção correspondentes. Também registraremos imagens não recuperadas, para que não sejam confundidas com material inexistente.

**Minha recomendação:** exporte o histórico completo antes de começar qualquer reconstrução. Vamos verificar primeiro quais textos e imagens realmente sobreviveram à exportação. Só depois decidiremos o que precisa ser recuperado ou produzido novamente.
