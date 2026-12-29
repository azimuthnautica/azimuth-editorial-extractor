<!-- message_id: 23361c75-ddf6-451e-893f-ccf0a399bccb | node_id: 23361c75-ddf6-451e-893f-ccf0a399bccb | chain_index: 56 -->

## 6.4 — Sinais Sonoros de Emergência

Os sinais sonoros são recursos utilizados para transmitir alertas e chamar a atenção de outras embarcações em situações de perigo, baixa visibilidade ou necessidade de assistência.

Na navegação, o som pode ser percebido mesmo quando a embarcação não está visível. Por isso, apitos, buzinas e outros equipamentos acústicos desempenham um papel importante na prevenção de acidentes e nas operações de emergência.

É necessário, entretanto, distinguir duas finalidades:

- **Sinais sonoros de manobra e advertência:** utilizados para indicar manobras, intenções ou situações de risco de colisão, conforme o RIPEAM.
- **Sinais sonoros de socorro:** utilizados para indicar perigo e necessidade de assistência.

Essa diferença é essencial. Uma sequência de apitos que indica uma manobra não deve ser interpretada automaticamente como um pedido de socorro.

### 6.4.1. Sinal sonoro contínuo de perigo

<AsyncImage query="marine vessel emergency fog horn ship horn at sea" aspectRatio="16:9" width="100%"/>

O Anexo IV do RIPEAM reconhece como sinal de perigo o **som contínuo produzido por qualquer aparelho de sinalização de nevoeiro**.

Esse sinal pode ser utilizado para chamar a atenção de outras embarcações quando existe uma situação de perigo e necessidade de assistência.

O som contínuo deve ser entendido como um sinal de emergência, e não como uma sequência comum de apitos de manobra.

**Atenção:** o fato de uma embarcação utilizar sua buzina não significa, por si só, que esteja pedindo socorro. É necessário considerar a característica do sinal e o contexto da navegação.

### 6.4.2. Sinal SOS em código Morse

<AsyncImage query="SOS morse code distress signal three short three long three short maritime radio illustration" aspectRatio="16:9" width="100%"/>

O sinal SOS é um dos sinais internacionais de socorro mais conhecidos.

Ele é transmitido em código Morse por uma sequência de três sinais curtos, três sinais longos e três sinais curtos.

<box border radius="lg" padding={3} gap={2}>
  <title size="2xl" textAlign="center" tabularNums>SOS</title>
  <title size="xl" textAlign="center" color="danger">··· ——— ···</title>
  <text color="secondary" textAlign="center" size="sm">Três curtos · Três longos · Três curtos</text>
  <divider color="subtle"/>
  <row justify="center" gap={2}>
    {#each ["curto","curto","curto","longo","longo","longo","curto","curto","curto"] as item,i}
      <box key={i} width={item==="curto"?"12px":"30px"} height="12px" radius="full" background={item==="curto"?"#16A34A":"#DC2626"}/>
    {/each}
  </row>
  <caption textAlign="center">Representação visual da sequência Morse</caption>
</box>

O SOS pode ser transmitido por diferentes meios:

- Rádio, em equipamentos que permitam transmissão em código Morse.
- Sinais luminosos, utilizando uma lanterna ou outro dispositivo adequado.
- Sinais sonoros, por meio de apitos ou outros equipamentos capazes de reproduzir a sequência.

A sequência deve ser reconhecível e repetida de forma clara.

**Importante:** SOS não é uma palavra ou abreviação de uma frase. É uma sequência convencional de código Morse adotada internacionalmente como sinal de socorro.

### 6.4.3. Outros sinais acústicos previstos no RIPEAM

Além do som contínuo produzido por aparelho de sinalização de nevoeiro e do SOS em código Morse, o Anexo IV do RIPEAM reconhece outros sinais de perigo.

Um deles é o disparo de arma de fogo ou outro sinal explosivo em intervalos de aproximadamente um minuto.

Esse recurso consta na relação internacional de sinais de socorro, mas não deve ser interpretado como recomendação para que o navegante utilize armas de fogo. O emprego de explosivos ou dispositivos pirotécnicos exige condições específicas de segurança e não é uma alternativa prática para a maioria das embarcações de recreio.

O Anexo IV também reconhece sinais transmitidos por sistemas de radiocomunicação, como o alerta digital seletivo e os equipamentos de localização de emergência. Esses recursos serão aprofundados nas próximas seções. <Cite refs={["turn512446search0","turn512446search2","turn512446search38"]}/>

### 6.4.4. Não confunda sinais sonoros de socorro com sinais de manobra

O RIPEAM estabelece sinais sonoros específicos para indicar as manobras de uma embarcação.

Esses sinais são diferentes dos sinais de socorro.

| Sinal sonoro | Significado |
|---|---|
| Um apito curto | Estou guinando para boreste |
| Dois apitos curtos | Estou guinando para bombordo |
| Três apitos curtos | Estou dando máquinas a ré |
| Pelo menos cinco apitos curtos e rápidos | Sinal de dúvida ou perigo |
| Som contínuo de aparelho de sinalização de nevoeiro | Sinal de perigo previsto no Anexo IV |

Os sinais de manobra são estabelecidos pela Regra 34 do RIPEAM. Já os sinais de baixa visibilidade são tratados na Regra 35.

<box background="surface-secondary" radius="lg" padding={3} gap={2}>
  **Atenção especial: cinco apitos curtos**

  Cinco ou mais apitos curtos e rápidos indicam dúvida ou perigo em relação às manobras ou intenções de outra embarcação.

  Esse sinal não é equivalente ao pedido formal de socorro. Ele serve para alertar que uma situação de risco está sendo percebida e exige atenção imediata.
</box>

### 6.4.5. Sinais sonoros em condições de visibilidade restrita

<AsyncImage query="ship fog horn vessel navigating dense sea fog low visibility" aspectRatio="16:9" width="100%"/>

Quando uma embarcação navega em condições de visibilidade restrita, como nevoeiro, chuva intensa ou fumaça, o RIPEAM determina a utilização de sinais sonoros em intervalos específicos.

A finalidade é permitir que outras embarcações percebam sua presença e identifiquem, dentro das regras aplicáveis, sua condição de navegação.

Alguns exemplos previstos na Regra 35:

| Condição da embarcação | Sinal sonoro |
|---|---|
| Embarcação de propulsão mecânica com seguimento | Um apito prolongado em intervalos não superiores a 2 minutos |
| Embarcação de propulsão mecânica parada, sem seguimento | Dois apitos prolongados, separados por cerca de 2 segundos, em intervalos não superiores a 2 minutos |
| Embarcação sem governo, com capacidade de manobra restrita, veleiro, embarcação engajada na pesca ou rebocando, nas condições previstas na regra | Um apito prolongado seguido de dois curtos, em intervalos não superiores a 2 minutos |

Esses sinais não são pedidos de socorro. São sinais regulamentares de presença e condição da embarcação em visibilidade restrita.

**Regra prática:** o navegante deve conhecer a diferença entre os sinais de manobra, os sinais de baixa visibilidade e os sinais de socorro. A confusão entre eles pode provocar interpretações perigosas.

### 6.4.6. O que fazer ao ouvir um sinal sonoro de emergência?

Ao ouvir um som contínuo de aparelho de sinalização de nevoeiro ou reconhecer um sinal SOS, o navegante deve considerar a possibilidade de existir uma embarcação em perigo.

Procedimentos recomendados:

1. Interromper atividades que possam prejudicar a percepção dos sinais.
2. Identificar a direção aproximada de onde vem o som.
3. Observar o horizonte e as proximidades, procurando sinais visuais de emergência.
4. Tentar estabelecer comunicação por rádio.
5. Informar a posição e as condições observadas às autoridades ou aos serviços de salvamento.
6. Avaliar a possibilidade de prestar assistência sem comprometer a segurança da própria embarcação.

O som pode sofrer alterações de intensidade e direção em razão do vento, da chuva, do relevo costeiro e das condições atmosféricas. Portanto, não se deve estimar uma posição precisa apenas pela percepção auditiva.

### 6.4.7. Cuidados com equipamentos de sinalização sonora

Os equipamentos acústicos precisam estar em condições adequadas de funcionamento.

Em uma inspeção preventiva, verifique:

- Se a buzina ou apito está acessível ao condutor.
- Se o equipamento produz um som suficientemente audível.
- Se não existem obstruções na saída de ar ou na abertura acústica.
- Se o sistema elétrico ou pneumático está funcionando, quando aplicável.
- Se os equipamentos de reserva estão disponíveis, quando exigidos.
- Se todos os tripulantes sabem reconhecer os sinais básicos.

Uma buzina defeituosa pode comprometer a capacidade de advertir outras embarcações, especialmente em condições de visibilidade restrita.

### 6.4.8. Quadro-resumo — Memorize para a prova

<box border radius="lg" padding={3} gap={2}>
  **Sinais sonoros e seus significados**

  - SOS: três sinais curtos, três longos e três curtos.
  - Som contínuo de aparelho de sinalização de nevoeiro: sinal internacional de perigo.
  - Um apito curto: guinando para boreste.
  - Dois apitos curtos: guinando para bombordo.
  - Três apitos curtos: dando máquinas a ré.
  - Cinco ou mais apitos curtos e rápidos: dúvida ou perigo em relação à manobra de outra embarcação.

  **Não misture as regras:** SOS e som contínuo de sinalização de nevoeiro pertencem aos sinais de perigo do Anexo IV. Os apitos de manobra pertencem à Regra 34. Os sinais de baixa visibilidade pertencem à Regra 35.
</box>

### 6.4.9. Quiz de fixação

{@body const questions = [{q:"Qual é a sequência correta do sinal SOS em código Morse?",a:["Dois curtos, dois longos e dois curtos","Três curtos, três longos e três curtos","Três longos e três curtos","Cinco curtos e cinco longos"],c:1,e:"SOS é representado por três sinais curtos, três longos e três curtos: ··· ——— ···."},{q:"Qual sinal sonoro contínuo é reconhecido pelo Anexo IV do RIPEAM como sinal de perigo?",a:["Qualquer buzina acionada uma vez","Som contínuo de aparelho de sinalização de nevoeiro","Três apitos curtos","Dois apitos prolongados"],c:1,e:"O som contínuo produzido por qualquer aparelho de sinalização de nevoeiro é um dos sinais internacionais de perigo."},{q:"O que significa um apito curto segundo a Regra 34 do RIPEAM?",a:["Estou guinando para boreste","Estou guinando para bombordo","Estou dando máquinas a ré","Estou pedindo socorro"],c:0,e:"Um apito curto indica que a embarcação está guinando para boreste."},{q:"O que significam três apitos curtos?",a:["Estou guinando para boreste","Estou guinando para bombordo","Estou dando máquinas a ré","Estou em perigo"],c:2,e:"Três apitos curtos indicam que a embarcação está dando máquinas a ré."},{q:"Qual é o significado de cinco ou mais apitos curtos e rápidos?",a:["Pedido internacional de socorro","Dúvida ou perigo em relação à manobra de outra embarcação","Embarcação fundeada","Manobra de atracação"],c:1,e:"Esse sinal é utilizado para indicar dúvida ou perigo em relação às manobras ou intenções de outra embarcação. Não é o sinal formal de socorro."},{q:"Qual regra do RIPEAM trata dos sinais sonoros em condições de visibilidade restrita?",a:["Regra 5","Regra 10","Regra 34","Regra 35"],c:3,e:"A Regra 35 estabelece os sinais sonoros que devem ser utilizados em condições de visibilidade restrita."}]}
{@body const [answers,setAnswers] = DIL.useState({})}
{@body const [graded,setGraded] = DIL.useState(false)}
{@body const score = questions.reduce((s,q,i)=>s+(answers[i]===String(q.c)?1:0),0)}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Teste seus conhecimentos**
    <badge color="info">{Object.keys(answers).length} de 6 respondidas</badge>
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
    <title size="xl" color={score>=5?"success":"default"} tabularNums>{score}/6 acertos</title>
    <text size="sm">{score===6?"Excelente. Você domina os sinais sonoros apresentados.":score>=4?"Bom resultado. Revise as regras correspondentes às respostas incorretas.":"Revise a seção antes de avançar."}</text>
    <button block color="secondary" variant="outline" onClick={()=>{setAnswers({});setGraded(false)}}>Refazer questionário</button>
  {:else}
    <button block disabled={Object.keys(answers).length!==6} onClick={()=>setGraded(true)}>Corrigir respostas</button>
  {/if}
</box>

### Referências técnicas

- **RIPEAM-72:** Regra 34 — Sinais de manobra e advertência; Regra 35 — Sinais sonoros em visibilidade restrita; Anexo IV — Sinais de perigo.
- <Link ref="turn512446search2" title="Organização Marítima Internacional — COLREG"/>.
- <Link ref="turn512446search0" title="U.S. Coast Guard — Anexo IV: Sinais Internacionais de Perigo"/>.
- <Link ref="turn512446search38" title="Resolução IMO A.1004(25) — Alterações do Anexo IV"/>.

---

**Próxima seção: 6.5 — Comunicação de Socorro por Rádio.**

Vamos estudar o procedimento MAYDAY, a chamada PAN-PAN, o canal VHF 16, o DSC e as informações essenciais que devem ser transmitidas em uma chamada de emergência.
