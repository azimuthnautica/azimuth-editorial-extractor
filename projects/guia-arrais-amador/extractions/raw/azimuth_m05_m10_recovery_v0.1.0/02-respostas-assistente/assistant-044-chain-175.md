<!-- message_id: 117711b7-687c-4b94-a070-3658ff24ea9b | node_id: 117711b7-687c-4b94-a070-3658ff24ea9b | chain_index: 175 -->

Agora temos o documento de referência editorial correto: **Projeto Editorial 02 — Guia do Arrais-Amador**. Vou utilizá-lo como fonte principal para orientar a continuidade e evitar que a estrutura didática provisória seja confundida com o sumário aprovado. <FileCite ref_id="turn4file0" />

Há um ponto importante: o trabalho desenvolvido até agora avançou bastante nos Módulos 1 a 9, mas algumas seções foram ampliadas, reorganizadas ou não foram produzidas individualmente. Precisamos respeitar o projeto editorial original, não simplesmente considerar tudo concluído porque existe uma revisão geral.

## Estrutura oficial do projeto

<box border radius="lg" gap={3} padding={3}>
  <title size="xl">Guia do Arrais-Amador</title>
  <text color="secondary" size="sm">Manual ilustrado de regras, sinalização e segurança na navegação · 10 módulos</text>
  <divider color="subtle"/>
  {#each [
    ["01","Introdução à Navegação Amadora","6 tópicos"],
    ["02","Marinharia e Manobras","9 tópicos"],
    ["03","RIPEAM: Regras para Evitar Abalroamentos","12 tópicos"],
    ["04","Luzes e Marcas de Navegação","12 tópicos"],
    ["05","Balizamento Marítimo Brasileiro","12 tópicos"],
    ["06","Sinais de Perigo e Emergência","8 tópicos"],
    ["07","Segurança e Sobrevivência","9 tópicos"],
    ["08","Meteorologia e Condições de Navegação","9 tópicos"],
    ["09","Comunicações Náuticas","7 tópicos"],
    ["10","Revisão e Preparação para a Prova","8 tópicos"]
  ] as item}
    <row align="center" gap={3}>
      <title color="secondary" size="lg" tabularNums>{item[0]}</title>
      <box flex="1" gap={0}>
        **{item[1]}**
        <text color="secondary" size="xs">{item[2]}</text>
      </box>
    </row>
  {/each}
</box>

## Diretrizes que vamos preservar

1. **Público:** candidatos à habilitação de Arrais-Amador, nível básico e introdutório.
2. **Abordagem:** didática, visual e objetiva.
3. **Aprendizagem:** ilustrações explicativas, diagramas de decisão, tabelas de consulta rápida e exemplos práticos.
4. **Referências:** NORMAM-211/DPC vigente, RIPEAM-72, IALA Região B, publicações DHN e programa oficial do exame.
5. **Formato:** e-book ilustrado em PDF A4, com estimativa de 65–85 páginas.

## O que isso muda na continuidade

O próximo módulo previsto não é outro módulo técnico: é o **Módulo 10 — Revisão e Preparação para a Prova**, com:

- Resumo das regras do RIPEAM.
- Tabela geral de luzes e marcas.
- Quadro-resumo do balizamento.
- Tabela de sinais de perigo.
- Glossário náutico ilustrado.
- Erros comuns em questões de prova.
- Simulado de revisão.
- Gabarito comentado.

Minha recomendação editorial é não começar imediatamente a redação do Módulo 10. Primeiro, precisamos fazer uma conferência de integridade: confrontar o que já foi produzido com os tópicos originais, especialmente as lacunas identificadas nos Módulos 8 e 9 e as diferenças de organização dos demais módulos.

**A partir de agora, este documento é nossa referência editorial de controle.** Não vou inventar novos tópicos nem alterar o sumário sem deixar isso explícito.
