<!-- message_id: b79c0d94-3505-4642-a912-1724e746b696 | node_id: b79c0d94-3505-4642-a912-1724e746b696 | chain_index: 159 -->

# 9.5 — Comunicação de Rotina

## 9.5.1. Introdução

O rádio VHF marítimo não serve apenas para situações de emergência. Ele também é utilizado na comunicação operacional do dia a dia, permitindo que embarcações troquem informações, coordenem manobras e mantenham contato com estações costeiras.

Uma comunicação de rotina deve ser **objetiva, breve, identificável e realizada no canal apropriado**.

O comandante precisa saber:
- Como chamar outra embarcação.
- Como identificar corretamente sua embarcação.
- Como estabelecer contato com uma estação costeira.
- Quando utilizar o Canal 16 e quando mudar para um canal de trabalho.
- Como transmitir informações sem ocupar desnecessariamente os canais de chamada e segurança.

A regra prática é simples: estabeleça o contato pelo canal apropriado, identifique quem está chamando e quem está sendo chamado, transmita apenas a informação necessária e encerre a comunicação corretamente.

## 9.5.2. Comunicação de rotina e comunicação de emergência

É importante não confundir uma chamada operacional com uma chamada de urgência ou socorro.

| Tipo de comunicação | Finalidade | Exemplo |
|---|---|---|
| Rotina | Trocar informações operacionais | Confirmar posição ou combinar encontro |
| Segurança | Transmitir informação relevante à navegação | Informar perigo localizado |
| Urgência | Solicitar atenção ou assistência urgente | Pane que exige auxílio, sem perigo grave e iminente |
| Socorro | Solicitar assistência imediata | Embarcação em risco grave e iminente |

Nas comunicações de rotina, não se utilizam MAYDAY, PAN-PAN ou SÉCURITÉ como simples expressões de abertura. Esses sinais têm significados específicos e devem ser reservados às situações correspondentes.

## 9.5.3. Como iniciar uma chamada entre embarcações

Uma chamada de rotina deve permitir que o destinatário identifique rapidamente quem está chamando e a quem a mensagem se destina.

A estrutura básica é:

1. Selecionar o canal autorizado e apropriado para a chamada.
2. Chamar a embarcação desejada pelo nome ou indicativo de chamada, quando conhecido.
3. Informar o nome ou indicativo da própria embarcação.
4. Aguardar a resposta.
5. Confirmar o contato e transmitir a mensagem.

### Exemplo prático

Uma embarcação chamada *Mar Azul* deseja estabelecer contato com outra embarcação chamada *Estrela do Mar*.

<box border radius="lg" padding={3} gap={2}>
  **Primeira chamada**

  <text preserveWhitespace>{`ESTRELA DO MAR, ESTRELA DO MAR.

AQUI É MAR AZUL.

ESTRELA DO MAR, ESTÁ ME OUVINDO?

CÂMBIO.`}</text>
  <divider color="subtle"/>
  **Resposta**

  <text preserveWhitespace>{`MAR AZUL, AQUI É ESTRELA DO MAR.

ESTOU RECEBENDO SUA TRANSMISSÃO.

PODE FALAR.

CÂMBIO.`}</text>
  <divider color="subtle"/>
  **Continuação**

  <text preserveWhitespace>{`ESTRELA DO MAR, AQUI É MAR AZUL.

ESTAMOS A APROXIMADAMENTE UMA MILHA
A BORESTE DA SUA POSIÇÃO.

GOSTARIA DE CONFIRMAR NOSSO PONTO DE ENCONTRO.

CÂMBIO.`}</text>
  <caption>Exemplo didático de comunicação. A expressão “câmbio” indica que a estação terminou sua transmissão e aguarda a resposta.</caption>
</box>

A repetição excessiva do nome da estação não é necessária em toda transmissão. O objetivo é evitar ambiguidades, especialmente no início do contato.

## 9.5.4. Uso correto do Canal 16

O Canal 16 (156,800 MHz) é uma frequência internacional de socorro, segurança e chamada por radiotelefonia.

Ele não deve ser tratado como um canal para conversas prolongadas.

Quando não houver um canal de trabalho apropriado disponível, pode ser utilizado para estabelecer brevemente o contato. Depois que as estações se identificarem, devem combinar a mudança para um canal de trabalho adequado.

A sequência é:

1. Escutar o canal antes de transmitir.
2. Verificar se não há tráfego de socorro, urgência ou segurança.
3. Fazer uma chamada curta, identificando as estações.
4. Combinar um canal de trabalho autorizado.
5. Mudar para esse canal e prosseguir a conversa.

A IMO recomenda que, sempre que possível, a chamada seja feita diretamente em uma frequência de trabalho apropriada. Quando o Canal 16 for necessário para estabelecer o contato, a chamada deve ser breve. <Cite refs={["turn485212search36","turn485212search37"]}/>

**Exemplo:**

<box border radius="lg" padding={3} gap={2}>
  **Estabelecimento de contato**

  <text preserveWhitespace>{`ESTRELA DO MAR, AQUI É MAR AZUL.

ESTOU CHAMANDO PELO CANAL 16.

SUGIRO CONTINUARMOS NO CANAL DE TRABALHO
AUTORIZADO INDICADO PELA ESTAÇÃO.

CÂMBIO.`}</text>
  <divider color="subtle"/>
  **Após a confirmação**

  <text preserveWhitespace>{`MAR AZUL, AQUI É ESTRELA DO MAR.

AFIRMATIVO. VAMOS MUDAR PARA O CANAL COMBINADO.

CÂMBIO.`}</text>
</box>

O canal de trabalho deve ser selecionado conforme a finalidade da comunicação, a tabela de frequências vigente e as instruções das estações envolvidas. Não se deve presumir que qualquer canal esteja livre ou autorizado para qualquer tipo de conversa.

## 9.5.5. Escolha do canal de trabalho

O VHF marítimo possui canais destinados a diferentes finalidades. A seleção incorreta pode causar interferência em comunicações importantes ou utilização indevida de frequências.

Alguns exemplos de canais com finalidades específicas:

| Canal | Frequência | Finalidade geral |
|---|---:|---|
| 06 | 156,300 MHz | Comunicações de segurança entre embarcações e operações SAR, conforme aplicável |
| 13 | 156,650 MHz | Segurança da navegação entre embarcações |
| 16 | 156,800 MHz | Socorro, urgência, segurança e chamada por voz |
| 70 | 156,525 MHz | Chamada seletiva digital (DSC), sem voz |

<Cite refs={["turn485212search0","turn485212search3"]}/>

**Atenção:** os canais 06 e 13 não são canais universais para qualquer conversa de rotina. Suas finalidades devem ser respeitadas. Para comunicação operacional, utilize um canal de trabalho apropriado à atividade e às regras locais.

## 9.5.6. Comunicação com embarcações próximas

Durante a navegação, pode ser necessário trocar informações com outras embarcações para coordenar encontros, manobras ou passagem em áreas de tráfego.

A comunicação deve ser:
- Clara: utilizar frases curtas e compreensíveis.
- Objetiva: transmitir somente o necessário.
- Identificada: deixar claro quem transmite e quem recebe.
- Precisa: informar posições e referências sem ambiguidades.
- Disciplinada: evitar conversas paralelas e transmissões desnecessárias.

### Exemplo: coordenação de encontro

Duas embarcações se aproximam de uma área estreita de navegação e precisam coordenar a passagem.

<box border radius="lg" padding={3} gap={2}>
  **Embarcação Mar Azul**

  <text preserveWhitespace>{`ESTRELA DO MAR, AQUI É MAR AZUL.

ESTAMOS SE APROXIMANDO DA ENTRADA
DO CANAL PELO SUL.

QUAL É SUA POSIÇÃO E INTENÇÃO DE MANOBRA?

CÂMBIO.`}</text>
  <divider color="subtle"/>
  **Embarcação Estrela do Mar**

  <text preserveWhitespace>{`MAR AZUL, AQUI É ESTRELA DO MAR.

ESTAMOS AO NORTE DA ENTRADA,
MANTENDO NOSSA POSIÇÃO.

VAMOS AGUARDAR SUA PASSAGEM.

CÂMBIO.`}</text>
</box>

A comunicação ajuda na coordenação, mas não substitui as regras de governo e navegação do RIPEAM. Cada comandante continua responsável pela vigilância e pela manobra segura da própria embarcação.

## 9.5.7. Comunicação com estações costeiras

Estações costeiras são estações fixas em terra que participam do Serviço Móvel Marítimo. Podem fornecer serviços de comunicação, informações e apoio conforme sua área de cobertura e atribuições.

Uma embarcação pode estabelecer contato com uma estação costeira para:
- Solicitar informações disponíveis sobre a navegação.
- Comunicar uma situação que afete a segurança.
- Obter orientação sobre serviços prestados pela estação.
- Transmitir ou receber mensagens dentro das condições autorizadas.

Nem toda estação costeira oferece os mesmos serviços. Antes de chamar, é importante conhecer sua identificação, área de cobertura, canais de operação e horários de serviço, quando aplicáveis.

### Exemplo de chamada

<box border radius="lg" padding={3} gap={2}>
  **Chamada à estação costeira**

  <text preserveWhitespace>{`ESTAÇÃO COSTEIRA [NOME], ESTAÇÃO COSTEIRA [NOME].

AQUI É MAR AZUL, MAR AZUL.

SOLICITO INFORMAÇÕES SOBRE AS CONDIÇÕES
DE NAVEGAÇÃO NA ÁREA.

CÂMBIO.`}</text>
  <divider color="subtle"/>
  **Resposta da estação**

  <text preserveWhitespace>{`MAR AZUL, AQUI É ESTAÇÃO COSTEIRA [NOME].

RECEBIDO. INFORME SUA POSIÇÃO
E A INFORMAÇÃO DESEJADA.

CÂMBIO.`}</text>
  <caption>Modelo didático. Substitua os campos entre colchetes pela identificação real da estação.</caption>
</box>

Não se deve presumir que uma estação costeira tenha radar, serviço de controle de tráfego, previsão meteorológica ou capacidade de prestar assistência direta. O serviço efetivamente disponível deve ser confirmado.

## 9.5.8. Expressões utilizadas na radiotelefonia

Algumas expressões padronizadas ajudam a tornar a comunicação mais eficiente.

| Expressão | Significado |
|---|---|
| THIS IS | Identifica a estação que está transmitindo |
| OVER | Terminei minha transmissão e aguardo resposta |
| OUT | A comunicação foi encerrada; não espero resposta |
| ROGER | Recebi e compreendi sua transmissão |
| SAY AGAIN | Solicito que repita a mensagem |
| STAND BY | Aguarde; responderei assim que possível |
| AFFIRMATIVE | Sim |
| NEGATIVE | Não |
| CORRECTION | Vou corrigir uma informação transmitida |
| I SPELL | Vou soletrar a palavra ou identificação |

**Atenção à diferença entre OVER e OUT:**

- OVER: a transmissão terminou, mas a comunicação continua e se espera resposta.
- OUT: a comunicação terminou e não se espera resposta.

Não é necessário utilizar as duas expressões juntas. Em procedimentos internacionais, deve-se observar a fraseologia padronizada da IMO.

## 9.5.9. Alfabeto fonético internacional

Quando nomes, indicativos de chamada ou outras informações podem ser confundidos, utiliza-se o alfabeto fonético internacional.

Cada letra é substituída por uma palavra padronizada.

| Letra | Palavra | Pronúncia aproximada |
|---|---|---|
| A | Alfa | AL-fa |
| B | Bravo | BRA-vo |
| C | Charlie | CHAR-li |
| D | Delta | DEL-ta |
| E | Echo | É-co |
| F | Foxtrot | FÓKS-trot |
| G | Golf | GOLF |
| H | Hotel | ho-TEL |
| I | India | ÍN-di-a |
| J | Juliett | DJU-li-ÉT |
| K | Kilo | KÍ-lo |
| L | Lima | LÍ-ma |
| M | Mike | MAIK |
| N | November | no-VÉM-ber |
| O | Oscar | ÓS-car |
| P | Papa | pa-PÁ |
| Q | Quebec | que-BÉK |
| R | Romeo | RÔ-mi-o |
| S | Sierra | si-ÉR-ra |
| T | Tango | TÂN-go |
| U | Uniform | IÚ-ni-form |
| V | Victor | VÍK-tor |
| W | Whiskey | UÍS-ki |
| X | X-ray | ÉKS-rei |
| Y | Yankee | IÂN-ki |
| Z | Zulu | ZÚ-lu |

### Exemplo prático

Imagine que o nome de uma embarcação seja *Mar Azul* e seja necessário soletrar a palavra AZUL.

<box border radius="lg" padding={3} gap={2}>
  <title size="xl" textAlign="center">AZUL</title>
  <grid columns={4} gap={2}>
    {#each [{l:"A",p:"Alfa"},{l:"Z",p:"Zulu"},{l:"U",p:"Uniform"},{l:"L",p:"Lima"}] as item}
      <grid-item>
        <box background="surface-secondary" radius="md" padding={2} align="center" gap={1}>
          <title size="2xl">{item.l}</title>
          **{item.p}**
        </box>
      </grid-item>
    {/each}
  </grid>
  <text color="secondary" size="sm">Transmissão: “AZUL, ALFA ZULU UNIFORM LIMA”.</text>
</box>

O alfabeto fonético é especialmente útil para evitar erros na identificação de embarcações, indicativos de chamada e palavras que possam ser confundidas devido a ruídos ou interferências.

## 9.5.10. Qualidade e disciplina na transmissão

Uma comunicação tecnicamente correta também depende da qualidade do sinal e da disciplina do operador.

Antes de transmitir:

1. Verifique se o rádio está ligado e no canal correto.
2. Ajuste o volume para ouvir adequadamente.
3. Ajuste o squelch para eliminar ruídos excessivos sem bloquear sinais fracos.
4. Escute o canal antes de pressionar o PTT.
5. Posicione o microfone conforme as recomendações do fabricante.
6. Pressione o botão de transmissão e fale de maneira clara.
7. Solte o PTT ao terminar a transmissão.

### Potência de transmissão

Muitos rádios VHF marítimos oferecem opções de potência baixa e alta.

A potência baixa deve ser utilizada quando for suficiente para estabelecer uma comunicação confiável, reduzindo interferências e o consumo de energia.

A potência alta pode ser necessária quando a distância ou as condições de propagação dificultam o contato, respeitando os limites regulamentares e as características do equipamento.

Não se deve utilizar potência elevada indiscriminadamente.

### Regras de etiqueta operacional

- Não interromper uma comunicação em andamento.
- Não transmitir sem necessidade.
- Não utilizar linguagem ofensiva.
- Não ocupar o Canal 16 com conversas particulares.
- Não utilizar canais de operações portuárias para assuntos alheios à finalidade autorizada.
- Não transmitir informações falsas.
- Não manter o PTT pressionado sem falar.
- Não divulgar informações pessoais ou operacionais desnecessárias.

A IMO recomenda escutar antes de transmitir, preparar a mensagem, utilizar a menor potência suficiente e evitar chamadas e repetições desnecessárias. <Cite refs={["turn485212search37","turn485212search36"]}/>

## 9.5.11. Exemplo integrado: comunicação durante um passeio náutico

Imagine duas embarcações navegando na região de Caraguatatuba, no litoral paulista.

A embarcação *Mar Azul* deseja combinar um ponto de encontro com a embarcação *Estrela do Mar*.

**Etapa 1 — Preparação**

O comandante verifica o canal, escuta para confirmar que está livre e prepara a mensagem.

**Etapa 2 — Chamada**

A embarcação estabelece contato pelo canal apropriado, utilizando o Canal 16 somente se necessário e permitido para uma chamada breve.

**Etapa 3 — Identificação**

As embarcações identificam quem transmite e quem recebe.

**Etapa 4 — Mudança para canal de trabalho**

Se o contato foi estabelecido no Canal 16, as estações combinam um canal de trabalho autorizado e adequado.

**Etapa 5 — Transmissão da informação**

A embarcação informa sua posição, intenção de navegação e ponto de encontro.

**Etapa 6 — Encerramento**

As estações confirmam que receberam a informação, encerram a conversa e liberam o canal.

<AsyncImage query="recreational motorboats cruising together coastal waters Caraguatatuba Sao Paulo Brazil" aspectRatio="16:9" width="100%"/>

O exemplo demonstra que a comunicação de rotina não exige mensagens longas. Exige identificação, clareza e respeito aos procedimentos.

## 9.5.12. Erros comuns na comunicação de rotina

| Erro | Problema causado |
|---|---|
| Utilizar o Canal 16 para conversas prolongadas | Prejudica chamadas importantes e o tráfego de segurança |
| Não identificar a embarcação | Dificulta a identificação do transmissor |
| Falar muito rápido | Reduz a compreensão |
| Não escutar antes de transmitir | Pode provocar interferência |
| Não confirmar a mudança de canal | Pode fazer as estações perderem contato |
| Utilizar canal inadequado | Pode violar a finalidade atribuída à frequência |
| Utilizar potência excessiva | Aumenta interferências desnecessárias |
| Não conhecer o alfabeto fonético | Aumenta erros na identificação |

## 9.5.13. Quadro-resumo

<box border radius="lg" padding={3} gap={2}>
  <title size="lg">Comunicação de rotina — consulta rápida</title>
  <list marker="number" gap={2}>
    <list-item>**Escute primeiro:** confirme que o canal está livre.</list-item>
    <list-item>**Identifique-se:** informe quem chama e quem está sendo chamado.</list-item>
    <list-item>**Seja objetivo:** transmita apenas o necessário.</list-item>
    <list-item>**Escolha o canal adequado:** não prolongue conversas no Canal 16.</list-item>
    <list-item>**Confirme a mudança:** não altere o canal sem combinar com a outra estação.</list-item>
    <list-item>**Encerre corretamente:** utilize a fraseologia adequada.</list-item>
  </list>
  <divider color="subtle"/>
  **Expressões essenciais:** THIS IS, OVER, OUT, ROGER, SAY AGAIN e STAND BY.
</box>

## 9.5.14. Quiz de fixação

{@body const questions = [
{q:"Qual é a principal finalidade da comunicação de rotina pelo rádio VHF?",a:["Solicitar socorro em qualquer circunstância","Trocar informações operacionais e estabelecer contatos","Substituir todas as regras do RIPEAM","Transmitir exclusivamente previsões meteorológicas"],c:1,e:"A comunicação de rotina permite trocar informações operacionais, coordenar atividades e manter contato entre estações."},
{q:"Antes de iniciar uma transmissão, o operador deve:",a:["Aumentar a potência ao máximo","Pressionar o PTT imediatamente","Escutar o canal e verificar se está sendo utilizado","Mudar sempre para o Canal 70"],c:2,e:"A escuta prévia evita interferências em comunicações que já estejam acontecendo."},
{q:"Qual é a finalidade principal do Canal 16?",a:["Conversas prolongadas entre embarcações","Comunicação por voz de socorro, urgência, segurança e chamada","Comunicação exclusivamente por DSC","Comunicação particular entre passageiros"],c:1,e:"O Canal 16 é a frequência internacional de radiotelefonia para socorro, urgência, segurança e chamada."},
{q:"Quando uma chamada de rotina é iniciada pelo Canal 16, qual deve ser a conduta adequada?",a:["Permanecer no Canal 16 durante toda a conversa","Combinar a mudança para um canal de trabalho apropriado","Desligar o rádio","Mudar para o Canal 70 e continuar falando"],c:1,e:"A chamada no Canal 16 deve ser breve. A conversa deve prosseguir em canal de trabalho adequado."},
{q:"O que significa a expressão OVER?",a:["A comunicação foi definitivamente encerrada","Solicito socorro imediato","Terminei minha transmissão e aguardo resposta","Não compreendi nenhuma palavra"],c:2,e:"OVER indica que o transmissor terminou sua mensagem e aguarda uma resposta."},
{q:"Qual expressão indica que a comunicação terminou e não se espera resposta?",a:["OVER","OUT","ROGER","STAND BY"],c:1,e:"OUT indica encerramento da comunicação, sem expectativa de resposta."},
{q:"Para que serve o alfabeto fonético internacional?",a:["Medir a intensidade do vento","Substituir os canais de comunicação","Soletrar letras e evitar confusão na identificação","Indicar a profundidade da água"],c:2,e:"O alfabeto fonético padroniza a transmissão de letras e ajuda a evitar erros de identificação."},
{q:"Qual é a conduta adequada em relação à potência de transmissão?",a:["Utilizar sempre a potência máxima","Utilizar a menor potência suficiente para uma comunicação confiável","Nunca utilizar potência baixa","Alterar a potência durante cada palavra"],c:1,e:"A menor potência suficiente reduz interferências desnecessárias e consumo de energia."},
{q:"Qual canal está destinado exclusivamente à chamada seletiva digital (DSC), sem comunicação por voz?",a:["Canal 06","Canal 13","Canal 16","Canal 70"],c:3,e:"O Canal 70, em 156,525 MHz, é destinado ao DSC e não pode ser utilizado para conversação por voz."}
]}
{@body const [answers,setAnswers] = DIL.useState({})}
{@body const [graded,setGraded] = DIL.useState(false)}
{@body const score = questions.reduce((n,q,i)=>n+(answers[i]===String(q.c)?1:0),0)}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Avaliação — Seção 9.5**
    <badge color="info">{Object.keys(answers).length}/{questions.length} respondidas</badge>
  </row>
  <box background="surface-tertiary" radius="full" height="6px" clip>
    <box background="surface-inverted" radius="full" height="6px" width={`${Object.keys(answers).length/questions.length*100}%`}/>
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
      **{score>=8?"Excelente domínio da comunicação de rotina.":score>=6?"Resultado razoável. Revise os pontos incorretos.":"Revise os procedimentos antes de avançar."}**
      <text color="secondary" size="sm">Aproveitamento: {Math.round(score/questions.length*100)}%</text>
      <button block variant="outline" onClick={()=>{setAnswers({});setGraded(false)}}>Refazer avaliação</button>
    </box>
  {:else}
    <button block disabled={Object.keys(answers).length!==questions.length} onClick={()=>setGraded(true)}>Corrigir avaliação</button>
  {/if}
</box>

## Referências técnicas

- **IMO — Resolução A.954(23):** *Proper Use of VHF Channels at Sea*, com orientações para chamadas, escuta, disciplina, mudança de canal e potência de transmissão. <Cite refs={["turn485212search36","turn485212search37"]}/>
- **IMO — Resolução A.918(22):** *IMO Standard Marine Communication Phrases*, referência para fraseologia marítima padronizada.
- **Anatel — Ato nº 883/2024 e alterações posteriores:** requisitos técnicos e operacionais do Serviço Móvel Marítimo e arranjos de canais VHF. <Cite refs={["turn485212search0"]}/>
- **Anatel — Resolução nº 789/2026:** disposições nacionais relativas à utilização de frequências do serviço móvel marítimo. <Cite refs={["turn485212search3"]}/>

---

<badge color="success">Seção 9.5 concluída</badge>

A próxima seção será **9.6 — Comunicação com Estações Costeiras**, aprofundando os procedimentos de contato com estações em terra, solicitação de informações, identificação, alcance e limitações do serviço costeiro.
