Comparei os dois ZIPs considerando os caminhos relativos, e não apenas os nomes dos arquivos.

**Resultado: existem diferenças nos arquivos com nomes repetidos.** Não são cópias idênticas.

### 1. Resultado da comparação

<box border radius="lg" padding={3} gap={3}>
  <grid columns={2} gap={3}>
    <grid-item>
      <title size="2xl" color="success" tabularNums>14</title>
      <text color="secondary" size="xs">Arquivos com mesmo caminho, mas conteúdo diferente</text>
    </grid-item>
    <grid-item>
      <title size="2xl" tabularNums>11</title>
      <text color="secondary" size="xs">Arquivos exclusivos da exportação parcial</text>
    </grid-item>
    <grid-item>
      <title size="2xl" tabularNums>2</title>
      <text color="secondary" size="xs">Arquivos exclusivos da complementar</text>
    </grid-item>
    <grid-item>
      <title size="2xl" tabularNums>0</title>
      <text color="secondary" size="xs">Duplicatas idênticas</text>
    </grid-item>
  </grid>
</box>

Os seis módulos repetidos apresentam diferenças:

| Arquivo | Exportação parcial | Complementar |
|---|---:|---:|
| Módulo 05 | 27 linhas | 49 linhas |
| Módulo 06 | 20 linhas | 41 linhas |
| Módulo 07 | 21 linhas | 34 linhas |
| Módulo 08 | 21 linhas | 46 linhas |
| Módulo 09 | 19 linhas | 51 linhas |
| Módulo 10 | 22 linhas | 70 linhas |

Isso não significa que a versão maior seja necessariamente melhor ou mais completa. São registros com conteúdos e níveis de detalhamento diferentes.

### 2. ZIP consolidado

<badge color="success">Consolidação concluída</badge>

Criei um único pacote com:

- `ORIGINAIS/`: os dois conjuntos originais preservados.
- `ARQUIVOS-UNIFICADOS/`: arquivos exclusivos, sem conflitos.
- `DUPLICADOS-COM-DIFERENCAS/`: as duas versões de cada arquivo divergente, sem sobrescrever nenhuma.
- `00-RELATORIO-COMPARACAO.md`: relatório com todos os resultados.

<box border radius="lg" padding={3} gap={2}>
  <row align="center">
    <icon name="file-archive" size="2xl"/>
    **GUIA-ARRAIS-AMADOR-CONSOLIDADO.zip**
  </row>
  <text color="secondary" size="xs">Pacote consolidado com os arquivos originais e as divergências preservadas.</text>
  [<icon name="download" inline size="sm"/> Baixar ZIP consolidado](sandbox:/mnt/data/GUIA-ARRAIS-AMADOR-CONSOLIDADO.zip)
</box>

### 3. Minha recomendação

Não escolha automaticamente os arquivos maiores. Primeiro precisamos comparar as diferenças dos módulos 05 a 10 e decidir o que deve ser aproveitado de cada versão.

O objetivo é produzir um manuscrito único, sem perder conteúdo, sem duplicações e sem transformar resumos em capítulos supostamente completos.
