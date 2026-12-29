<!-- message_id: 086d379c-d51b-4467-8fb2-6cb3536c63f6 | node_id: 086d379c-d51b-4467-8fb2-6cb3536c63f6 | chain_index: 231 -->

# Módulo 9 — Comunicações Náuticas

## 9.4 — Procedimentos MAYDAY, PAN-PAN e SÉCURITÉ

Na comunicação marítima, nem toda situação de risco exige uma chamada de socorro. Uma falha mecânica, uma pessoa ferida ou um aviso sobre um perigo à navegação podem exigir níveis diferentes de prioridade.

Para organizar essas comunicações, são utilizados três sinais internacionais:

- **MAYDAY:** situação de perigo grave e iminente, com necessidade de assistência imediata.
- **PAN-PAN:** situação de urgência relacionada à segurança de uma embarcação ou de pessoas, mas que ainda não caracteriza perigo grave e iminente.
- **SÉCURITÉ:** transmissão de informação importante para a segurança da navegação, como avisos meteorológicos ou perigos à navegação.

A escolha correta do sinal ajuda as estações costeiras, embarcações próximas e serviços de busca e salvamento a reconhecer a prioridade da mensagem.

### 9.4.1 Os três níveis de comunicação

<box border radius="lg" gap={3} padding={3}>
  <row align="center" gap={3}>
    <box background="rgba(220,65,65,0.12)" radius="lg" size="52px" align="center" justify="center">
      <icon name="life-buoy" color="danger" size="2xl"/>
    </box>
    <box flex="1" gap={1}>
      **MAYDAY**
      <badge color="danger">Socorro — prioridade máxima</badge>
      <text size="sm">Perigo grave e iminente. É necessária assistência imediata.</text>
    </box>
  </row>
  <divider color="subtle"/>
  <row align="center" gap={3}>
    <box background="rgba(217,145,45,0.12)" radius="lg" size="52px" align="center" justify="center">
      <icon name="alert-triangle" color="warning" size="2xl"/>
    </box>
    <box flex="1" gap={1}>
      **PAN-PAN**
      <badge color="warning">Urgência</badge>
      <text size="sm">Situação muito urgente relacionada à segurança de uma embarcação ou pessoa, sem caracterizar necessariamente perigo grave e iminente.</text>
    </box>
  </row>
  <divider color="subtle"/>
  <row align="center" gap={3}>
    <box background="rgba(45,130,190,0.12)" radius="lg" size="52px" align="center" justify="center">
      <icon name="radio-tower" color="info" size="2xl"/>
    </box>
    <box flex="1" gap={1}>
      **SÉCURITÉ**
      <badge color="info">Segurança</badge>
      <text size="sm">Informação importante sobre segurança da navegação ou aviso meteorológico.</text>
    </box>
  </row>
</box>

A classificação deve considerar a gravidade real da situação, e não apenas o tipo de ocorrência. Uma falha mecânica, por exemplo, pode exigir PAN-PAN ou MAYDAY, dependendo do risco de colisão, encalhe, naufrágio ou ameaça à vida. <Cite refs={["turn779023search50","turn779023search48"]}/>

### 9.4.2 MAYDAY — chamada de socorro

O sinal MAYDAY é utilizado quando uma embarcação, aeronave ou pessoa está ameaçada por perigo grave e iminente e necessita de assistência imediata.

Exemplos de situações:

- Embarcação afundando ou em risco iminente de naufrágio.
- Incêndio de grandes proporções a bordo.
- Colisão com risco à vida humana.
- Embarcação virada ou à deriva em condições perigosas.
- Pessoa ao mar em situação crítica que exija socorro imediato.

**Estrutura da chamada**

O sinal MAYDAY deve ser pronunciado três vezes no início da transmissão.

Em seguida, o operador informa:

1. Identificação da embarcação.
2. Posição.
3. Natureza do perigo.
4. Assistência necessária.
5. Outras informações que facilitem o salvamento.

<Cite refs={["turn779023search49","turn908804view0"]}/>

<box border={{size:1,color:"#D97757"}} radius="lg" padding={3} gap={2}>
  <row align="center">
    <icon name="radio" color="danger" size="lg"/>
    **Exemplo didático — MAYDAY**
  </row>
  **MAYDAY, MAYDAY, MAYDAY.**

  THIS IS — embarcação MAR AZUL.

  MAYDAY.

  Posição: latitude 23° 30' Sul, longitude 45° 05' Oeste.

  Natureza do perigo: incêndio a bordo, com propagação para o compartimento do motor.

  Assistência necessária: solicito socorro imediato e apoio para combate ao incêndio.

  Pessoas a bordo: quatro.

  OVER.
  <text color="secondary" size="xs">Coordenadas e embarcação fictícias. Exemplo exclusivamente didático.</text>
</box>

**Prioridade:** o tráfego de socorro MAYDAY tem prioridade sobre todas as demais comunicações. As estações que o recebem não devem transmitir mensagens capazes de interferir. <Cite refs={["turn779023search50","turn779023search51"]}/>

### 9.4.3 PAN-PAN — chamada de urgência

PAN-PAN é utilizado quando existe uma situação muito urgente relacionada à segurança de uma embarcação ou de uma pessoa, mas que não atinge o nível de perigo grave e iminente que caracteriza o MAYDAY.

Exemplos:

- Falha de motor em uma área com tráfego intenso, sem perigo imediato de naufrágio.
- Problema médico a bordo que exige assistência urgente.
- Perda de capacidade de manobra, mas sem ameaça imediata à vida.
- Embarcação à deriva em situação que pode evoluir para perigo.

A situação precisa ser acompanhada. Se o risco aumentar e passar a representar perigo grave e iminente, o comandante deve elevar a comunicação para MAYDAY.

**Estrutura da chamada**

O procedimento radiotelefônico padrão apresenta:

- PAN-PAN, repetido três vezes.
- ALL STATIONS, repetido três vezes, quando a chamada é geral.
- THIS IS.
- Identificação da embarcação.
- Posição.
- Descrição da situação de urgência.
- Assistência ou orientação necessária.

<Cite refs={["turn908804view0","turn779023search50"]}/>

<box border radius="lg" padding={3} gap={2}>
  <row align="center">
    <icon name="radio" color="warning" size="lg"/>
    **Exemplo didático — PAN-PAN**
  </row>
  **PAN-PAN, PAN-PAN, PAN-PAN.**

  ALL STATIONS, ALL STATIONS, ALL STATIONS.

  THIS IS — embarcação MAR AZUL.

  Posição: latitude 23° 30' Sul, longitude 45° 05' Oeste.

  Estamos com falha no sistema de propulsão e à deriva.

  Solicitamos assistência para reboque.

  Pessoas a bordo: quatro.

  OVER.
  <text color="secondary" size="xs">Exemplo fictício. A classificação como urgência pressupõe que a situação ainda não represente perigo grave e iminente.</text>
</box>

**Prioridade:** o tráfego PAN-PAN tem prioridade sobre as comunicações de rotina e de segurança, mas fica abaixo do tráfego MAYDAY. <Cite refs={["turn779023search50","turn779023search51"]}/>

### 9.4.4 SÉCURITÉ — chamada de segurança

SÉCURITÉ é utilizado para anunciar uma mensagem importante sobre segurança da navegação ou um aviso meteorológico relevante.

Não é uma chamada de pedido de socorro. Seu objetivo é alertar outras embarcações sobre uma condição que pode representar risco à navegação.

Exemplos:

- Presença de objeto perigoso ou destroços flutuantes.
- Identificação de obstáculo ou perigo à navegação.
- Aviso de condições meteorológicas perigosas.
- Informação relevante sobre restrições ou condições de navegação em determinada área.

**Estrutura da chamada**

1. SÉCURITÉ, repetido três vezes.
2. ALL STATIONS ou identificação das embarcações ou área a que a mensagem se destina.
3. THIS IS.
4. Identificação da estação transmissora.
5. Texto do aviso de segurança.

<Cite refs={["turn908804view0","turn908804view1"]}/>

<box border radius="lg" padding={3} gap={2}>
  <row align="center">
    <icon name="radio" color="info" size="lg"/>
    **Exemplo didático — SÉCURITÉ**
  </row>
  **SÉCURITÉ, SÉCURITÉ, SÉCURITÉ.**

  ALL STATIONS, ALL STATIONS, ALL STATIONS.

  THIS IS — embarcação MAR AZUL.

  Atenção: destroços flutuantes identificados nas proximidades da entrada de um canal de navegação.

  Posição: latitude 23° 30' Sul, longitude 45° 05' Oeste.

  Recomenda-se atenção redobrada na área.

  OVER.
  <text color="secondary" size="xs">Exemplo fictício. Um aviso real deve identificar precisamente o perigo e sua localização.</text>
</box>

### 9.4.5 Comparação dos três procedimentos

| Característica | MAYDAY | PAN-PAN | SÉCURITÉ |
|---|---|---|---|
| Tipo | Socorro | Urgência | Segurança |
| Gravidade | Perigo grave e iminente | Situação urgente | Informação de segurança |
| Assistência imediata | Necessária | Pode ser necessária | Não é o objetivo da chamada |
| Repetição inicial | 3 vezes | 3 vezes | 3 vezes |
| Prioridade | Máxima | Abaixo de MAYDAY | Abaixo de PAN-PAN |
| Exemplo | Naufrágio iminente | Falha de motor sem perigo iminente | Destroços na rota |

### 9.4.6 Utilização do DSC nas chamadas de emergência

Quando a embarcação dispõe de equipamento VHF com DSC, os procedimentos digitais podem ser utilizados para transmitir alertas de socorro, urgência e segurança.

O DSC utiliza o canal 70, na frequência de 156,525 MHz. A comunicação radiotelefônica subsequente é realizada no canal apropriado, normalmente o canal 16 para o tráfego de emergência em VHF.

<AsyncImage query="marine VHF DSC radio distress urgency safety digital call menu display" aspectRatio="16:9" width="100%"/>

É importante compreender a diferença:

| Procedimento | Comunicação |
|---|---|
| DSC | Transmissão digital do alerta. |
| Radiotelefonia | Mensagem falada que complementa o alerta. |

O alerta DSC não elimina a necessidade de transmitir as informações da ocorrência por voz, conforme o procedimento aplicável.

**Atenção:** o acionamento de um alerta DSC deve seguir o manual do equipamento e os procedimentos regulamentares. Nunca realize testes de socorro em frequências operacionais. <Cite refs={["turn779023search0","turn779023search2","turn779023search49"]}/>

### 9.4.7 O que fazer ao receber cada sinal?

<box border radius="lg" padding={3} gap={3}>
  **MAYDAY recebido**
  - Interromper transmissões que possam interferir.
  - Manter escuta.
  - Registrar posição e natureza do perigo.
  - Acompanhar a coordenação do socorro.
  - Avaliar a possibilidade de prestar auxílio com segurança.
  <divider color="subtle"/>
  **PAN-PAN recebido**
  - Interromper comunicações de rotina que possam interferir.
  - Acompanhar a mensagem.
  - Identificar a necessidade de assistência.
  - Seguir as orientações da estação responsável.
  <divider color="subtle"/>
  **SÉCURITÉ recebido**
  - Manter escuta.
  - Registrar o aviso e sua área de aplicação.
  - Avaliar o impacto sobre a rota.
  - Adotar as medidas necessárias para evitar o perigo.
</box>

As estações que recebem sinais de socorro, urgência ou segurança devem evitar transmissões que possam prejudicar sua recepção. <Cite refs={["turn779023search51","turn779023search48"]}/>

### 9.4.8 Cuidados e erros comuns

| Erro | Procedimento correto |
|---|---|
| Usar MAYDAY para qualquer falha mecânica. | Avaliar a gravidade e o risco real. |
| Usar PAN-PAN quando já existe perigo grave e iminente. | Transmitir MAYDAY. |
| Usar SÉCURITÉ para solicitar reboque. | Utilizar o sinal correspondente à situação de urgência ou socorro. |
| Omitir a posição. | Informar coordenadas ou referência geográfica precisa. |
| Transmitir mensagens longas e confusas. | Priorizar informações essenciais e falar claramente. |
| Continuar conversas de rotina durante uma emergência. | Respeitar a prioridade do tráfego de emergência. |
| Utilizar alertas DSC para testes improvisados. | Seguir os procedimentos específicos de teste e manutenção. |

### 9.4.9 Diagrama de decisão

<box border radius="lg" padding={3} gap={2} align="center">
  <box background="surface-secondary" radius="md" padding={3} width="100%" align="center">
    **Qual é a situação a bordo?**
  </box>
  <icon name="arrow-down" color="secondary" size="lg"/>
  <box border radius="md" padding={3} width="100%" align="center">
    **Existe perigo grave e iminente, exigindo assistência imediata?**
  </box>
  <grid columns={2} gap={2}>
    <grid-item>
      <box align="center" gap={1}>
        <badge color="danger">SIM</badge>
        <icon name="arrow-down" color="danger"/>
        <box background="rgba(220,65,65,0.12)" radius="md" padding={3} width="100%" align="center">
          **MAYDAY**
          <text size="xs" textAlign="center">Socorro imediato</text>
        </box>
      </box>
    </grid-item>
    <grid-item>
      <box align="center" gap={1}>
        <badge color="success">NÃO</badge>
        <icon name="arrow-down" color="success"/>
        <box background="surface-secondary" radius="md" padding={3} width="100%" align="center">
          **Existe uma situação urgente?**
          <text size="xs" textAlign="center">Segurança de embarcação ou pessoa</text>
        </box>
        <icon name="arrow-down" color="secondary"/>
        <box background="rgba(217,145,45,0.12)" radius="md" padding={3} width="100%" align="center">
          **PAN-PAN**
          <text size="xs" textAlign="center">Urgência</text>
        </box>
        <text size="xs" color="secondary">Se não, mas há informação importante de segurança:</text>
        <box background="rgba(45,130,190,0.12)" radius="md" padding={3} width="100%" align="center">
          **SÉCURITÉ**
          <text size="xs" textAlign="center">Aviso de segurança</text>
        </box>
      </box>
    </grid-item>
  </grid>
  <text color="secondary" size="xs">Esquema didático. A classificação deve acompanhar a evolução da ocorrência e não deve atrasar um pedido de socorro.</text>
</box>

### 9.4.10 Quiz de fixação

{@body const qs=[{q:"Qual sinal deve ser utilizado quando uma embarcação está em perigo grave e iminente e precisa de assistência imediata?",a:["SÉCURITÉ","PAN-PAN","MAYDAY","ROTINA"],c:2,e:"MAYDAY é o sinal internacional de socorro e possui prioridade máxima."},{q:"Uma embarcação apresenta falha de motor, está à deriva, mas ainda não corre perigo grave e iminente. Qual sinal pode ser apropriado?",a:["PAN-PAN","MAYDAY obrigatoriamente","SÉCURITÉ","Nenhum sinal pode ser usado"],c:0,e:"PAN-PAN comunica uma situação de urgência relacionada à segurança, desde que não exista perigo grave e iminente."},{q:"Qual é a finalidade do sinal SÉCURITÉ?",a:["Solicitar reboque","Informar perigo grave à própria embarcação","Transmitir aviso importante de segurança à navegação","Comunicar uma conversa de rotina"],c:2,e:"SÉCURITÉ anuncia informações importantes para a segurança da navegação ou avisos meteorológicos."},{q:"Qual sinal tem prioridade sobre todos os demais?",a:["PAN-PAN","SÉCURITÉ","MAYDAY","Chamada de rotina"],c:2,e:"O tráfego de socorro MAYDAY tem prioridade sobre todas as outras comunicações."},{q:"Quantas vezes os sinais MAYDAY, PAN-PAN e SÉCURITÉ são repetidos na abertura de suas chamadas?",a:["Uma vez","Duas vezes","Três vezes","Quatro vezes"],c:2,e:"Os três sinais são transmitidos três vezes no início da chamada radiotelefônica."},{q:"Qual canal é utilizado para chamadas DSC em VHF?",a:["Canal 13","Canal 16","Canal 68","Canal 70"],c:3,e:"O canal 70, em 156,525 MHz, é reservado às chamadas seletivas digitais."}]}
{@body const [answers,setAnswers]=DIL.useState({})}
{@body const [graded,setGraded]=DIL.useState(false)}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Avaliação — Módulo 9.4**
    <badge color="info">{Object.keys(answers).length}/6 respondidas</badge>
  </row>
  {#each qs as q,i}
    <box gap={2}>
      **{i+1}. {q.q}**
      <radio-group direction="col" value={answers[i]===undefined?"":String(answers[i])} disabled={graded} onChange={v=>setAnswers(p=>({...p,[i]:Number(v)}))}>
        {#each q.a as a,j}
          <radio value={String(j)}>{a}</radio>
        {/each}
      </radio-group>
      {#if graded}
        <box background="surface-secondary" radius="md" padding={2} gap={1}>
          <row align="center" gap={2}>
            {#if answers[i]===q.c}
              <icon name="check-circle-filled" color="success"/>
              **Correto**
            {:else}
              <icon name="x-circle" color="danger"/>
              **Incorreto — resposta: {q.a[q.c]}**
            {/if}
          </row>
          <text size="sm">{q.e}</text>
        </box>
      {/if}
    </box>
    {#if i!==qs.length-1}
      <divider color="subtle"/>
    {/if}
  {/each}
  {#if graded}
    <title size="xl" tabularNums>{qs.filter((q,i)=>answers[i]===q.c).length} de 6 acertos</title>
    <button block variant="outline" onClick={()=>{setAnswers({});setGraded(false)}}>Refazer avaliação</button>
  {:else}
    <button block disabled={Object.keys(answers).length!==6} onClick={()=>setGraded(true)}>Corrigir respostas</button>
  {/if}
</box>

### Referências técnicas

- <Link ref="turn779023search48" title="IMO — Resolution A.918(22): IMO Standard Marine Communication Phrases"/>.
- <Link ref="turn779023search50" title="IMO — IAMSAR Manual, procedimentos de alertas e mensagens de emergência"/>.
- <Link ref="turn779023search0" title="ANATEL — Ato nº 883/2024, com alterações do Ato nº 5018/2026"/>.
- <Link ref="turn779023search2" title="ANATEL — Resolução nº 789/2026, Regulamento de Radiocomunicações"/>.

---

**Próxima seção: 9.5 — Comunicação de Rotina.**

Vamos abordar chamadas entre embarcações, identificação, alfabeto fonético internacional, transmissão de números e posições, escolha do canal de trabalho e disciplina de comunicação.
