<!-- message_id: 0fdcf2b8-54a7-4f00-9edb-7288f8d00a07 | node_id: 0fdcf2b8-54a7-4f00-9edb-7288f8d00a07 | chain_index: 163 -->

# 9.6 — Comunicação com Estações Costeiras

## 9.6.1. Introdução

Durante a navegação, o comandante pode precisar entrar em contato com uma estação localizada em terra para obter informações, comunicar uma ocorrência ou solicitar determinado serviço de radiocomunicação.

Essas estações fazem parte do sistema de comunicações marítimas e podem desempenhar funções importantes para a segurança da navegação.

A comunicação com estações costeiras exige que o navegante conheça:

- O que é uma estação costeira e quais serviços pode prestar.
- Como identificar e chamar uma estação.
- Como transmitir sua posição e a finalidade do contato.
- Como selecionar o canal de comunicação adequado.
- Quais são as limitações de alcance e cobertura.
- Como proceder quando não há resposta.

**Um ponto importante:** uma estação costeira não é necessariamente uma central de salvamento. Sua capacidade de prestar informações, receber mensagens ou coordenar uma resposta depende de sua finalidade, área de cobertura e estrutura operacional.

## 9.6.2. O que são estações costeiras?

Uma estação costeira é uma estação terrestre do Serviço Móvel Marítimo destinada a estabelecer comunicações com estações de embarcações.

Ela pode operar em VHF ou em outras faixas de frequência, de acordo com sua autorização e finalidade.

Entre suas possíveis funções estão:

1. Receber chamadas de embarcações.
2. Transmitir informações de segurança marítima.
3. Prestar serviços de comunicação autorizados.
4. Receber comunicações relacionadas a situações de perigo, urgência e segurança.
5. Encaminhar mensagens ou informações às autoridades e serviços competentes, conforme sua atribuição.

<AsyncImageGroup query={["coastal maritime VHF radio station antenna tower coastline","maritime coast radio operator communication console VHF","Brazil maritime coastal radio station antenna sea"]} aspectRatio="5:4" layout="bento"/>

Uma estação costeira pode ser operada por diferentes entidades, conforme o serviço oferecido. Portanto, não se deve presumir que todas tenham as mesmas atribuições ou disponibilidade.

## 9.6.3. Rede Nacional de Estações Costeiras — RENEC

No Brasil, a Rede Nacional de Estações Costeiras (RENEC), operada pela Embratel, integra o sistema de comunicações marítimas e tem papel importante no recebimento e encaminhamento de comunicações de embarcações.

Entre as comunicações relacionadas à salvaguarda da vida humana no mar estão:

- Pedidos de socorro.
- Informações sobre homem ao mar.
- Relatos de naufrágios e embarcações desaparecidas.
- Consultas médicas de urgência.
- Avisos sobre perigos à navegação.
- Informações meteorológicas marítimas.

A Marinha informa que a RENEC opera em VHF e HF e pode retransmitir alertas de emergência ao SALVAMAR responsável pela região. <Cite refs={["turn828096search2","turn828096search10"]}/>

### Como funciona o encaminhamento de um pedido de socorro?

<box border radius="lg" padding={3} gap={2}>
  <box background="surface-secondary" radius="md" padding={3} align="center">
    <icon name="ship" size="xl"/>
    **Embarcação em perigo**
    <text color="secondary" size="xs">Transmite o pedido de socorro</text>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="surface-secondary" radius="md" padding={3} align="center">
    <icon name="radio-tower" size="xl"/>
    **Estação costeira / RENEC**
    <text color="secondary" size="xs">Recebe e encaminha o alerta</text>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="surface-secondary" radius="md" padding={3} align="center">
    <icon name="life-buoy" size="xl"/>
    **SALVAMAR**
    <text color="secondary" size="xs">Recebe o alerta e coordena a resposta SAR conforme o caso</text>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="surface-secondary" radius="md" padding={3} align="center">
    <icon name="ship" size="xl"/>
    **Meios de busca e salvamento**
    <text color="secondary" size="xs">Embarcações, aeronaves e outros recursos acionados</text>
  </box>
</box>

Esse fluxo é uma representação simplificada. O alerta também pode chegar diretamente ao sistema de busca e salvamento por outros meios, inclusive sistemas GMDSS e telefone de emergência marítima.

## 9.6.4. Diferença entre estação costeira e SALVAMAR

Essas duas estruturas não devem ser confundidas.

| Estrutura | Função principal |
|---|---|
| Estação costeira | Estabelecer comunicações com embarcações e prestar os serviços autorizados. |
| RENEC | Rede de estações costeiras que permite comunicações marítimas e encaminhamento de alertas. |
| SALVAMAR | Serviço de busca e salvamento marítimo da Marinha, responsável pela coordenação de operações SAR. |
| Capitania dos Portos | Autoridade marítima local, com atribuições de segurança da navegação, fiscalização e outras competências. |

O SALVAMAR não é simplesmente um canal de rádio para consultas de rotina. Sua missão é coordenar o socorro a pessoas em perigo no mar e nas vias navegáveis interiores, dentro da responsabilidade brasileira. <Cite refs={["turn828096search5","turn828096search9"]}/>

<box background="surface" border radius="lg" padding={3} gap={1}>
  **Emergência marítima no Brasil**

  <title size="2xl" color="success" tabularNums>185</title>
  Telefone de emergência marítima e fluvial da Marinha do Brasil.

  <text color="secondary" size="xs">Em uma emergência, utilize os meios disponíveis: rádio VHF, sistemas de alerta de socorro e telefone 185. Não dependa de um único meio de comunicação.</text>
  <text size="xs" color="secondary">Fonte: Marinha do Brasil — SALVAMAR. <Cite refs={["turn828096search10","turn828096search12"]}/></text>
</box>

## 9.6.5. Como chamar uma estação costeira

Antes de chamar uma estação costeira, o comandante deve identificar qual estação deseja contatar e verificar os canais ou frequências de operação divulgados para aquele serviço.

A chamada deve conter:

1. Identificação da estação costeira.
2. Identificação da embarcação.
3. Solicitação de contato.
4. Espera pela resposta.
5. Apresentação da finalidade da comunicação.

### Exemplo de chamada

<box border radius="lg" padding={3} gap={2}>
  **Chamada inicial**

  <text preserveWhitespace>{`ESTAÇÃO COSTEIRA [NOME],
ESTAÇÃO COSTEIRA [NOME].

AQUI É A EMBARCAÇÃO MAR AZUL,
MAR AZUL.

SOLICITO CONTATO.

CÂMBIO.`}</text>
  <divider color="subtle"/>
  **Resposta**

  <text preserveWhitespace>{`MAR AZUL, AQUI É ESTAÇÃO COSTEIRA [NOME].

RECEBIDO. INFORME SUA SOLICITAÇÃO.

CÂMBIO.`}</text>
  <divider color="subtle"/>
  **Identificação da finalidade**

  <text preserveWhitespace>{`ESTAÇÃO COSTEIRA [NOME], AQUI É MAR AZUL.

ESTAMOS NAVEGANDO NA REGIÃO DE CARAGUATATUBA
E SOLICITAMOS INFORMAÇÕES SOBRE O SERVIÇO
DISPONÍVEL PARA A ÁREA.

CÂMBIO.`}</text>
  <button block variant="outline" onClick={() => GenUI.copy("ESTAÇÃO COSTEIRA [NOME], ESTAÇÃO COSTEIRA [NOME].\nAQUI É A EMBARCAÇÃO MAR AZUL, MAR AZUL.\nSOLICITO CONTATO.\nCÂMBIO.")}>
    <icon name="copy" size="xs"/> Copiar chamada inicial
  </button>
</box>

O nome entre colchetes deve ser substituído pela identificação efetiva da estação. Não se deve inventar o nome de uma estação nem presumir que ela esteja disponível na região.

## 9.6.6. Informações que devem ser preparadas antes da chamada

Uma comunicação eficiente começa antes de pressionar o botão de transmissão.

O comandante deve ter à disposição as informações que provavelmente serão solicitadas pela estação costeira.

| Informação | O que informar |
|---|---|
| Identificação | Nome da embarcação, indicativo de chamada e MMSI, quando aplicáveis |
| Posição | Latitude e longitude ou referência geográfica precisa |
| Rumo | Direção aproximada de deslocamento |
| Velocidade | Velocidade atual, quando relevante |
| Pessoas a bordo | Número de tripulantes e passageiros |
| Finalidade | Motivo específico do contato |
| Condições | Estado da embarcação e condições relevantes de navegação |

**Cuidado com a posição:** não confunda latitude com longitude. Informe os hemisférios corretamente e, quando possível, utilize a posição obtida pelo GPS.

Uma posição incorreta pode comprometer a localização de uma embarcação em situação de emergência.

## 9.6.7. Alcance e limitações das comunicações VHF

O rádio VHF marítimo opera predominantemente por propagação em linha de visada.

Isso significa que o alcance depende principalmente da altura das antenas transmissora e receptora, além de obstáculos, relevo e condições de propagação.

<AsyncImage query="marine VHF radio line of sight propagation boat antenna coastal radio tower educational diagram" aspectRatio="16:9" width="100%"/>

Os principais fatores que influenciam o alcance são:

- Altura da antena da embarcação.
- Altura da antena da estação costeira.
- Potência de transmissão.
- Qualidade da antena, cabos e conectores.
- Obstáculos geográficos, como montanhas e elevações costeiras.
- Interferências e condições atmosféricas de propagação.

### Por que a altura da antena importa?

Uma antena instalada em posição elevada tende a ter maior alcance do que outra instalada muito próxima da superfície da água, porque sua linha de visada pode alcançar uma área maior.

Por isso, a antena VHF deve ser instalada corretamente, respeitando as recomendações do fabricante e as características da embarcação.

### VHF não é comunicação ilimitada

Não se deve presumir que um rádio VHF portátil ou fixo permita contato com qualquer estação costeira, independentemente da distância.

Se a embarcação estiver fora da cobertura de uma estação, pode não receber resposta mesmo que o equipamento esteja funcionando corretamente.

Para comunicações a distâncias maiores, existem outras tecnologias, como HF e sistemas de comunicação por satélite, conforme os equipamentos e serviços disponíveis.

## 9.6.8. O que fazer quando a estação costeira não responde?

A ausência de resposta não significa necessariamente que a estação esteja fora de operação.

Podem existir diferentes motivos:

- A embarcação está fora da área de cobertura.
- Há obstáculos entre as antenas.
- O canal ou frequência selecionado está incorreto.
- A estação não está operando naquele momento.
- Existe interferência.
- A antena ou o equipamento da embarcação apresenta problemas.

Procedimento recomendado:

1. Confirmar a identificação da estação.
2. Conferir o canal ou frequência de operação.
3. Verificar o volume, squelch e funcionamento do rádio.
4. Escutar novamente antes de transmitir.
5. Repetir a chamada de forma breve e espaçada, evitando transmissões excessivas.
6. Verificar se existe outro meio de contato divulgado pela estação.
7. Utilizar outros meios disponíveis se a informação for urgente.

<box border radius="lg" padding={3} gap={2}>
  <badge color="warning">Atenção operacional</badge>
  **Se houver perigo grave e iminente, não fique tentando estabelecer contato de rotina.**

  Utilize imediatamente o procedimento de socorro apropriado, incluindo MAYDAY no Canal 16 por radiotelefonia, quando disponível, e os demais meios de alerta acessíveis. A comunicação com uma estação costeira não deve atrasar o pedido de socorro.
</box>

## 9.6.9. Estações VTS e controle do tráfego marítimo

Em determinadas regiões portuárias e áreas de tráfego intenso existem sistemas denominados VTS (*Vessel Traffic Service*).

Esses serviços podem fornecer informações, organizar o fluxo de embarcações e contribuir para a segurança da navegação dentro de uma área VTS estabelecida.

<AsyncImage query="Vessel Traffic Service VTS maritime traffic control center radar monitors operators" aspectRatio="16:9" width="100%"/>

Entre suas funções, conforme a estrutura e as regras da área, podem estar:

- Acompanhamento do tráfego marítimo.
- Fornecimento de informações sobre movimentação de embarcações.
- Apoio à organização do tráfego.
- Comunicação de perigos e condições que afetem a navegação.
- Apoio à prevenção de acidentes.

### Estação costeira não é necessariamente VTS

Uma estação costeira comum não deve ser confundida com um centro VTS.

O VTS possui área de serviço delimitada, procedimentos próprios e requisitos operacionais específicos. Nem toda região costeira brasileira possui esse serviço.

O navegante deve consultar as publicações náuticas e as informações oficiais da área em que pretende navegar. <Cite refs={["turn828096search8"]}/>

## 9.6.10. Aplicação prática: navegação no litoral de Caraguatatuba

Imagine uma embarcação de esporte e recreio navegando na região de Caraguatatuba.

O comandante deseja obter informações sobre um serviço de comunicação costeira e as condições de navegação.

Antes de transmitir, deve:

1. Consultar as informações oficiais disponíveis para identificar os serviços e estações que atendem à região.
2. Verificar os canais e horários de operação divulgados.
3. Preparar sua identificação e posição atual.
4. Estabelecer contato no canal apropriado.
5. Explicar objetivamente a finalidade da chamada.
6. Anotar as informações recebidas e confirmar dados importantes.

<AsyncImageGroup query={["Caraguatatuba Sao Paulo coastline aerial view boats sea","Ilhabela Sao Paulo coastline maritime navigation boats","Sao Sebastiao channel Sao Paulo maritime traffic aerial"]} aspectRatio="5:4"/>

Um cuidado especial deve ser tomado na região de São Sebastião e Ilhabela: condições de tráfego, relevo costeiro e características locais podem influenciar tanto a navegação quanto a qualidade da comunicação VHF.

Não se deve presumir cobertura de rádio ou disponibilidade de atendimento em toda a costa apenas porque existe uma estação costeira na região mais ampla.

## 9.6.11. Erros comuns na comunicação com estações costeiras

| Erro | Consequência |
|---|---|
| Não conhecer a identificação da estação | Dificulta o estabelecimento do contato |
| Utilizar canal inadequado | Pode impedir a comunicação ou provocar interferência |
| Informar posição incompleta | Dificulta a localização da embarcação |
| Confundir estação costeira com SALVAMAR | Cria expectativa incorreta sobre o serviço |
| Presumir cobertura ilimitada de VHF | Pode deixar a embarcação sem comunicação |
| Não preparar a mensagem | Prolonga desnecessariamente a transmissão |
| Depender de um único equipamento | Aumenta a vulnerabilidade em caso de falha |
| Atrasar um MAYDAY tentando contato de rotina | Pode agravar uma situação de perigo |

## 9.6.12. Quadro-resumo

<box border radius="lg" padding={3} gap={2}>
  <title size="lg">Comunicação com estações costeiras</title>
  <list marker="number" gap={2}>
    <list-item>**Identifique a estação:** saiba quem deseja contatar.</list-item>
    <list-item>**Conheça o serviço:** verifique o que a estação efetivamente oferece.</list-item>
    <list-item>**Prepare os dados:** identificação, posição e finalidade.</list-item>
    <list-item>**Utilize o canal correto:** respeite a destinação e as regras de operação.</list-item>
    <list-item>**Seja objetivo:** transmita informações claras e completas.</list-item>
    <list-item>**Tenha alternativas:** VHF não garante cobertura em qualquer distância.</list-item>
  </list>
  <divider color="subtle"/>
  **Conceitos essenciais:**
  - RENEC: Rede Nacional de Estações Costeiras.
  - SALVAMAR: coordenação de busca e salvamento marítimo.
  - VTS: serviço de tráfego de embarcações em áreas estabelecidas.
  - VHF: comunicação predominantemente em linha de visada.
  - 185: telefone de emergência marítima e fluvial da Marinha.
</box>

## 9.6.13. Quiz de fixação

{@body const questions = [
{q:"O que é uma estação costeira?",a:["Uma estação móvel instalada em outra embarcação","Uma estação terrestre que se comunica com estações de navio","Um equipamento de navegação por satélite","Um tipo de boia de sinalização"],c:1,e:"A estação costeira é uma estação terrestre do Serviço Móvel Marítimo que estabelece comunicações com estações de embarcações."},
{q:"Qual é a função da RENEC?",a:["Controlar todas as embarcações de esporte e recreio","Substituir o GPS das embarcações","Integrar estações costeiras e permitir comunicações marítimas e encaminhamento de alertas","Fiscalizar diretamente todos os equipamentos VHF"],c:2,e:"A Rede Nacional de Estações Costeiras permite comunicações marítimas e pode encaminhar alertas de emergência ao sistema de busca e salvamento."},
{q:"Qual é a principal missão do SALVAMAR?",a:["Prestar serviços comerciais de comunicação","Coordenar operações de busca e salvamento","Autorizar canais de rádio","Fornecer previsões meteorológicas particulares"],c:1,e:"O SALVAMAR coordena operações de busca e salvamento destinadas à preservação da vida humana no mar e nas vias navegáveis interiores."},
{q:"Qual é o telefone de emergência marítima e fluvial divulgado pela Marinha do Brasil?",a:["190","192","185","193"],c:2,e:"O número 185 é divulgado pela Marinha para emergências marítimas e fluviais."},
{q:"Qual informação é especialmente importante ao solicitar auxílio?",a:["A cor preferida do comandante","A posição geográfica da embarcação","O modelo do celular dos passageiros","O nome do restaurante mais próximo"],c:1,e:"A posição precisa permite que a estação e os serviços de salvamento identifiquem a localização da embarcação."},
{q:"Por que o alcance do VHF é limitado?",a:["Porque funciona exclusivamente por satélite","Porque sua propagação é predominantemente em linha de visada","Porque não utiliza antenas","Porque funciona apenas durante o dia"],c:1,e:"O alcance depende da altura das antenas, obstáculos, potência e condições de propagação."},
{q:"O que deve ser feito se uma estação costeira não responder?",a:["Transmitir continuamente sem pausas","Desligar o rádio imediatamente","Verificar equipamento, canal, cobertura e outros meios de contato","Abandonar a embarcação"],c:2,e:"É necessário verificar as condições técnicas e operacionais e procurar meios alternativos, especialmente quando a comunicação é importante."},
{q:"Uma embarcação está em perigo grave e iminente. O comandante tenta chamar uma estação costeira de rotina, mas não recebe resposta. Qual é a conduta correta?",a:["Continuar tentando indefinidamente","Aguardar até o próximo dia","Transmitir imediatamente o pedido de socorro pelo procedimento adequado","Encerrar a comunicação e continuar navegando"],c:2,e:"O contato de rotina não pode atrasar um pedido de socorro. Deve-se utilizar MAYDAY e os demais meios de alerta disponíveis."},
{q:"Qual é a diferença fundamental entre uma estação costeira comum e um VTS?",a:["Não existe diferença","O VTS é um serviço estruturado de tráfego marítimo em área definida","O VTS é sempre uma estação de embarcação","A estação costeira só pode transmitir mensagens meteorológicas"],c:1,e:"O VTS possui área de serviço e procedimentos específicos para contribuir com a segurança e a organização do tráfego marítimo."}
]}
{@body const [answers,setAnswers] = DIL.useState({})}
{@body const [graded,setGraded] = DIL.useState(false)}
{@body const score = questions.reduce((n,q,i)=>n+(answers[i]===String(q.c)?1:0),0)}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Avaliação — Seção 9.6**
    <badge color="info">{Object.keys(answers).length}/{questions.length} respondidas</badge>
  </row>
  <box background="surface-tertiary" height="6px" radius="full" clip>
    <box background="surface-inverted" height="6px" radius="full" width={`${Object.keys(answers).length/questions.length*100}%`}/>
  </box>
  {#each questions as q,i}
    <box key={i} gap={2}>
      **{i+1}. {q.q}**
      <radio-group direction="col" value={answers[i]??""} disabled={graded} onChange={v=>setAnswers(p=>({...p,[i]:v}))}>
        {#each q.a as a,j}
          <radio value={String(j)}>{String.fromCharCode(65+j)}. {a}</radio>
        {/each}
      </radio-group>
      {#if graded}
        <box background="surface-secondary" radius="md" padding={2} gap={1}>
          <row align="center" gap={2}>
            {#if answers[i]===String(q.c)}
              <icon name="check-circle-filled" color="success"/>
              <text color="success" weight="semibold" size="sm">Correto</text>
            {:else}
              <icon name="x-circle" color="danger"/>
              <text color="danger" weight="semibold" size="sm">Incorreto — resposta: {String.fromCharCode(65+q.c)}</text>
            {/if}
          </row>
          <text size="sm">{q.e}</text>
        </box>
      {/if}
    </box>
    {#if i!==questions.length-1}
      <divider color="subtle"/>
    {/if}
  {/each}
  {#if graded}
    <box background="surface-secondary" radius="lg" padding={3} gap={2}>
      <title size="2xl" color={score>=7?"success":"default"} tabularNums>{score}/{questions.length}</title>
      **{score>=8?"Excelente domínio do assunto.":score>=6?"Resultado razoável. Revise os pontos incorretos.":"É necessário revisar esta seção."}**
      <text color="secondary" size="sm">Aproveitamento: {Math.round(score/questions.length*100)}%</text>
      <button block variant="outline" onClick={()=>{setAnswers({});setGraded(false)}}>Refazer avaliação</button>
    </box>
  {:else}
    <button block disabled={Object.keys(answers).length!==questions.length} onClick={()=>setGraded(true)}>Corrigir avaliação</button>
  {/if}
</box>

## Referências técnicas

- **Anatel — Ato nº 883/2024, com alterações posteriores:** requisitos técnicos do Serviço Móvel Marítimo, frequências VHF, canais, estações costeiras e procedimentos de operação. <Cite refs={["turn828096search0","turn828096search1"]}/>
- **Anatel — Resolução nº 777/2025:** disposições sobre o Serviço Limitado Móvel Marítimo. <Cite refs={["turn828096search3"]}/>
- **Marinha do Brasil — RENEC:** informações sobre a Rede Nacional de Estações Costeiras e o encaminhamento de alertas. <Cite refs={["turn828096search2","turn828096search10"]}/>
- **Marinha do Brasil — SALVAMAR:** missão, estrutura e meios de acionamento do serviço de busca e salvamento. <Cite refs={["turn828096search5","turn828096search6","turn828096search12"]}/>
- **Marinha do Brasil — Normas para VTS:** requisitos e organização dos serviços de tráfego de embarcações. <Cite refs={["turn828096search8"]}/>

---

<badge color="success">Seção 9.6 concluída</badge>

A próxima seção será **9.7 — Equipamentos de Comunicação e Sinalização**, abordando rádio VHF fixo e portátil, antenas, DSC, MMSI, EPIRB, SART e outros recursos de comunicação e alerta utilizados na segurança da navegação.
