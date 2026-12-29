<!-- message_id: 5b07fdce-2b39-4542-ae23-b2075e74f2ad | node_id: 5b07fdce-2b39-4542-ae23-b2075e74f2ad | chain_index: 227 -->

# Módulo 9 — Comunicações Náuticas

## 9.3 — Canal 16 e Chamadas de Socorro

O canal 16 é uma das frequências mais importantes da comunicação marítima. Ele permite que embarcações transmitam pedidos de socorro, mensagens de urgência e avisos de segurança, além de estabelecerem contato inicial com outras estações.

Para o Arrais-Amador, conhecer o canal 16 não significa apenas memorizar sua frequência. É necessário compreender quando utilizá-lo, como transmitir uma chamada e qual comportamento adotar ao ouvir uma embarcação pedindo socorro.

<AsyncImage query="marine VHF radio channel 16 distress emergency red button boat cockpit" aspectRatio="16:9" width="100%"/>

### 9.3.1 Identificação do canal 16

O canal 16 opera na frequência de **156,800 MHz** e é destinado internacionalmente às comunicações de socorro, segurança e chamada por radiotelefonia no serviço móvel marítimo.

Suas principais finalidades são:

- Transmissão de chamadas de socorro.
- Comunicações de urgência.
- Avisos de segurança à navegação.
- Chamadas iniciais entre embarcações e estações costeiras.
- Coordenação inicial de comunicações relacionadas a emergências.

O canal deve permanecer disponível para essas finalidades. Conversas de rotina devem ser transferidas para um canal de trabalho adequado, após o estabelecimento do contato.

<Cite refs={["turn505913search0","turn505913search4","turn505913search47"]}/>

### 9.3.2 Escuta do canal 16

A escuta do canal 16 permite identificar situações de emergência e acompanhar comunicações importantes para a segurança da navegação.

O navegante deve conhecer a forma de monitoramento adequada ao equipamento e às exigências aplicáveis à sua embarcação.

Em equipamentos com DSC, a frequência de 156,525 MHz, correspondente ao canal 70, é utilizada para a escuta automática de chamadas seletivas digitais. Isso não substitui a escuta radiotelefônica do canal 16.

**Boas práticas de escuta:**

1. Manter o rádio ligado durante a navegação.
2. Verificar se o equipamento está selecionado ou configurado para monitorar as frequências pertinentes.
3. Manter volume suficiente para ouvir chamadas.
4. Evitar transmissões desnecessárias.
5. Dar prioridade absoluta ao tráfego de socorro.
6. Não interromper uma comunicação de emergência.

A regulamentação brasileira prevê a escuta automática de DSC no canal 70 para estações de navio equipadas com esse sistema, enquanto estiverem no mar. <Cite refs={["turn505913search0","turn505913search4"]}/>

### 9.3.3 O que fazer ao ouvir uma chamada de socorro?

Ao ouvir uma chamada iniciada por MAYDAY, o navegante deve interromper qualquer transmissão que possa interferir e acompanhar atentamente a mensagem.

A comunicação de socorro tem prioridade sobre as demais comunicações.

O procedimento geral é:

<box border radius="lg" padding={3} gap={2}>
  <list connector="solid" marker="number" gap={2}>
    <list-item>
      **Interromper transmissões**

      Não transmitir mensagens de rotina que possam prejudicar a recepção do pedido de socorro.
    </list-item>
    <list-item>
      **Manter escuta**

      Acompanhar a mensagem e registrar mentalmente ou por escrito os dados transmitidos.
    </list-item>
    <list-item>
      **Identificar a situação**

      Observar a identificação da embarcação, posição, natureza do perigo e assistência solicitada.
    </list-item>
    <list-item>
      **Avaliar a possibilidade de auxílio**

      Verificar se é possível prestar assistência sem colocar a própria embarcação e seus ocupantes em risco.
    </list-item>
    <list-item>
      **Acompanhar as orientações**

      Seguir as instruções da estação que estiver coordenando o tráfego de socorro e das autoridades responsáveis.
    </list-item>
  </list>
</box>

Se uma embarcação ouvir um pedido de socorro e perceber que ele não está sendo recebido ou atendido por uma estação costeira, poderá ser necessário retransmitir a mensagem em nome da embarcação em perigo, utilizando o procedimento apropriado de MAYDAY RELAY.

Não se deve retransmitir indiscriminadamente uma chamada já recebida e atendida. <Cite refs={["turn505913search47","turn505913search49"]}/>

### 9.3.4 Estrutura de uma chamada de socorro por voz

Uma chamada de socorro deve transmitir informações claras e suficientes para que as estações que a recebem possam compreender a situação e organizar o auxílio.

O padrão internacional de radiotelefonia estabelece os seguintes elementos:

| Ordem | Informação |
|---|---|
| 1 | Sinal de socorro: MAYDAY, repetido três vezes. |
| 2 | Expressão THIS IS. |
| 3 | Identificação da embarcação que pede socorro. |
| 4 | Sinal MAYDAY novamente. |
| 5 | Posição da embarcação. |
| 6 | Natureza do perigo. |
| 7 | Tipo de assistência necessária. |
| 8 | Outras informações úteis para o salvamento. |

A posição deve ser transmitida preferencialmente em latitude e longitude. Se isso não for possível, pode-se informar uma posição relativa a um ponto geográfico conhecido.

O número de pessoas a bordo e outras informações relevantes também podem ser transmitidos para facilitar o atendimento.

<Cite refs={["turn505913search47","turn505913search51"]}/>

### 9.3.5 Exemplo didático de chamada MAYDAY

Imagine uma embarcação de esporte e recreio que sofreu uma avaria grave no casco e está embarcando água rapidamente.

O comandante identifica que existe risco de naufrágio e necessita de assistência imediata.

<box border={{size:1,color:"#D97757"}} radius="lg" padding={3} gap={2}>
  <row align="center" gap={2}>
    <icon name="radio-tower" color="danger" size="lg"/>
    **Exemplo de transmissão de socorro**
  </row>
  <text color="secondary" size="xs">Modelo didático em português, utilizando a estrutura internacional de chamada.</text>
  **MAYDAY, MAYDAY, MAYDAY.**

  **AQUI É:** embarcação MAR AZUL, MAR AZUL, MAR AZUL.

  **MAYDAY.**

  Posição: aproximadamente 2 milhas náuticas ao sul da Ilha de Anchieta, litoral de São Paulo.

  Natureza do perigo: embarcação com entrada de água e risco de naufrágio.

  Assistência necessária: solicito auxílio imediato.

  Pessoas a bordo: quatro.

  **CÂMBIO.**
</box>

O exemplo é ilustrativo. Em uma comunicação real, a mensagem deve ser transmitida com calma, clareza e conforme os procedimentos radiotelefônicos aplicáveis. A identificação, a posição e a descrição do perigo devem corresponder à situação verdadeira.

### 9.3.6 Informações essenciais para o resgate

Ao realizar uma chamada de socorro, o comandante deve priorizar as informações que permitam localizar a embarcação e compreender a gravidade da ocorrência.

| Informação | Exemplo |
|---|---|
| Identificação | Nome da embarcação e indicativo de chamada, quando disponível. |
| Posição | Latitude e longitude ou referência geográfica identificável. |
| Natureza do perigo | Incêndio, naufrágio, colisão ou alagamento grave. |
| Assistência necessária | Reboque, combate a incêndio, evacuação ou resgate. |
| Pessoas a bordo | Número de tripulantes e passageiros. |
| Condições adicionais | Feridos, pessoas na água, risco de explosão ou abandono. |

Se a situação estiver se agravando, não se deve atrasar a transmissão para reunir todos os detalhes. Transmita primeiro as informações essenciais e complemente a mensagem quando possível.

### 9.3.7 A chamada digital de socorro — DSC

Em equipamentos compatíveis, a Chamada Seletiva Digital permite transmitir um alerta de socorro por meio do canal 70, na frequência de 156,525 MHz.

O alerta pode incluir a identificação da embarcação por meio do MMSI e sua posição, quando o equipamento estiver corretamente conectado a uma fonte de posicionamento.

<AsyncImage query="marine DSC VHF distress red emergency button with protective cover MMSI display" aspectRatio="16:9" width="100%"/>

O procedimento geral envolve:

1. Acionar o comando de socorro conforme as instruções do fabricante.
2. Selecionar a natureza do perigo, quando o equipamento permitir e a situação exigir.
3. Aguardar a transmissão do alerta.
4. Utilizar o canal de radiotelefonia indicado pelo procedimento, normalmente o canal 16 em VHF.
5. Transmitir a mensagem de voz com as informações necessárias.

O botão de socorro não deve ser acionado para testes improvisados. Testes devem seguir os procedimentos próprios do equipamento e as orientações regulamentares.

A IMO também recomenda que o operador conheça os procedimentos para evitar e cancelar alertas falsos. <Cite refs={["turn505913search51","turn505913search4"]}/>

### 9.3.8 Quando a embarcação recebe um pedido de socorro

Uma embarcação que recebe um pedido de socorro deve avaliar sua capacidade de prestar auxílio e agir de acordo com as condições de segurança.

A assistência deve ser prestada sem criar uma segunda situação de perigo.

O comandante deve considerar:

- Distância até a embarcação em perigo.
- Condições meteorológicas e do mar.
- Capacidade de manobra e autonomia.
- Número de pessoas a bordo da própria embarcação.
- Equipamentos disponíveis para o atendimento.
- Orientações das autoridades responsáveis pelo salvamento.

Quando houver risco grave à vida humana, a comunicação deve ser tratada com prioridade. O comandante não deve assumir manobras para as quais não possui capacidade técnica ou condições seguras.

### 9.3.9 Erros comuns na utilização do canal 16

| Erro | Conduta correta |
|---|---|
| Utilizar o canal 16 para conversas prolongadas. | Transferir a conversa para canal de trabalho apropriado. |
| Transmitir sem verificar se o canal está ocupado. | Escutar antes de iniciar uma chamada de rotina. |
| Falar rapidamente ou de forma confusa. | Transmitir pausadamente e com clareza. |
| Omitir a posição da embarcação. | Informar coordenadas ou referência geográfica. |
| Interromper uma chamada de socorro. | Manter silêncio e escuta. |
| Acionar o DSC sem necessidade. | Utilizar o alerta somente em situação de socorro real, conforme o procedimento. |
| Não conhecer a identificação da própria embarcação. | Manter os dados de identificação e MMSI disponíveis e corretamente configurados. |

### 9.3.10 Quadro-resumo

<box border radius="lg" padding={3} gap={2}>
  <title size="2xl" color="danger">CANAL 16</title>
  **156,800 MHz — Radiotelefonia marítima**

  - Socorro.
  - Urgência.
  - Segurança.
  - Chamadas iniciais.

  <divider color="subtle"/>
  **Informações fundamentais de um pedido de socorro:**

  1. Identificação da embarcação.
  2. Posição.
  3. Natureza do perigo.
  4. Assistência necessária.
  5. Número de pessoas a bordo.
  6. Informações adicionais relevantes.

  <divider color="subtle"/>
  **Regra de ouro:** ao ouvir MAYDAY, interrompa transmissões que possam interferir e mantenha a escuta.
</box>

### 9.3.11 Quiz de fixação

{@body const qs=[{q:"Qual é a frequência do canal 16?",a:["156,525 MHz","156,800 MHz","156,300 MHz","156,650 MHz"],c:1,e:"O canal 16 opera em 156,800 MHz e é destinado às comunicações de socorro, segurança e chamada por radiotelefonia."},{q:"O que fazer ao ouvir uma chamada MAYDAY?",a:["Continuar a conversa normalmente","Mudar imediatamente para o canal 70 e falar","Interromper transmissões que possam interferir e manter escuta","Desligar o rádio"],c:2,e:"O tráfego de socorro tem prioridade. É necessário manter o canal livre de interferências e acompanhar a mensagem."},{q:"Qual informação é fundamental para localizar uma embarcação em perigo?",a:["Cor predominante do casco","Marca do motor","Posição geográfica","Nome da marina de origem"],c:2,e:"A posição deve ser informada preferencialmente em latitude e longitude ou por referência geográfica identificável."},{q:"Qual é a finalidade do alerta DSC de socorro?",a:["Transmitir uma conversa de rotina","Enviar um alerta digital de socorro","Substituir permanentemente a comunicação por voz","Solicitar informações meteorológicas"],c:1,e:"O DSC permite enviar um alerta digital de socorro pelo canal 70. A mensagem de voz é realizada no canal de radiotelefonia apropriado."},{q:"O que deve ser informado além da natureza do perigo?",a:["Apenas o destino original","Assistência necessária e número de pessoas a bordo","Somente a velocidade do motor","A marca do rádio"],c:1,e:"A assistência necessária e o número de pessoas a bordo ajudam as equipes de salvamento a organizar o atendimento."}]}
{@body const [ans,setAns]=DIL.useState({})}
{@body const [done,setDone]=DIL.useState(false)}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Avaliação — Módulo 9.3**
    <badge color="info">{Object.keys(ans).length}/5 respondidas</badge>
  </row>
  {#each qs as q,i}
    <box gap={2}>
      **{i+1}. {q.q}**
      <radio-group direction="col" value={ans[i]===undefined?"":String(ans[i])} disabled={done} onChange={v=>setAns(p=>({...p,[i]:Number(v)}))}>
        {#each q.a as a,j}
          <radio value={String(j)}>{a}</radio>
        {/each}
      </radio-group>
      {#if done}
        <box background="surface-secondary" radius="md" padding={2} gap={1}>
          <row align="center" gap={2}>
            {#if ans[i]===q.c}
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
  {#if done}
    <title size="xl" tabularNums>{qs.filter((q,i)=>ans[i]===q.c).length} de 5 acertos</title>
    <button block variant="outline" onClick={()=>{setAns({});setDone(false)}}>Refazer avaliação</button>
  {:else}
    <button block disabled={Object.keys(ans).length!==5} onClick={()=>setDone(true)}>Corrigir respostas</button>
  {/if}
</box>

**Referências técnicas**
- <Link ref="turn505913search0" title="ANATEL — Ato nº 883/2024, com alterações posteriores"/>.
- <Link ref="turn505913search4" title="ANATEL — Ato nº 5018/2026"/>.
- <Link ref="turn505913search47" title="IMO — Resolução A.918(22), IMO Standard Marine Communication Phrases"/>.
- <Link ref="turn505913search51" title="IMO — MSC.1/Circ.1658, Guidance on Distress Alerts"/>.

---

**Próxima seção: 9.4 — Procedimentos MAYDAY, PAN-PAN e SÉCURITÉ.**

Nela vamos distinguir os três níveis de comunicação, explicar quando cada sinal deve ser utilizado e apresentar modelos de mensagens para situações de socorro, urgência e segurança.
