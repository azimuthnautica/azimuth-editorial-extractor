<!-- message_id: 5fa0899b-fb18-441b-a7e9-ea46313570a8 | node_id: 5fa0899b-fb18-441b-a7e9-ea46313570a8 | chain_index: 60 -->

## 6.5 — Comunicação de Socorro por Rádio

O rádio é um dos recursos mais importantes para solicitar assistência durante uma emergência no mar. Diferentemente de um sinal visual, que depende de alguém observar a embarcação, a radiocomunicação permite transmitir informações diretamente a outras embarcações, estações costeiras e serviços de busca e salvamento.

Uma chamada de emergência bem executada pode reduzir o tempo necessário para localizar uma embarcação em perigo e iniciar uma operação de resgate.

Nesta seção, vamos estudar três mensagens internacionais fundamentais:

- **MAYDAY:** situação de perigo grave e iminente, com necessidade de assistência imediata.
- **PAN-PAN:** situação urgente relacionada à segurança de uma embarcação ou pessoa, sem caracterizar necessariamente perigo grave e iminente.
- **SÉCURITÉ:** transmissão de informação importante para a segurança da navegação.

Também veremos o uso do VHF marítimo, o canal 16 e os procedimentos básicos para transmitir um pedido de socorro.

### 6.5.1. Os três níveis de comunicação marítima

A comunicação marítima internacional utiliza três expressões padronizadas para classificar a prioridade das mensagens.

<box border radius="lg" padding={3} gap={3}>
  <box gap={1}>
    <badge color="danger">PERIGO — PRIORIDADE MÁXIMA</badge>
    <title size="2xl" color="danger">MAYDAY</title>
    **Perigo grave e iminente. Necessidade de assistência imediata.**

    Exemplos:
    - Embarcação afundando.
    - Incêndio descontrolado a bordo.
    - Colisão com risco de naufrágio.
    - Pessoa em perigo grave e imediato.
  </box>
  <divider color="subtle"/>
  <box gap={1}>
    <badge color="warning">URGÊNCIA</badge>
    <title size="2xl" color="warning">PAN-PAN</title>
    **Mensagem urgente relacionada à segurança de uma embarcação ou pessoa.**

    Exemplos:
    - Avaria no motor com embarcação à deriva em direção a uma área perigosa.
    - Emergência médica que exige atendimento urgente.
    - Homem ao mar, quando a situação não estiver sendo comunicada como perigo grave e iminente.
  </box>
  <divider color="subtle"/>
  <box gap={1}>
    <badge color="info">SEGURANÇA</badge>
    <title size="2xl" color="info">SÉCURITÉ</title>
    **Aviso importante relacionado à segurança da navegação ou informação meteorológica.**

    Exemplos:
    - Objeto perigoso à deriva.
    - Aviso de condições meteorológicas perigosas.
    - Perigo recentemente identificado em uma área de navegação.
  </box>
</box>

A prioridade de comunicação é:

1. MAYDAY — socorro.
2. PAN-PAN — urgência.
3. SÉCURITÉ — segurança.

Uma chamada MAYDAY tem prioridade sobre todas as demais comunicações. PAN-PAN tem prioridade sobre as comunicações rotineiras, mas fica abaixo do tráfego de socorro. <Cite refs={["turn947979search47","turn947979search52"]}/>

### 6.5.2. MAYDAY — pedido de socorro

A expressão MAYDAY é utilizada quando uma embarcação ou pessoa está ameaçada por perigo grave e iminente e necessita de assistência imediata.

A palavra deve ser pronunciada três vezes:

**MAYDAY, MAYDAY, MAYDAY.**

A chamada deve ser feita preferencialmente pelo VHF marítimo no canal 16, frequência de 156,800 MHz.

O procedimento de radiotelefonia deve transmitir informações suficientes para que outras estações identifiquem a embarcação, compreendam a emergência e organizem a assistência.

**Informações que devem constar na chamada:**

1. Sinal de socorro MAYDAY, repetido três vezes.
2. Identificação da embarcação.
3. Posição geográfica.
4. Natureza da emergência.
5. Tipo de assistência necessária.
6. Número de pessoas a bordo.
7. Outras informações relevantes para o salvamento.

#### Exemplo de chamada MAYDAY

Imagine uma embarcação chamada *Mar Azul*, com quatro pessoas a bordo, que sofreu uma colisão e está entrando água rapidamente.

A chamada poderia ser transmitida da seguinte maneira:

<box border radius="lg" padding={3} gap={2}>
  <badge color="danger">EXEMPLO DE TRANSMISSÃO</badge>
  **MAYDAY, MAYDAY, MAYDAY.**

  Aqui é a embarcação MAR AZUL, MAR AZUL, MAR AZUL.

  MAYDAY MAR AZUL.

  Minha posição é latitude 23 graus 37 minutos sul, longitude 45 graus 25 minutos oeste.

  Sofremos uma colisão e estamos embarcando água.

  Necessitamos de assistência imediata e apoio para salvamento.

  Há quatro pessoas a bordo.

  Estamos com dificuldade para manter a embarcação em segurança.

  **CÂMBIO.**
  <button block color="secondary" variant="outline" onClick={() => GenUI.copy("MAYDAY, MAYDAY, MAYDAY.\n\nAqui é a embarcação MAR AZUL, MAR AZUL, MAR AZUL.\n\nMAYDAY MAR AZUL.\n\nMinha posição é latitude 23 graus 37 minutos sul, longitude 45 graus 25 minutos oeste.\n\nSofremos uma colisão e estamos embarcando água.\n\nNecessitamos de assistência imediata e apoio para salvamento.\n\nHá quatro pessoas a bordo.\n\nEstamos com dificuldade para manter a embarcação em segurança.\n\nCÂMBIO.")}>
    <icon name="copy" size="xs"/> Copiar exemplo
  </button>
</box>

<text color="secondary" size="xs">As coordenadas são ilustrativas e não representam a posição de uma embarcação real.</text>

A mensagem deve ser transmitida com voz clara, ritmo controlado e informações objetivas. Não se deve perder tempo com explicações desnecessárias quando existe risco imediato à vida.

<Cite refs={["turn947979search47","turn947979search50","turn947979search4"]}/>

### 6.5.3. PAN-PAN — chamada de urgência

PAN-PAN é utilizado quando existe uma situação urgente relacionada à segurança da embarcação ou de uma pessoa, mas que não necessariamente configura perigo grave e iminente.

A expressão deve ser repetida três vezes:

**PAN-PAN, PAN-PAN, PAN-PAN.**

Em seguida, a estação pode chamar todas as estações:

**TODAS AS ESTAÇÕES, TODAS AS ESTAÇÕES, TODAS AS ESTAÇÕES.**

Depois, deve identificar a embarcação, informar sua posição e explicar a situação.

#### Exemplo de chamada PAN-PAN

Imagine uma embarcação que sofreu uma falha no motor e está à deriva. O mar está ficando agitado, mas ainda não existe risco imediato de naufrágio.

<box border radius="lg" padding={3} gap={2}>
  <badge color="warning">EXEMPLO DE TRANSMISSÃO</badge>
  **PAN-PAN, PAN-PAN, PAN-PAN.**

  Todas as estações, todas as estações, todas as estações.

  Aqui é a embarcação MAR AZUL.

  Minha posição é latitude 23 graus 37 minutos sul, longitude 45 graus 25 minutos oeste.

  Estamos com falha no motor e à deriva.

  Solicitamos assistência para reboque.

  Há quatro pessoas a bordo.

  **CÂMBIO.**
  <button block color="secondary" variant="outline" onClick={() => GenUI.copy("PAN-PAN, PAN-PAN, PAN-PAN.\n\nTodas as estações, todas as estações, todas as estações.\n\nAqui é a embarcação MAR AZUL.\n\nMinha posição é latitude 23 graus 37 minutos sul, longitude 45 graus 25 minutos oeste.\n\nEstamos com falha no motor e à deriva.\n\nSolicitamos assistência para reboque.\n\nHá quatro pessoas a bordo.\n\nCÂMBIO.")}>
    <icon name="copy" size="xs"/> Copiar exemplo
  </button>
</box>

**Uma situação inicialmente classificada como urgência pode evoluir para perigo grave e iminente.** Se isso acontecer, o comandante deve mudar imediatamente para o procedimento MAYDAY.

### 6.5.4. SÉCURITÉ — aviso de segurança

SÉCURITÉ é utilizado para transmitir informações importantes relacionadas à segurança da navegação ou avisos meteorológicos relevantes.

A palavra deve ser pronunciada três vezes:

**SÉCURITÉ, SÉCURITÉ, SÉCURITÉ.**

A chamada pode ser dirigida a todas as estações ou a uma área específica, conforme a natureza do aviso.

#### Exemplo de chamada SÉCURITÉ

Imagine que uma embarcação avistou um grande objeto flutuante próximo a uma rota de navegação.

<box border radius="lg" padding={3} gap={2}>
  <badge color="info">EXEMPLO DE TRANSMISSÃO</badge>
  **SÉCURITÉ, SÉCURITÉ, SÉCURITÉ.**

  Todas as estações, todas as estações, todas as estações.

  Aqui é a embarcação MAR AZUL.

  Informamos a presença de um grande objeto flutuante à deriva, próximo à posição latitude 23 graus 37 minutos sul, longitude 45 graus 25 minutos oeste.

  Recomendamos atenção às embarcações que navegam na região.

  **CÂMBIO.**
  <button block color="secondary" variant="outline" onClick={() => GenUI.copy("SÉCURITÉ, SÉCURITÉ, SÉCURITÉ.\n\nTodas as estações, todas as estações, todas as estações.\n\nAqui é a embarcação MAR AZUL.\n\nInformamos a presença de um grande objeto flutuante à deriva, próximo à posição latitude 23 graus 37 minutos sul, longitude 45 graus 25 minutos oeste.\n\nRecomendamos atenção às embarcações que navegam na região.\n\nCÂMBIO.")}>
    <icon name="copy" size="xs"/> Copiar exemplo
  </button>
</box>

Esse tipo de comunicação ajuda a prevenir acidentes, permitindo que outras embarcações tomem precauções antes de encontrar o perigo.

<Cite refs={["turn947979search47","turn947979search52"]}/>

### 6.5.5. Rádio VHF marítimo e canal 16

<AsyncImage query="marine VHF fixed radio DSC distress red button channel 16 boat helm" aspectRatio="16:9" width="100%"/>

O rádio VHF marítimo é utilizado para comunicação entre embarcações e entre embarcações e estações costeiras.

O canal 16, na frequência de **156,800 MHz**, é destinado internacionalmente à chamada e ao tráfego de socorro e segurança por radiotelefonia.

É o canal fundamental que o navegante deve conhecer para transmitir uma chamada de emergência.

| Canal | Frequência | Finalidade |
|---|---:|---|
| VHF 16 | 156,800 MHz | Chamada e socorro por voz |
| VHF 70 | 156,525 MHz | Chamadas digitais seletivas — DSC |

**Uma distinção importante:** o canal 70 não deve ser utilizado para conversação por voz. Ele é destinado à chamada digital seletiva (DSC), que transmite alertas e informações digitais.

Depois de estabelecer contato pelo canal 16, as estações podem ser orientadas a mudar para um canal de trabalho apropriado, preservando o canal 16 para chamadas de socorro e segurança.

No Brasil, a Rede Nacional de Estações Costeiras (RENEC) integra o Serviço Móvel Marítimo e recebe comunicações relacionadas à salvaguarda da vida humana no mar. <Cite refs={["turn947979search12","turn947979search6","turn947979search48"]}/>

### 6.5.6. DSC — chamada seletiva digital

<AsyncImage query="marine VHF digital selective calling DSC red distress button MMSI radio display" aspectRatio="16:9" width="100%"/>

DSC significa *Digital Selective Calling*, ou chamada seletiva digital.

É um recurso que permite transmitir alertas digitais de socorro, urgência e segurança por meio de um rádio compatível.

Nos equipamentos VHF com DSC, existe normalmente um botão de emergência identificado como **DISTRESS**.

Quando corretamente configurado, o sistema pode transmitir automaticamente informações como:

- Identificação da embarcação por meio do número MMSI.
- Natureza da chamada de socorro.
- Posição geográfica, quando conectado a um receptor GPS ou GNSS.
- Horário da transmissão.

O MMSI (*Maritime Mobile Service Identity*) é um número de identificação de nove dígitos utilizado nas comunicações do Serviço Móvel Marítimo.

**Como funciona o alerta DSC:**

1. O operador identifica uma situação real de perigo grave e iminente.
2. Aciona o comando DISTRESS do rádio DSC, seguindo as instruções do equipamento.
3. O equipamento transmite o alerta digital pelo canal 70.
4. Estações costeiras e embarcações equipadas com DSC e em alcance podem receber o alerta.
5. A comunicação de socorro por voz é realizada no canal 16, conforme o procedimento aplicável.

<box background="surface-secondary" radius="lg" padding={3} gap={1}>
  **Cuidado com o botão DISTRESS**

  Não pressione o botão de socorro para testar o equipamento.

  O acionamento indevido pode gerar um alerta real e mobilizar recursos de emergência. Testes devem seguir os procedimentos específicos de teste do fabricante e as regras aplicáveis ao sistema.
</box>

O DSC não substitui a chamada por voz. Ele complementa o procedimento, permitindo que um alerta de socorro seja enviado rapidamente e com identificação digital da embarcação. <Cite refs={["turn947979search49","turn947979search0","turn947979search4"]}/>

### 6.5.7. O que fazer quando ouvir uma chamada MAYDAY?

Uma chamada de socorro não interessa apenas à embarcação que está em perigo. Todas as estações que a recebem devem agir de forma a não prejudicar a comunicação de emergência.

Ao ouvir um MAYDAY:

1. Interrompa qualquer transmissão que possa interferir no tráfego de socorro.
2. Mantenha escuta no canal 16.
3. Anote o nome e a identificação da embarcação.
4. Registre a posição e a natureza da emergência.
5. Avalie se sua embarcação pode prestar assistência com segurança.
6. Se nenhuma estação responsável responder e você puder ajudar, siga os procedimentos de reconhecimento ou retransmissão do alerta.
7. Não abandone a escuta nem transmita mensagens desnecessárias durante o tráfego de socorro.

Uma embarcação que recebe um pedido de socorro deve prestar auxílio quando possível, observando as condições de segurança e as obrigações aplicáveis ao comandante.

**Não responda simplesmente com uma mensagem genérica.** Se for prestar assistência, informe claramente quem está respondendo, qual auxílio pode oferecer e, quando aplicável, o tempo estimado de chegada.

<Cite refs={["turn947979search0","turn947979search4","turn947979search47"]}/>

### 6.5.8. Informações essenciais em uma chamada de emergência

A qualidade de uma chamada de socorro depende da precisão das informações transmitidas.

Uma mensagem incompleta pode dificultar a localização e atrasar a operação de salvamento.

| Informação | O que transmitir |
|---|---|
| Identificação | Nome da embarcação e indicativo de chamada, se disponível |
| MMSI | Número de identificação marítima, quando aplicável |
| Posição | Latitude e longitude ou referência geográfica conhecida |
| Emergência | Incêndio, colisão, naufrágio, pessoa ao mar etc. |
| Assistência | Reboque, combate a incêndio, resgate, atendimento médico |
| Pessoas a bordo | Número total e quantidade de pessoas feridas |
| Condições | Estado do mar, vento, visibilidade e evolução do problema |

**A posição é uma das informações mais importantes.** Se houver GPS, transmita as coordenadas com clareza, identificando latitude e longitude. Se não houver coordenadas disponíveis, informe referências geográficas que ajudem a localizar a embarcação.

### 6.5.9. Modelo prático para memorizar

<box border radius="lg" padding={3} gap={2}>
  **Estrutura de uma chamada MAYDAY**

  <list marker="number" gap={2}>
    <list-item>**Identificação do sinal:** MAYDAY, três vezes.</list-item>
    <list-item>**Identificação da embarcação:** nome repetido três vezes, indicativo ou outra identificação.</list-item>
    <list-item>**Posição:** latitude e longitude ou referência conhecida.</list-item>
    <list-item>**Natureza do perigo:** o que aconteceu.</list-item>
    <list-item>**Assistência necessária:** o que precisa ser feito.</list-item>
    <list-item>**Pessoas a bordo:** quantidade e condições dos ocupantes.</list-item>
    <list-item>**Informações adicionais:** dados que possam facilitar o resgate.</list-item>
  </list>
  <divider color="subtle"/>
  **Memorize esta sequência:**

  IDENTIFICAÇÃO → POSIÇÃO → PERIGO → ASSISTÊNCIA → PESSOAS A BORDO.
</box>

### 6.5.10. Erros comuns na comunicação de socorro

- Utilizar MAYDAY para problemas que não representam perigo grave e iminente.
- Confundir PAN-PAN com MAYDAY.
- Transmitir uma chamada sem informar a posição.
- Falar rapidamente ou de maneira incompreensível.
- Esquecer de informar o número de pessoas a bordo.
- Utilizar o canal 70 para conversação por voz.
- Pressionar o botão DISTRESS para testar o equipamento.
- Continuar transmitindo mensagens rotineiras durante uma emergência.
- Encerrar a comunicação sem aguardar ou acompanhar as orientações recebidas.

### 6.5.11. Quadro-resumo — Memorize para a prova

| Expressão | Significado | Prioridade |
|---|---|---|
| MAYDAY | Perigo grave e iminente | Máxima |
| PAN-PAN | Urgência | Alta |
| SÉCURITÉ | Aviso de segurança | Segurança |

| Canal | Frequência | Utilização |
|---|---:|---|
| VHF 16 | 156,800 MHz | Socorro e chamada por voz |
| VHF 70 | 156,525 MHz | DSC — comunicação digital |

<box border radius="lg" padding={3} gap={2}>
  **Cinco informações fundamentais**

  1. MAYDAY é repetido três vezes.
  2. PAN-PAN é repetido três vezes.
  3. SÉCURITÉ é repetido três vezes.
  4. O canal 16 é utilizado para chamadas de socorro por voz.
  5. O canal 70 é utilizado para chamadas digitais DSC, não para conversação por voz.

  **Regra de ouro:** em uma emergência, transmita primeiro o essencial: quem você é, onde está, o que aconteceu e de que ajuda precisa.
</box>

### 6.5.12. Quiz de fixação

{@body const questions = [{q:"Quando deve ser utilizada a expressão MAYDAY?",a:["Quando a embarcação deseja conversar com outra","Quando existe perigo grave e iminente e é necessária assistência imediata","Para transmitir avisos meteorológicos","Para solicitar informações sobre o porto"],c:1,e:"MAYDAY é reservado às situações de perigo grave e iminente que exigem assistência imediata."},{q:"Qual expressão deve ser utilizada para transmitir uma mensagem urgente sobre a segurança de uma embarcação ou pessoa?",a:["SÉCURITÉ","MAYDAY","PAN-PAN","SOS"],c:2,e:"PAN-PAN indica urgência, sem necessariamente representar perigo grave e iminente."},{q:"Qual é a finalidade do canal VHF 16?",a:["Conversação rotineira exclusiva entre embarcações","Transmissão de música e entretenimento","Chamadas e tráfego de socorro e segurança por voz","Transmissão digital DSC exclusivamente"],c:2,e:"O canal 16, na frequência de 156,800 MHz, é destinado à chamada e ao tráfego de socorro e segurança por radiotelefonia."},{q:"Qual é a finalidade do canal VHF 70?",a:["Comunicação por voz entre embarcações","Chamadas digitais seletivas (DSC)","Comunicação com aeronaves em qualquer situação","Transmissão de avisos meteorológicos por voz"],c:1,e:"O canal 70, na frequência de 156,525 MHz, é destinado à chamada seletiva digital e não deve ser usado para conversação por voz."},{q:"Qual informação é essencial em uma chamada MAYDAY?",a:["A marca do motor","O preço da embarcação","A posição geográfica da embarcação","O nome do estaleiro"],c:2,e:"A posição geográfica permite que os serviços de salvamento localizem a embarcação em perigo."},{q:"Qual é a finalidade do DSC?",a:["Substituir todos os equipamentos de navegação","Transmitir alertas digitais de socorro, urgência e segurança","Transmitir somente mensagens de rotina","Controlar automaticamente o motor da embarcação"],c:1,e:"O DSC permite transmitir chamadas digitais, incluindo alertas de socorro com identificação da embarcação e posição, quando disponíveis."},{q:"O que deve fazer uma embarcação que recebe uma chamada MAYDAY?",a:["Continuar suas conversas normalmente","Mudar de canal e ignorar a chamada","Evitar interferir, manter escuta e avaliar a possibilidade de prestar assistência","Desligar o rádio"],c:2,e:"As estações devem preservar o tráfego de socorro, manter escuta e prestar assistência quando possível e seguro."}]}
{@body const [answers,setAnswers] = DIL.useState({})}
{@body const [graded,setGraded] = DIL.useState(false)}
{@body const score = questions.reduce((s,q,i)=>s+(answers[i]===String(q.c)?1:0),0)}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Teste seus conhecimentos**
    <badge color="info">{Object.keys(answers).length} de 7 respondidas</badge>
  </row>
  {#each questions as q,i}
    <box key={i} gap={2}>
      **{i+1}. {q.q}**
      <radio-group direction="col" value={answers[i]??""} disabled={graded} onChange={v=>setAnswers(old=>({...old,[i]:v}))}>
        {#each q.a as option,j}
          <radio value={String(j)}>{String.fromCharCode(65+j)}) {option}</radio>
        {/each}
      </radio-group>
      {#if graded}
        <box background="surface-secondary" radius="md" padding={2} gap={1}>
          <row align="center" gap={2}>
            {#if answers[i]===String(q.c)}
              <icon name="check-circle-filled" color="success"/>
              <text color="success" weight="semibold" size="sm">Correta</text>
            {:else}
              <icon name="x-circle" color="danger"/>
              <text color="danger" weight="semibold" size="sm">Incorreta — resposta {String.fromCharCode(65+q.c)}</text>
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
    <title size="xl" color={score>=6?"success":"default"} tabularNums>{score}/7 acertos</title>
    <text size="sm">{score===7?"Excelente. Você domina os fundamentos da comunicação de emergência por rádio.":score>=5?"Bom resultado. Revise as diferenças entre as chamadas e os canais.":"É necessário revisar os procedimentos antes de avançar."}</text>
    <button block color="secondary" variant="outline" onClick={()=>{setAnswers({});setGraded(false)}}>Refazer questionário</button>
  {:else}
    <button block disabled={Object.keys(answers).length!==7} onClick={()=>setGraded(true)}>Corrigir respostas</button>
  {/if}
</box>

### Referências técnicas

- **IMO — Resolução A.918(22):** *IMO Standard Marine Communication Phrases*. <Link ref="turn947979search47" title="Documento oficial da IMO"/>.
- **ITU — Radio Regulations, edição 2024:** procedimentos de comunicação de socorro e frequências marítimas. <Link ref="turn947979search50" title="Regulamento Internacional de Radiocomunicações"/>.
- **Anatel — Ato nº 883/2024, com alterações posteriores:** destinação das frequências do serviço móvel marítimo. <Link ref="turn947979search12" title="Quadro oficial de atribuição de frequências"/>.
- **Marinha do Brasil — Serviço Móvel Marítimo e RENEC.** <Link ref="turn947979search6" title="Rede Nacional de Estações Costeiras"/>.
- **U.S. Coast Guard — GMDSS Frequently Asked Questions.** <Link ref="turn947979search4" title="Procedimentos de chamada MAYDAY e DSC"/>.

---

**Próxima seção: 6.6 — Procedimentos em Situações de Perigo.**

Vamos organizar a resposta inicial a emergências a bordo: avaliação do risco, proteção dos passageiros, comunicação, acionamento dos equipamentos de segurança e coordenação das primeiras ações até a chegada do socorro.
