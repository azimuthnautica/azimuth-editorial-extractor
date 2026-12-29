<!-- message_id: 043e14ef-d402-43a6-a60b-102ff50b4589 | node_id: 043e14ef-d402-43a6-a60b-102ff50b4589 | chain_index: 155 -->

# 9.4 — Procedimentos MAYDAY, PAN-PAN e SÉCURITÉ

## 9.4.1. Introdução

Na comunicação marítima, não basta saber operar o rádio VHF. O navegante precisa reconhecer a gravidade de uma situação e utilizar a expressão de emergência adequada.

Os três principais sinais de procedimento utilizados nas comunicações marítimas são:

- **MAYDAY:** situação de socorro, quando existe perigo grave e iminente e é necessária assistência imediata.
- **PAN-PAN:** situação de urgência relacionada à segurança de uma embarcação ou pessoa, mas que ainda não caracteriza uma situação de socorro MAYDAY.
- **SÉCURITÉ:** mensagem de segurança destinada a transmitir informações importantes para a navegação, como perigos, obstáculos ou condições meteorológicas relevantes.

A escolha correta não é uma questão de formalidade. Ela determina a prioridade que outras embarcações e estações de comunicação devem atribuir à mensagem.

**Regra fundamental:** não minimize uma situação de perigo, mas também não transforme uma ocorrência de rotina em uma chamada de socorro. Se uma situação inicialmente classificada como urgência evoluir para perigo grave e iminente, o procedimento deve ser elevado para MAYDAY.

## 9.4.2. Diferenças entre MAYDAY, PAN-PAN e SÉCURITÉ

<box border radius="lg" gap={3} padding={3}>
  <row align=start gap={3}>
    <AsyncImage query="marine VHF radio distress red distress button close up" aspectRatio="1:1" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **MAYDAY — Socorro**

      <badge color="danger">Prioridade máxima</badge>
      Perigo grave e iminente à vida ou à embarcação. É necessária assistência imediata.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="small recreational boat disabled engine at sea coast guard assistance" aspectRatio="1:1" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **PAN-PAN — Urgência**

      <badge color="warning">Urgência</badge>
      Situação que exige atenção e possível assistência, mas ainda não apresenta o grau de perigo que justifica MAYDAY.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="navigation hazard floating debris at sea buoy maritime" aspectRatio="1:1" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **SÉCURITÉ — Segurança**

      <badge color="info">Informação de segurança</badge>
      Aviso importante para outras embarcações ou estações, sem necessariamente envolver uma emergência da embarcação que transmite.
    </box>
  </row>
</box>

| Sinal | Finalidade | Exemplo |
|---|---|---|
| MAYDAY | Pedir socorro imediato | Embarcação afundando ou incêndio fora de controle |
| PAN-PAN | Comunicar urgência | Pane de motor com embarcação à deriva, ainda sem perigo iminente |
| SÉCURITÉ | Divulgar informação de segurança | Objeto perigoso à deriva ou aviso de navegação |

A classificação depende das circunstâncias reais. Uma pane de motor pode ser apenas uma ocorrência de rotina em águas abrigadas, tornar-se uma urgência quando a embarcação começa a derivar para uma área perigosa e evoluir para socorro quando há risco grave e iminente.

## 9.4.3. Procedimento MAYDAY

O sinal MAYDAY deve ser utilizado quando a embarcação ou uma pessoa estiver em perigo grave e iminente, necessitando de assistência imediata.

Exemplos:
- Embarcação afundando ou prestes a afundar.
- Incêndio a bordo que ameaça a embarcação ou as pessoas.
- Colisão com risco imediato à vida.
- Pessoa ao mar em circunstâncias de risco grave.
- Encalhe ou avaria que coloque a embarcação e seus ocupantes em perigo iminente.

### Estrutura da chamada

A chamada de socorro por radiotelefonia segue uma sequência organizada:

1. Transmitir **MAYDAY**, três vezes.
2. Informar **THIS IS** e identificar a embarcação, repetindo a identificação três vezes.
3. Informar a posição, preferencialmente em latitude e longitude, ou por referência geográfica clara.
4. Descrever a natureza do perigo.
5. Informar o tipo de assistência necessária.
6. Informar dados complementares importantes, como número de pessoas a bordo, condições da embarcação e intenção de abandono.

### Modelo de transmissão

<box border radius="lg" padding={3} gap={2}>
  <badge color="danger">Exemplo didático</badge>
  **Chamada MAYDAY**

  <text preserveWhitespace>{`MAYDAY, MAYDAY, MAYDAY.

THIS IS
MAR AZUL, MAR AZUL, MAR AZUL.

MAYDAY MAR AZUL.

Minha posição é latitude 23 graus 37 minutos Sul,
longitude 45 graus 25 minutos Oeste.

Estamos com alagamento intenso na praça de máquinas
e a embarcação está em risco de afundamento.

Solicitamos assistência imediata.

Há quatro pessoas a bordo.
Estamos utilizando coletes salva-vidas.

OVER.`}</text>
  <caption>Posição e embarcação fictícias, utilizadas exclusivamente para fins de treinamento.</caption>
  <button block variant="outline" onClick={() => GenUI.copy("MAYDAY, MAYDAY, MAYDAY.\n\nTHIS IS\nMAR AZUL, MAR AZUL, MAR AZUL.\n\nMAYDAY MAR AZUL.\n\nMinha posição é latitude 23 graus 37 minutos Sul, longitude 45 graus 25 minutos Oeste.\n\nEstamos com alagamento intenso na praça de máquinas e a embarcação está em risco de afundamento.\n\nSolicitamos assistência imediata.\n\nHá quatro pessoas a bordo. Estamos utilizando coletes salva-vidas.\n\nOVER.")}>
    <icon name="copy" size="xs"/> Copiar modelo
  </button>
</box>

A mensagem deve ser clara, objetiva e transmitida sem informações desnecessárias. Em uma emergência real, não se deve atrasar o pedido de socorro para tentar construir uma mensagem perfeita.

## 9.4.4. Procedimento PAN-PAN

O sinal PAN-PAN anuncia uma situação de urgência. É utilizado quando existe uma condição que exige assistência ou atenção especial, mas que ainda não representa perigo grave e iminente justificando MAYDAY.

Exemplos:
- Pane no motor com a embarcação à deriva, mas ainda distante de obstáculos perigosos.
- Problema técnico que compromete a navegação e exige auxílio.
- Pessoa a bordo que necessita de atendimento médico urgente, mas está estável.
- Necessidade de assistência de reboque em situação que ainda não ameaça diretamente a vida dos ocupantes.

### Estrutura da chamada

O procedimento de radiotelefonia segue esta sequência:

1. Transmitir **PAN-PAN** três vezes.
2. Transmitir **ALL STATIONS** três vezes, quando a chamada for dirigida a todas as estações.
3. Informar **THIS IS** e identificar a embarcação.
4. Informar a posição.
5. Descrever a situação de urgência.
6. Informar a assistência necessária.

### Modelo de transmissão

<box border radius="lg" padding={3} gap={2}>
  <badge color="warning">Exemplo didático</badge>
  **Chamada PAN-PAN**

  <text preserveWhitespace>{`PAN-PAN, PAN-PAN, PAN-PAN.

ALL STATIONS, ALL STATIONS, ALL STATIONS.

THIS IS
MAR AZUL, MAR AZUL, MAR AZUL.

Minha posição é latitude 23 graus 37 minutos Sul,
longitude 45 graus 25 minutos Oeste.

Estamos com falha no sistema de propulsão
e navegando à deriva.

Não há perigo imediato para as pessoas a bordo,
mas solicitamos assistência de reboque.

Há quatro pessoas a bordo.

OVER.`}</text>
  <button block variant="outline" onClick={() => GenUI.copy("PAN-PAN, PAN-PAN, PAN-PAN.\n\nALL STATIONS, ALL STATIONS, ALL STATIONS.\n\nTHIS IS\nMAR AZUL, MAR AZUL, MAR AZUL.\n\nMinha posição é latitude 23 graus 37 minutos Sul, longitude 45 graus 25 minutos Oeste.\n\nEstamos com falha no sistema de propulsão e navegando à deriva.\n\nNão há perigo imediato para as pessoas a bordo, mas solicitamos assistência de reboque.\n\nHá quatro pessoas a bordo.\n\nOVER.")}>
    <icon name="copy" size="xs"/> Copiar modelo
  </button>
</box>

O exemplo apresenta uma condição de urgência sem perigo iminente. Entretanto, se a deriva levar a embarcação em direção a pedras, arrebentação, tráfego perigoso ou outro risco grave, a situação pode exigir MAYDAY.

**Atenção:** a classificação não depende apenas do defeito apresentado, mas das consequências e do risco concreto naquele momento.

## 9.4.5. Procedimento SÉCURITÉ

SÉCURITÉ é o sinal utilizado para anunciar uma mensagem de segurança marítima.

Sua finalidade é alertar outras embarcações sobre informações que podem afetar a segurança da navegação ou das pessoas no mar.

Exemplos:
- Objeto de grandes dimensões à deriva.
- Naufrágio ou destroços que representem perigo à navegação.
- Boia ou sinal náutico fora de posição.
- Condições meteorológicas perigosas.
- Restrição de visibilidade relevante.
- Perigo localizado em determinada área de navegação.

### Estrutura da chamada

1. Transmitir **SÉCURITÉ** três vezes.
2. Transmitir **ALL STATIONS** três vezes, ou identificar as embarcações ou a área geográfica às quais o aviso se destina.
3. Informar **THIS IS** e identificar a estação ou embarcação.
4. Transmitir a mensagem de segurança de maneira objetiva.

A posição do perigo deve ser informada com precisão suficiente para que outras embarcações possam identificá-lo e evitá-lo.

### Modelo de transmissão

<box border radius="lg" padding={3} gap={2}>
  <badge color="info">Exemplo didático</badge>
  **Mensagem SÉCURITÉ**

  <text preserveWhitespace>{`SÉCURITÉ, SÉCURITÉ, SÉCURITÉ.

ALL STATIONS, ALL STATIONS, ALL STATIONS.

THIS IS
MAR AZUL.

Informamos a presença de um objeto de grandes
dimensões à deriva, na posição latitude
23 graus 37 minutos Sul, longitude
45 graus 25 minutos Oeste.

O objeto representa perigo à navegação
na área informada.

As embarcações devem manter vigilância
e evitar a aproximação.

OVER.`}</text>
  <button block variant="outline" onClick={() => GenUI.copy("SÉCURITÉ, SÉCURITÉ, SÉCURITÉ.\n\nALL STATIONS, ALL STATIONS, ALL STATIONS.\n\nTHIS IS\nMAR AZUL.\n\nInformamos a presença de um objeto de grandes dimensões à deriva, na posição latitude 23 graus 37 minutos Sul, longitude 45 graus 25 minutos Oeste.\n\nO objeto representa perigo à navegação na área informada.\n\nAs embarcações devem manter vigilância e evitar a aproximação.\n\nOVER.")}>
    <icon name="copy" size="xs"/> Copiar modelo
  </button>
</box>

### Canal de transmissão

No sistema VHF marítimo, o Canal 16, frequência 156,800 MHz, é utilizado internacionalmente para chamadas de socorro, urgência e segurança por radiotelefonia.

Quando o equipamento e o procedimento aplicável utilizarem chamada seletiva digital (DSC), a frequência de 156,525 MHz — Canal 70 — é destinada à chamada digital, não à conversação por voz.

Em procedimentos que envolvam uma chamada DSC de urgência ou segurança, a mensagem de voz é transmitida posteriormente no canal indicado pelo procedimento, normalmente o Canal 16. Não se deve transmitir voz no Canal 70. <Cite refs={["turn255679search0","turn255679search3","turn255679search37"]}/>

**Importante:** o Canal 16 não deve ser ocupado com conversas prolongadas. Quando a mensagem puder prosseguir em um canal de trabalho apropriado, deve-se observar a orientação da estação costeira e as regras de comunicação aplicáveis, preservando a disponibilidade do canal de socorro e chamada.

## 9.4.6. Como decidir qual sinal utilizar

Considere três situações envolvendo a mesma embarcação.

<box border radius="lg" padding={3} gap={3}>
  **Situação 1 — Pane sem perigo imediato**

  <AsyncImage query="small recreational motorboat floating calmly offshore disabled engine" aspectRatio="16:9" width="100%"/>
  O motor parou. A embarcação está à deriva, mas em águas abrigadas, distante de obstáculos e sem risco imediato aos ocupantes.

  <badge color="warning">PAN-PAN</badge>
  <text color="secondary" size="sm">Existe urgência e necessidade de assistência, mas não há, naquele momento, perigo grave e iminente.</text>
  <divider color="subtle"/>
  **Situação 2 — Pane com risco grave**

  <AsyncImage query="small boat drifting toward rocky coastline rough sea dangerous waves" aspectRatio="16:9" width="100%"/>
  O motor parou e a embarcação está sendo arrastada para pedras, com risco de naufrágio e ameaça à vida dos ocupantes.

  <badge color="danger">MAYDAY</badge>
  <text color="secondary" size="sm">A situação evoluiu para perigo grave e iminente. O pedido de socorro deve ser imediato.</text>
  <divider color="subtle"/>
  **Situação 3 — Perigo para outras embarcações**

  <AsyncImage query="large floating shipping container debris at sea ocean navigation hazard" aspectRatio="16:9" width="100%"/>
  Uma embarcação identifica um grande objeto à deriva em uma área de tráfego marítimo, sem estar em perigo.

  <badge color="info">SÉCURITÉ</badge>
  <text color="secondary" size="sm">A finalidade é alertar outras embarcações sobre um risco à navegação.</text>
</box>

O ponto central é compreender que os sinais não são intercambiáveis. Eles representam níveis e finalidades diferentes de comunicação.

## 9.4.7. O que fazer ao receber uma chamada de emergência

Uma embarcação que recebe uma chamada de socorro, urgência ou segurança deve agir de acordo com a natureza da mensagem.

| Sinal recebido | Conduta geral |
|---|---|
| MAYDAY | Interromper transmissões que possam interferir, escutar atentamente e prestar assistência quando possível e seguro. |
| PAN-PAN | Escutar a mensagem, avaliar a possibilidade de assistência e acompanhar as instruções das estações envolvidas. |
| SÉCURITÉ | Receber e avaliar a informação, identificar o perigo e adotar medidas para evitar a área de risco. |

### Ao receber um MAYDAY

- Não transmitir mensagens desnecessárias.
- Anotar a identificação da embarcação e sua posição.
- Escutar as instruções da estação costeira ou da autoridade responsável.
- Prestar auxílio quando possível, seguro e compatível com a situação.
- Não transmitir informações falsas ou especulativas.
- Não interferir no tráfego de socorro.

Se uma chamada MAYDAY não for recebida por uma estação responsável e a embarcação que a escutou puder contribuir para a retransmissão, poderá ser necessário utilizar o procedimento **MAYDAY RELAY**, conforme as regras aplicáveis.

### Ao receber um PAN-PAN

- Identificar a natureza da urgência.
- Verificar a posição da embarcação.
- Avaliar se é possível oferecer assistência.
- Aguardar e seguir as orientações das estações responsáveis.

### Ao receber um SÉCURITÉ

- Identificar a localização do perigo.
- Verificar se a informação afeta a rota planejada.
- Aumentar a vigilância na região.
- Evitar a área de risco quando necessário.

## 9.4.8. Quando uma situação muda de classificação

A classificação de uma ocorrência não é necessariamente permanente.

Uma situação inicialmente classificada como PAN-PAN pode evoluir para MAYDAY.

Exemplo:

1. O motor apresenta falha e a embarcação perde propulsão.
2. O comandante transmite PAN-PAN e solicita assistência.
3. O vento e a corrente começam a aproximar a embarcação de uma região de pedras.
4. A embarcação perde a possibilidade de evitar o impacto.
5. O risco passa a ser grave e iminente: deve-se transmitir MAYDAY.

Não espere o acidente acontecer para reconhecer a necessidade de socorro.

Da mesma forma, uma mensagem SÉCURITÉ pode ser transmitida para alertar outras embarcações sobre um perigo que não representa ameaça direta à estação que está fazendo o aviso.

## 9.4.9. Erros comuns nas comunicações de emergência

| Erro | Consequência |
|---|---|
| Utilizar MAYDAY para uma ocorrência sem perigo grave e iminente | Pode gerar mobilização inadequada de recursos de socorro. |
| Utilizar PAN-PAN quando existe risco iminente à vida | Pode reduzir a percepção da gravidade da emergência. |
| Utilizar SÉCURITÉ para pedir assistência pessoal urgente | A mensagem não comunica corretamente a necessidade de auxílio. |
| Não informar a posição | Dificulta a localização da embarcação ou do perigo. |
| Falar rapidamente ou de forma confusa | Aumenta a possibilidade de erros de interpretação. |
| Transmitir mensagens longas e desnecessárias | Prejudica a disponibilidade do canal. |
| Continuar usando PAN-PAN quando o risco evoluiu para socorro | Atrasa a comunicação da gravidade real. |

## 9.4.10. Quadro-resumo

<box border radius="lg" padding={3} gap={3}>
  <title size="lg">Referência rápida de radiocomunicação</title>
  <table>
    <table-row>
      <table-cell width="30%">
        **MAYDAY**
      </table-cell>
      <table-cell>
        Socorro — perigo grave e iminente — assistência imediata.
      </table-cell>
    </table-row>
    <table-row>
      <table-cell>
        **PAN-PAN**
      </table-cell>
      <table-cell>
        Urgência — situação que exige atenção ou assistência, sem atingir o nível de socorro.
      </table-cell>
    </table-row>
    <table-row>
      <table-cell>
        **SÉCURITÉ**
      </table-cell>
      <table-cell>
        Segurança — informação importante para a navegação.
      </table-cell>
    </table-row>
    <table-row>
      <table-cell>
        **Canal 16**
      </table-cell>
      <table-cell>
        156,800 MHz — radiotelefonia de socorro, urgência, segurança e chamada.
      </table-cell>
    </table-row>
    <table-row>
      <table-cell>
        **Canal 70**
      </table-cell>
      <table-cell>
        156,525 MHz — chamada seletiva digital (DSC), sem comunicação por voz.
      </table-cell>
    </table-row>
  </table>
  <divider color="subtle"/>
  **Lembre-se:** MAYDAY pede socorro; PAN-PAN anuncia urgência; SÉCURITÉ divulga segurança.
</box>

## 9.4.11. Quiz de fixação

Teste seu entendimento dos procedimentos de comunicação marítima.

{@body const questions = [
{q:"Uma embarcação está afundando e seus ocupantes precisam de assistência imediata. Qual sinal deve ser utilizado?",a:["PAN-PAN","SÉCURITÉ","MAYDAY","ALL STATIONS"],c:2,e:"MAYDAY é o sinal de socorro para situações de perigo grave e iminente que exigem assistência imediata."},
{q:"Uma embarcação apresenta pane no motor, está à deriva em águas abrigadas e não existe perigo imediato. Qual sinal é mais adequado?",a:["MAYDAY","PAN-PAN","SÉCURITÉ","SECURITÉ RELAY"],c:1,e:"PAN-PAN comunica uma situação de urgência que exige atenção ou assistência, sem caracterizar naquele momento perigo grave e iminente."},
{q:"Uma embarcação avista um grande objeto à deriva que representa perigo para outras embarcações. Qual sinal deve utilizar?",a:["MAYDAY","PAN-PAN","SÉCURITÉ","DISTRESS"],c:2,e:"SÉCURITÉ é utilizado para anunciar informações importantes à segurança da navegação."},
{q:"Quantas vezes o sinal PAN-PAN deve ser transmitido na chamada radiotelefônica padrão?",a:["Uma vez","Duas vezes","Três vezes","Cinco vezes"],c:2,e:"O sinal PAN-PAN é repetido três vezes na estrutura padrão da mensagem de urgência."},
{q:"Na chamada padrão dirigida a todas as estações, qual expressão é utilizada depois do sinal de urgência?",a:["MAYDAY RELAY","ALL STATIONS","OVER AND OUT","DISTRESS ONLY"],c:1,e:"ALL STATIONS identifica que a mensagem é dirigida a todas as estações. Na estrutura padrão, também é repetida três vezes."},
{q:"Qual é a frequência internacional de radiotelefonia VHF para socorro, segurança e chamada?",a:["156,525 MHz","156,800 MHz","156,300 MHz","162,025 MHz"],c:1,e:"156,800 MHz corresponde ao Canal 16. A frequência 156,525 MHz é destinada ao DSC no Canal 70."},
{q:"O Canal 70 pode ser utilizado para transmitir uma mensagem de voz?",a:["Sim, em baixa potência","Sim, apenas em emergência","Não, é destinado ao DSC","Sim, quando o Canal 16 estiver ocupado"],c:2,e:"O Canal 70 é destinado à chamada seletiva digital (DSC), não à comunicação por voz."},
{q:"Uma embarcação transmitiu PAN-PAN por pane no motor. Depois, a deriva passou a ameaçar diretamente a vida dos ocupantes. O que deve fazer?",a:["Manter PAN-PAN até a chegada do auxílio","Transmitir SÉCURITÉ","Encerrar a comunicação","Elevar a chamada para MAYDAY"],c:3,e:"A classificação deve acompanhar a gravidade real. Quando surge perigo grave e iminente, deve ser transmitido MAYDAY sem atraso."},
{q:"Ao receber uma chamada MAYDAY, qual deve ser a conduta inicial das demais estações?",a:["Iniciar conversas no Canal 16","Ignorar se estiverem fora da área","Evitar interferências e escutar o tráfego de socorro","Mudar imediatamente para o Canal 70 e transmitir voz"],c:2,e:"O tráfego de socorro tem prioridade. As estações devem evitar interferências, escutar e seguir os procedimentos aplicáveis."}
]}
{@body const [answers,setAnswers] = DIL.useState({})}
{@body const [graded,setGraded] = DIL.useState(false)}
{@body const score = questions.reduce((n,q,i)=>n+(answers[i]===String(q.c)?1:0),0)}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Avaliação — Seção 9.4**
    <badge color="info">{Object.keys(answers).length}/{questions.length} respondidas</badge>
  </row>
  <box background="surface-tertiary" radius="full" height="6px" clip>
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
              <text color="success" weight="semibold" size="sm">Resposta correta</text>
            {:else}
              <icon name="x-circle" color="danger"/>
              <text color="danger" weight="semibold" size="sm">Resposta incorreta — correta: {String.fromCharCode(65+q.c)}</text>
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
    <box background="surface-secondary" padding={3} radius="lg" gap={2}>
      <title size="2xl" color={score>=7?"success":"default"} tabularNums>{score}/{questions.length}</title>
      **{score>=8?"Excelente domínio dos procedimentos.":score>=6?"Bom resultado, mas revise os erros.":"É necessário revisar a seção antes de avançar."}**
      <text color="secondary" size="sm">Aproveitamento: {Math.round(score/questions.length*100)}%</text>
      <button block variant="outline" onClick={()=>{setAnswers({});setGraded(false)}}>Refazer avaliação</button>
    </box>
  {:else}
    <button block disabled={Object.keys(answers).length!==questions.length} onClick={()=>setGraded(true)}>Corrigir avaliação</button>
  {/if}
</box>

## Referências técnicas

- **IMO — Resolution A.918(22):** *IMO Standard Marine Communication Phrases*, com a estrutura padronizada das mensagens de socorro, urgência e segurança. <Cite refs={["turn255679search36","turn255679search37","turn633369view0"]}/>
- **IMO — Standard Marine Communication Phrases:** finalidade e aplicação das expressões MAYDAY, PAN PAN e SECURITÉ. <Cite refs={["turn255679search2","turn633369view0"]}/>
- **Anatel — Ato nº 883/2024, com alterações posteriores:** requisitos técnicos e frequências de operação do serviço móvel marítimo em VHF. <Cite refs={["turn255679search0"]}/>
- **Anatel — Resolução nº 789/2026:** disposições relativas às frequências marítimas de socorro, segurança e chamada. <Cite refs={["turn255679search3"]}/>

---

<badge color="success">Seção 9.4 concluída</badge>

A próxima seção será **9.5 — Comunicação de Rotina**, abordando chamadas entre embarcações, contato com estações costeiras, identificação, escolha do canal de trabalho e etiqueta operacional no rádio VHF.
