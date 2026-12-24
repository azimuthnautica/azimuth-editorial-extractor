# 3.14 — Sinais sonoros e luminosos de manobra e advertência (Regras 32, 33 e 34)

As luzes de navegação permitem identificar embarcações e suas condições de operação durante a noite e em situações de visibilidade restrita. Entretanto, elas não são suficientes para comunicar todas as intenções de manobra.

Para isso, o RIPEAM estabelece sinais sonoros e luminosos específicos.

Esses sinais permitem que uma embarcação informe às demais que pretende alterar seu rumo, guinar, ultrapassar ou advertir sobre uma situação de risco.

Nesta seção, estudaremos:

- Definições de apitos e sinais sonoros.
- Equipamentos sonoros obrigatórios.
- Sinais de manobra e advertência.
- Sinais luminosos equivalentes.
- Situações de dúvida e perigo de abalroamento.

## 3.14.1 — Definições de sinais sonoros (Regra 32)

Antes de estudar os sinais, é necessário compreender três definições utilizadas pelo RIPEAM.

**Apito curto:** sinal sonoro com duração aproximada de um segundo.

**Apito prolongado:** sinal sonoro com duração de quatro a seis segundos.

**Apito:** qualquer dispositivo capaz de produzir os sinais sonoros prescritos pelo regulamento.

<box border radius="lg" padding={3} gap={3}>
  **Duração dos sinais**
  <box gap={1}>
    <row align="center" justify="between">
      **Apito curto**
      <title size="xl" tabularNums>1 s</title>
    </row>
    <box background="surface-tertiary" radius="full" height="12px" width="18%"/>
    <caption>Um segundo aproximadamente</caption>
  </box>
  <divider color="subtle"/>
  <box gap={1}>
    <row align="center" justify="between">
      **Apito prolongado**
      <title size="xl" tabularNums>4–6 s</title>
    </row>
    <box background="surface-tertiary" radius="full" height="12px" width="100%"/>
    <caption>Quatro a seis segundos</caption>
  </box>
</box>

Essas durações são importantes para interpretar corretamente os sinais de manobra.

## 3.14.2 — Equipamentos para sinais sonoros (Regra 33)

A Regra 33 estabelece os equipamentos sonoros que as embarcações devem possuir, considerando seu comprimento.

### Embarcações com 12 metros ou mais

Devem possuir:

- Um apito.
- Um sino.

### Embarcações com 100 metros ou mais

Além do apito e do sino, devem possuir um gongo, cujo tom e som não possam ser confundidos com os do sino.

O sino e o gongo podem ser substituídos por outros equipamentos que tenham características sonoras equivalentes, desde que os sinais exigidos possam ser produzidos manualmente.

<AsyncImage query="ship maritime signal horn fog horn brass ship bell gong nautical equipment" aspectRatio="16:9" width="100%"/>

### Embarcações com menos de 12 metros

Não são obrigadas a possuir os equipamentos sonoros especificados para embarcações maiores.

Entretanto, devem possuir algum meio capaz de produzir um sinal sonoro eficaz.

<box border radius="lg" padding={3} gap={2}>
  **Resumo da Regra 33**
  | Comprimento | Equipamento |
  |---|---|
  | Menos de 12 m | Meio sonoro eficaz |
  | 12 m a menos de 100 m | Apito e sino |
  | 100 m ou mais | Apito, sino e gongo |
</box>

## 3.14.3 — Sinais de manobra e advertência (Regra 34)

A Regra 34 estabelece os sinais sonoros que uma embarcação de propulsão mecânica deve utilizar quando estiver à vista de outra embarcação.

Os sinais indicam as intenções de manobra.

### Sinais básicos

| Sinal | Significado |
|---|---|
| 1 apito curto | Estou alterando meu rumo para boreste |
| 2 apitos curtos | Estou alterando meu rumo para bombordo |
| 3 apitos curtos | Estou dando máquinas a ré |

<box border radius="lg" padding={3} gap={3}>
  **Memorização dos sinais de manobra**
  <box gap={1}>
    <row align="center" gap={2}>
      <badge color="success">1 curto</badge>
      **Boreste**
    </row>
    <row align="center" gap={1}>
      {#each [1] as n}<box background="#168b58" radius="sm" width="42px" height="10px"/>{/each}
    </row>
  </box>
  <divider color="subtle"/>
  <box gap={1}>
    <row align="center" gap={2}>
      <badge color="info">2 curtos</badge>
      **Bombordo**
    </row>
    <row gap={1}>
      <box background="#168b58" radius="sm" width="42px" height="10px"/>
      <box background="#168b58" radius="sm" width="42px" height="10px"/>
    </row>
  </box>
  <divider color="subtle"/>
  <box gap={1}>
    <row align="center" gap={2}>
      <badge color="warning">3 curtos</badge>
      **Máquinas a ré**
    </row>
    <row gap={1}>
      {#each [1,2,3] as n}<box background="#168b58" radius="sm" width="42px" height="10px"/>{/each}
    </row>
  </box>
</box>

### O que significa cada sinal?

**Um apito curto — Boreste**

A embarcação está indicando que pretende alterar seu rumo para boreste, ou seja, para o lado direito de quem olha para a proa.

**Dois apitos curtos — Bombordo**

A embarcação está indicando que pretende alterar seu rumo para bombordo, ou seja, para o lado esquerdo de quem olha para a proa.

**Três apitos curtos — Máquinas a ré**

A embarcação está indicando que está operando suas máquinas em marcha a ré.

Importante: o sinal de três apitos curtos indica a operação de máquinas a ré, não necessariamente que a embarcação esteja efetivamente se deslocando para trás. A inércia e as condições de propulsão podem fazer com que continue avançando por algum tempo.

<AsyncImage query="ship bridge navigation helm wheel port starboard maneuver maritime vessel" aspectRatio="16:9" width="100%"/>

## 3.14.4 — Sinais de ultrapassagem em canais estreitos (Regra 34(c))

A Regra 34 também estabelece sinais sonoros específicos para ultrapassagens em canais estreitos, conforme a Regra 9.

A embarcação que pretende ultrapassar deve indicar sua intenção por meio dos seguintes sinais:

| Sinal | Intenção |
|---|---|
| 2 prolongados + 1 curto | Pretendo ultrapassar pelo seu boreste |
| 2 prolongados + 2 curtos | Pretendo ultrapassar pelo seu bombordo |

A embarcação que será ultrapassada, se concordar com a manobra, deverá emitir:

**Prolongado + curto + prolongado + curto.**

<box border radius="lg" padding={3} gap={2}>
  **Sequência de sinais de ultrapassagem**
  <box gap={1}>
    **Ultrapassagem por boreste**
    <row gap={1}>
      <box background="#64748b" radius="sm" flex="1" height="12px"/>
      <box background="#64748b" radius="sm" flex="1" height="12px"/>
      <box background="#168b58" radius="sm" flex="0.5" height="12px"/>
    </row>
    <caption>Prolongado — prolongado — curto</caption>
  </box>
  <divider color="subtle"/>
  <box gap={1}>
    **Ultrapassagem por bombordo**
    <row gap={1}>
      <box background="#64748b" radius="sm" flex="1" height="12px"/>
      <box background="#64748b" radius="sm" flex="1" height="12px"/>
      <box background="#168b58" radius="sm" flex="0.5" height="12px"/>
      <box background="#168b58" radius="sm" flex="0.5" height="12px"/>
    </row>
    <caption>Prolongado — prolongado — curto — curto</caption>
  </box>
</box>

A concordância da embarcação que será ultrapassada não elimina a obrigação de ambas as embarcações realizarem a manobra com segurança.

Se houver dúvida quanto à intenção ou à segurança da ultrapassagem, devem ser utilizados os sinais de advertência previstos no regulamento.

## 3.14.5 — Sinais de advertência e dúvida (Regra 34(d))

Nem sempre uma embarcação consegue interpretar com segurança a intenção de outra. Pode haver dúvida sobre uma manobra, aproximação perigosa ou risco de abalroamento.

Nessas situações, a Regra 34(d) estabelece um sinal de advertência:

<box border radius="lg" padding={3} gap={2}>
  <badge color="danger">Sinal de advertência</badge>
  <title size="2xl" color="danger">5 ou mais apitos curtos e rápidos</title>
  **Significado:** estou em dúvida quanto às suas intenções ou não compreendo sua manobra; há risco de perigo.
  <row gap={1}>
    {#each [1,2,3,4,5] as n}
      <box background="#d94343" height="12px" radius="sm" flex="1"/>
    {/each}
  </row>
  <caption>Sequência ilustrativa de cinco apitos curtos. O sinal pode conter mais de cinco.</caption>
</box>

Esse sinal deve ser emitido quando uma embarcação não compreende as intenções ou ações da outra, ou quando tem dúvida sobre se a outra está tomando as medidas suficientes para evitar um abalroamento.

O sinal também pode ser complementado por pelo menos cinco lampejos curtos e rápidos de luz.

**Atenção:** não confunda o sinal de advertência com os sinais de manobra:

- 1 curto: alteração de rumo para boreste.
- 2 curtos: alteração de rumo para bombordo.
- 3 curtos: máquinas a ré.
- 5 ou mais curtos e rápidos: dúvida ou advertência.

## 3.14.6 — Sinais em curvas ou áreas de navegação obstruída (Regra 34(e))

Em canais, rios e outras áreas de navegação, podem existir curvas ou obstáculos que impeçam uma embarcação de enxergar o tráfego que se aproxima do outro lado.

Para alertar sobre sua presença, uma embarcação que se aproxima de uma curva ou de uma área onde outra embarcação possa estar encoberta por um obstáculo deve emitir:

<box border radius="lg" padding={3} gap={2}>
  <title size="2xl">1 apito prolongado</title>
  **Significado:** estou me aproximando de uma curva ou de uma área de navegação obstruída.
</box>

A embarcação que estiver do outro lado da curva ou atrás do obstáculo e ouvir o sinal deve responder também com um apito prolongado.

<AsyncImage query="river navigation narrow bend cargo ship approaching blind bend maritime channel" aspectRatio="16:9" width="100%"/>

Essa comunicação permite que as embarcações percebam a presença umas das outras antes de estabelecerem contato visual.

## 3.14.7 — Sinais luminosos equivalentes (Regra 34(b) e (d))

Os sinais sonoros de manobra podem ser complementados por sinais luminosos.

Para isso, a embarcação utiliza uma luz branca visível em todo o horizonte, que pode ser uma luz de lampejo, respeitando as características previstas no RIPEAM.

A luz deve emitir lampejos com duração aproximada de um segundo, em intervalos de aproximadamente um segundo entre eles.

| Sinal sonoro | Sinal luminoso correspondente |
|---|---|
| 1 apito curto | 1 lampejo |
| 2 apitos curtos | 2 lampejos |
| 3 apitos curtos | 3 lampejos |
| 5 ou mais curtos e rápidos | 5 ou mais lampejos curtos e rápidos |

Os lampejos devem ser separados por um intervalo de aproximadamente dez segundos entre cada sequência, e a luz deve ter alcance visível de pelo menos cinco milhas náuticas.

<AsyncImage query="ship bridge white maneuvering signal light all round maritime navigation lamp" aspectRatio="16:9" width="100%"/>

**Importante:** os sinais luminosos complementam os sinais sonoros. Não devem ser confundidos com as luzes de navegação ou com os sinais de perigo previstos em outras regras.

## 3.14.8 — Resumo dos sinais da Regra 34

| Sinal | Significado |
|---|---|
| 1 curto | Alterando rumo para boreste |
| 2 curtos | Alterando rumo para bombordo |
| 3 curtos | Operando máquinas a ré |
| 2 prolongados + 1 curto | Intenção de ultrapassar por boreste |
| 2 prolongados + 2 curtos | Intenção de ultrapassar por bombordo |
| Prolongado + curto + prolongado + curto | Concordância com a ultrapassagem |
| 5 ou mais curtos e rápidos | Dúvida ou advertência |
| 1 prolongado | Aproximação de curva ou área obstruída |

**Regra prática:** os apitos curtos comunicam manobras ou advertências; os prolongados são utilizados em situações específicas, como a comunicação de ultrapassagem em canal estreito e a aproximação de curvas.

## 3.14.9 — Embarcações com mais de um apito (Regra 34(f))

Algumas embarcações de grande porte podem possuir apitos instalados em pontos diferentes da estrutura.

A Regra 34(f) estabelece que, quando os apitos estiverem separados por uma distância superior a 100 metros, somente um deles deverá ser utilizado para emitir sinais de manobra e advertência.

A finalidade é evitar que a mesma embarcação produza sinais sonoros simultâneos ou confusos a partir de diferentes posições.

## 3.14.10 — Correção importante sobre os equipamentos sonoros (Regra 33)

Há um detalhe normativo que precisa ser corrigido no quadro apresentado anteriormente nesta seção.

A exigência correta da Regra 33 é:

| Comprimento da embarcação | Equipamentos exigidos |
|---|---|
| Menos de 12 m | Não é obrigada a possuir apito e sino previstos na regra, mas deve ter outro meio eficaz de produzir sinal sonoro |
| 12 m a menos de 20 m | Apito |
| 20 m a menos de 100 m | Apito e sino |
| 100 m ou mais | Apito, sino e gongo |

Portanto, **o sino passa a ser obrigatório a partir de 20 metros**, e não de 12 metros. A tabela anterior simplificou incorretamente esse limite e deve ser substituída por esta versão na edição do e-book. <Cite refs={["turn448262search14","turn448262search2"]}/>

## 3.14.11 — Teste de conhecimento

{@body const questions = [
{q:"Qual é a duração aproximada de um apito curto?",o:["Menos de meio segundo.","Um segundo.","Dois segundos.","Quatro a seis segundos."],a:1,e:"Pela Regra 32, um apito curto tem duração aproximada de um segundo."},
{q:"Qual é a duração de um apito prolongado?",o:["Um segundo.","Dois a três segundos.","Quatro a seis segundos.","Dez segundos."],a:2,e:"O apito prolongado tem duração de quatro a seis segundos."},
{q:"Quantos apitos curtos indicam alteração de rumo para boreste?",o:["Um.","Dois.","Três.","Cinco."],a:0,e:"Um apito curto indica que a embarcação está alterando seu rumo para boreste."},
{q:"O que indicam três apitos curtos?",o:["Alteração de rumo para bombordo.","Alteração de rumo para boreste.","Operação de máquinas a ré.","Intenção de ultrapassar."],a:2,e:"Três apitos curtos indicam que a embarcação está operando suas máquinas a ré. Isso não significa necessariamente que já esteja se deslocando para trás."},
{q:"Qual sinal indica dúvida ou advertência sobre as intenções de outra embarcação?",o:["Dois prolongados.","Um curto e um prolongado.","Pelo menos cinco curtos e rápidos.","Três prolongados."],a:2,e:"A Regra 34(d) determina pelo menos cinco apitos curtos e rápidos quando há dúvida sobre as intenções ou ações da outra embarcação."},
{q:"Qual sinal indica intenção de ultrapassar pelo boreste da embarcação alcançada em canal estreito?",o:["Dois prolongados e um curto.","Dois prolongados e dois curtos.","Um prolongado e dois curtos.","Três curtos."],a:0,e:"Dois prolongados seguidos de um curto indicam intenção de ultrapassar pelo boreste da embarcação alcançada."},
{q:"Qual sinal a embarcação alcançada utiliza para concordar com a ultrapassagem em canal estreito?",o:["Três curtos.","Um prolongado, um curto, um prolongado e um curto.","Cinco curtos rápidos.","Dois prolongados."],a:1,e:"A concordância é indicada por um prolongado, um curto, um prolongado e um curto, nessa ordem."},
{q:"A partir de qual comprimento o sino é obrigatório segundo a Regra 33?",o:["12 metros.","15 metros.","20 metros.","100 metros."],a:2,e:"A Regra 33 exige apito e sino a partir de 20 metros. A partir de 100 metros, exige também o gongo."}
]}
{@body const [answers,setAnswers] = DIL.useState({})}
{@body const [graded,setGraded] = DIL.useState(false)}
{@body const score = questions.reduce((n,q,i)=>n+(answers[i]===String(q.a)?1:0),0)}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Questionário — 8 questões**
    <badge color="info">{Object.keys(answers).length}/8 respondidas</badge>
  </row>
  {#each questions as q,i}
    <box key={i} gap={2}>
      **{i+1}. {q.q}**
      <radio-group direction="col" value={answers[i]??""} disabled={graded} onChange={v=>setAnswers(old=>({...old,[i]:v}))}>
        {#each q.o as option,j}
          <radio value={String(j)}>{String.fromCharCode(65+j)}) {option}</radio>
        {/each}
      </radio-group>
      {#if graded}
        <box background="surface" radius="md" padding={2} gap={1}>
          <row align="center" gap={2}>
            {#if answers[i]===String(q.a)}
              <icon name="check-circle-filled" color="success"/>
              <text color="success" weight="semibold" size="sm">Resposta correta</text>
            {:else}
              <icon name="x-circle" color="danger"/>
              <text color="danger" weight="semibold" size="sm">Resposta incorreta</text>
            {/if}
          </row>
          <text size="sm">**Resposta: {String.fromCharCode(65+q.a)}.** {q.e}</text>
        </box>
      {/if}
    </box>
    {#if i!==questions.length-1}
      <divider color="subtle"/>
    {/if}
  {/each}
  {#if graded}
    <box background="surface" radius="lg" padding={3} gap={1}>
      <title size="2xl" color={score>=7?"success":"default"} tabularNums>{score}/8</title>
      **{score>=7?"Bom domínio dos sinais de manobra.":score>=5?"Revise os sinais de ultrapassagem e advertência.":"Releia a seção e refaça o questionário."}**
    </box>
    <button block color="secondary" variant="outline" onClick={()=>{setAnswers({});setGraded(false)}}>Refazer questionário</button>
  {:else}
    <button block disabled={Object.keys(answers).length!==questions.length} onClick={()=>setGraded(true)}>Corrigir respostas</button>
  {/if}
</box>

## 3.14.12 — Encerramento da seção

Os sinais sonoros e luminosos da Regra 34 permitem comunicar intenções de manobra e advertir sobre situações potencialmente perigosas.

Para a revisão, memorize:

| Sinal | Interpretação |
|---|---|
| 1 curto | Boreste |
| 2 curtos | Bombordo |
| 3 curtos | Máquinas a ré |
| 2 prolongados + 1 curto | Ultrapassagem por boreste |
| 2 prolongados + 2 curtos | Ultrapassagem por bombordo |
| 1 prolongado + 1 curto + 1 prolongado + 1 curto | Concordância com ultrapassagem |
| 5 ou mais curtos rápidos | Dúvida ou advertência |
| 1 prolongado | Aproximação de curva ou área obstruída |

Também é importante guardar os limites dos equipamentos sonoros:

- 12 metros: apito.
- 20 metros: sino, além do apito.
- 100 metros: gongo, além dos demais equipamentos.

---

**Próxima seção: 3.15 — Sinais sonoros em condições de visibilidade restrita (Regra 35).**

Vamos estudar os sinais utilizados em nevoeiro, chuva intensa e outras condições de visibilidade restrita, diferenciando embarcações com seguimento, sem seguimento, fundeadas, encalhadas, em operação de pesca e com capacidade de manobra restrita.

**Referências normativas:** RIPEAM-72, Regras 32, 33 e 34; Anexo III. <Cite refs={["turn448262search14","turn448262search3","turn448262search2"]}/>

*Nota editorial: a correção do limite do sino na Regra 33 deve ser incorporada também ao quadro-resumo e a qualquer outro trecho do e-book que tenha reproduzido o limite de 12 metros.*
