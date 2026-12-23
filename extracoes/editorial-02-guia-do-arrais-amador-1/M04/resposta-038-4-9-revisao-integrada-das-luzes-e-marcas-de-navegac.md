# 4.9 — Revisão integrada das luzes e marcas de navegação

<text color="secondary" size="sm">RIPEAM-72 — Regras 20 a 31</text>

Nesta seção, vamos reunir os principais padrões de luzes e marcas estudados nas seções anteriores. O objetivo é desenvolver a capacidade de identificar uma embarcação pela sinalização que apresenta, compreender sua condição de navegação e reconhecer situações que exigem atenção.

Na prática, não basta memorizar que determinada luz é vermelha, verde ou branca. É necessário observar:

1. A quantidade de luzes.
2. As cores apresentadas.
3. A posição vertical e horizontal das luzes.
4. A presença de marcas durante o dia.
5. Se a embarcação está navegando, fundeada ou encalhada.
6. Se existe alguma atividade especial que restringe sua capacidade de manobra.

## 4.9.1 — Reconhecimento das luzes básicas

As luzes de navegação permitem identificar a direção e a condição de uma embarcação durante a noite ou em períodos de visibilidade restrita.

<AsyncImage query="COLREG navigation lights sectors red green white masthead stern light top view labeled nautical diagram" aspectRatio="16:9" width="100%" fit="contain"/>

| Luz | Cor | Setor de visibilidade | Identificação |
|---|---|---:|---|
| Mastro | Branca | 225° | Embarcação de propulsão mecânica |
| Boreste | Verde | 112,5° | Lado direito da embarcação |
| Bombordo | Vermelha | 112,5° | Lado esquerdo da embarcação |
| Alcançado | Branca | 135° | Parte de ré |
| Reboque | Amarela | 135° | Embarcação rebocadora |
| Circular | Variável | 360° | Visível em todo o horizonte |

**Regra prática:** as luzes de bordo ajudam a identificar de qual lado a embarcação está sendo observada; as luzes de mastro e de alcançado ajudam a reconhecer sua orientação e configuração.

## 4.9.2 — Identificação por tipo de embarcação

A tabela reúne as principais configurações estudadas no módulo.

| Tipo ou condição | Luzes características | Marca diurna |
|---|---|---|
| Propulsão mecânica | Mastro branca, bordos e alcançado | Nenhuma específica |
| Veleiro | Bordos e alcançado | Nenhuma específica |
| Veleiro com motor em uso | Configuração de propulsão mecânica | Cone preto, vértice para baixo |
| Pesca de arrasto | Verde sobre branco | Dois cones unidos pelos vértices |
| Outra atividade de pesca | Vermelha sobre branca | Dois cones unidos pelos vértices |
| Sem governo (NUC) | Duas vermelhas circulares | Duas esferas pretas |
| Capacidade de manobra restrita (RAM) | Vermelha, branca e vermelha | Esfera, losango e esfera |
| Restrita pelo calado | Três vermelhas circulares | Cilindro preto |
| Praticagem em serviço | Branca sobre vermelha | Nenhuma específica |
| Fundeada | Luz(es) branca(s) circular(es) | Uma esfera preta |
| Encalhada | Luzes de fundeio e duas vermelhas | Marca de fundeio e três esferas pretas |

<text color="secondary" size="xs">Tabela de identificação resumida. Existem exigências adicionais conforme comprimento, seguimento na água, atividade e configuração da embarcação. Consulte as seções específicas para a configuração completa.</text>

## 4.9.3 — Sequências luminosas que você precisa memorizar

Algumas configurações são especialmente importantes porque permitem reconhecer rapidamente a condição de uma embarcação.

<box border radius="lg" padding={3} gap={3}>
  **Embarcação sem governo — NUC**

  <AsyncImage query="COLREG Rule 27 not under command two red all round lights vertical diagram" aspectRatio="16:9" width="100%" fit="contain"/>
  <title size="xl" color="danger">Vermelha + Vermelha</title>
  Duas luzes circulares vermelhas em linha vertical.
  <divider color="subtle"/>
  **Capacidade de manobra restrita — RAM**

  <AsyncImage query="COLREG restricted ability to manoeuvre red white red all round lights diagram" aspectRatio="16:9" width="100%" fit="contain"/>
  <title size="xl">Vermelha + Branca + Vermelha</title>
  Três luzes circulares em linha vertical.
  <divider color="subtle"/>
  **Restrita pelo calado**

  <AsyncImage query="COLREG vessel constrained by draught three red all round lights vertical diagram" aspectRatio="16:9" width="100%" fit="contain"/>
  <title size="xl" color="danger">Vermelha + Vermelha + Vermelha</title>
  Três luzes circulares vermelhas em linha vertical.
  <divider color="subtle"/>
  **Embarcação de praticagem**

  <AsyncImage query="COLREG pilot vessel white over red all round lights diagram" aspectRatio="16:9" width="100%" fit="contain"/>
  <title size="xl">Branca + Vermelha</title>
  Duas luzes circulares em linha vertical.
</box>

**Atenção à interpretação:** essas sequências não significam que todas as embarcações com essas luzes estejam necessariamente paradas. A condição de seguimento na água e as luzes adicionais aplicáveis precisam ser consideradas.

## 4.9.4 — Marcas diurnas: identificação visual

Durante o dia, as marcas exibidas pelas embarcações complementam a sinalização luminosa.

<grid columns={2} gap={3}>
  <grid-item>
    <AsyncImage query="COLREG black ball day shape nautical navigation symbol" aspectRatio="5:4" width="100%" fit="contain"/>
    **Esfera preta**

    Embarcação fundeada; também integra a marca de encalhe.
  </grid-item>
  <grid-item>
    <AsyncImage query="COLREG two black balls vertical not under command day shape" aspectRatio="5:4" width="100%" fit="contain"/>
    **Duas esferas pretas**

    Embarcação sem governo.
  </grid-item>
  <grid-item>
    <AsyncImage query="COLREG sphere diamond sphere day shape restricted ability manoeuvre" aspectRatio="5:4" width="100%" fit="contain"/>
    **Esfera–losango–esfera**

    Embarcação com capacidade de manobra restrita.
  </grid-item>
  <grid-item>
    <AsyncImage query="COLREG black cylinder vessel constrained by draught day shape" aspectRatio="5:4" width="100%" fit="contain"/>
    **Cilindro preto**

    Embarcação restrita pelo calado.
  </grid-item>
  <grid-item>
    <AsyncImage query="COLREG fishing vessel two black cones apexes together day shape" aspectRatio="5:4" width="100%" fit="contain"/>
    **Dois cones unidos pelos vértices**

    Embarcação engajada na pesca.
  </grid-item>
  <grid-item>
    <AsyncImage query="COLREG three black balls vertical vessel aground day shape" aspectRatio="5:4" width="100%" fit="contain"/>
    **Três esferas pretas**

    Embarcação encalhada.
  </grid-item>
</grid>

## 4.9.5 — Situações práticas de identificação

A seguir, alguns cenários para aplicar o conhecimento das regras.

**Situação 1 — Duas luzes vermelhas na vertical**

Você observa uma embarcação apresentando duas luzes circulares vermelhas em linha vertical.

A identificação inicial é de uma embarcação sem governo (NUC).

Não conclua automaticamente que ela está parada: observe se apresenta seguimento na água e se exibe as luzes adicionais correspondentes.

**Situação 2 — Vermelha, branca e vermelha**

Uma embarcação apresenta três luzes circulares nessa sequência vertical.

A configuração identifica uma embarcação com capacidade de manobra restrita (RAM). Ela pode estar realizando operações como dragagem, trabalhos subaquáticos ou outras atividades que limitam sua capacidade de manobra.

**Situação 3 — Verde sobre branca**

Uma embarcação apresenta uma luz circular verde sobre uma luz circular branca.

Essa é a configuração característica de uma embarcação engajada na pesca de arrasto.

**Situação 4 — Branca sobre vermelha**

Duas luzes circulares, branca sobre vermelha, indicam embarcação de praticagem em serviço.

**Situação 5 — Duas vermelhas e três esferas**

Uma embarcação apresenta duas luzes vermelhas na vertical durante a noite ou três esferas pretas durante o dia, além dos sinais de fundeio aplicáveis.

Essa combinação indica uma embarcação encalhada.

## 4.9.6 — Erros comuns na identificação

| Confusão | Identificação correta |
|---|---|
| Duas vermelhas × três vermelhas | Duas vermelhas: NUC. Três vermelhas: restrita pelo calado. |
| Vermelha-branca-vermelha × branca-vermelha | RAM × praticagem em serviço. |
| Verde sobre branca × branca sobre vermelha | Pesca de arrasto × praticagem. |
| Fundeada × encalhada | Encalhada apresenta sinais adicionais de encalhe. |
| Veleiro × veleiro com motor em uso | Com motor em uso, aplica-se a configuração de embarcação de propulsão mecânica e o cone diurno correspondente. |

A identificação visual é apenas o primeiro passo. Depois de reconhecer a embarcação, é necessário aplicar as regras de governo e navegação do RIPEAM para determinar as responsabilidades de cada embarcação.

## 4.9.7 — Teste de revisão do módulo

{@body const questions = [{q:"Você avista duas luzes circulares vermelhas em linha vertical. Qual é a identificação?",opts:["Embarcação restrita pelo calado","Embarcação sem governo","Embarcação de praticagem"],correct:1,why:"Duas vermelhas verticais identificam embarcação sem governo (NUC)."},{"q":"Qual sequência identifica uma embarcação com capacidade de manobra restrita?",opts:["Vermelha, branca e vermelha","Branca e vermelha","Três vermelhas"],correct:0,why:"A configuração RAM é vermelho-branco-vermelho, em luzes circulares verticais."},{"q":"Uma embarcação apresenta luz verde sobre branca. Qual atividade está associada a essa configuração?",opts:["Praticagem","Pesca de arrasto","Fundeio"],correct:1,why:"Verde sobre branca identifica embarcação engajada na pesca de arrasto."},{"q":"Qual configuração luminosa identifica uma embarcação de praticagem em serviço?",opts:["Branca sobre vermelha","Vermelha sobre branca","Branca sobre verde"],correct:0,why:"A embarcação de praticagem em serviço apresenta luz circular branca sobre luz circular vermelha."},{"q":"Uma embarcação fundeada com 60 metros deve apresentar:",opts:["Uma luz branca circular","Duas luzes brancas circulares, a de popa mais baixa","Duas luzes vermelhas"],correct:1,why:"Com 50 metros ou mais, são exigidas duas luzes brancas circulares, uma na parte de vante e outra na popa, em nível inferior."},{"q":"Qual marca diurna identifica uma embarcação restrita pelo calado?",opts:["Cilindro preto","Losango preto","Três esferas pretas"],correct:0,why:"O cilindro preto é a marca diurna da embarcação restrita pelo calado."},{"q":"Um veleiro está navegando com seu motor em uso. Qual regra de luzes deve aplicar?",opts:["Somente as luzes de veleiro","As luzes de embarcação de propulsão mecânica e o cone preto com vértice para baixo durante o dia","As luzes de embarcação sem governo"],correct:1,why:"Com motor em uso, a embarcação é considerada de propulsão mecânica para efeitos do RIPEAM e deve exibir o cone preto diurno."},{"q":"Uma embarcação encalhada deve apresentar, durante a noite:",opts:["Somente duas luzes vermelhas","As luzes de fundeio aplicáveis e duas luzes circulares vermelhas adicionais","Uma luz branca e uma verde"],correct:1,why:"As duas luzes vermelhas são adicionais às luzes de fundeio previstas na Regra 30."},{q:"Qual é o setor de visibilidade de uma luz de alcançado?",opts:["112,5°","135°","225°"],correct:1,why:"A luz de alcançado é branca e cobre um setor de 135°."},{"q":"Uma embarcação apresenta uma luz branca sobre uma vermelha. Qual conclusão é correta?",opts:["Está sem governo","Está em serviço de praticagem","Está fundeada"],correct:1,why:"Branca sobre vermelha identifica uma embarcação de praticagem em serviço."}]}
{@body const [answers,setAnswers] = DIL.useState({})}
{@body const [graded,setGraded] = DIL.useState(false)}
{@body const score = questions.reduce((n,q,i)=>n+(answers[i]===String(q.correct)?1:0),0)}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Quiz — Revisão integrada**
    <badge color="info">{Object.keys(answers).length}/10 respondidas</badge>
  </row>
  {#each questions as q,i}
    <box key={i} gap={2}>
      **{i+1}. {q.q}**
      <radio-group direction="col" value={answers[i]??""} disabled={graded} onChange={v=>setAnswers(a=>({...a,[i]:v}))}>
        {#each q.opts as opt,j}
          <radio value={String(j)}>{String.fromCharCode(65+j)}) {opt}</radio>
        {/each}
      </radio-group>
      {#if graded}
        <box background="surface-secondary" radius="md" padding={2} gap={1}>
          <row align="center" gap={2}>
            {#if answers[i]===String(q.correct)}
              <icon name="check-circle-filled" color="success"/>
              **Correto**
            {:else}
              <icon name="x-circle" color="danger"/>
              **Incorreto — resposta: {String.fromCharCode(65+q.correct)}**
            {/if}
          </row>
          <text size="sm">{q.why}</text>
        </box>
      {/if}
    </box>
    {#if i!==questions.length-1}
      <divider color="subtle"/>
    {/if}
  {/each}
  {#if graded}
    <title size="xl" color={score>=8?"success":"default"} tabularNums>{score}/10 acertos</title>
    <text color="secondary" size="sm">{score===10?"Revisão concluída sem erros.":score>=8?"Bom resultado. Revise os pontos em que houve erro.":"É necessário retomar as configurações luminosas e as marcas diurnas antes de avançar."}</text>
    <button block variant="outline" onClick={()=>{setAnswers({});setGraded(false)}}>Refazer teste</button>
  {:else}
    <button block disabled={Object.keys(answers).length!==10} onClick={()=>setGraded(true)}>Corrigir respostas</button>
    <text color="secondary" size="xs">Todas as dez questões devem ser respondidas para liberar a correção.</text>
  {/if}
</box>

## Encerramento do Módulo 04

Ao concluir este módulo, o candidato deve ser capaz de:

- Reconhecer as luzes básicas de navegação e seus setores de visibilidade.
- Identificar embarcações de propulsão mecânica, vela, pesca, reboque e praticagem.
- Diferenciar embarcações sem governo, com capacidade de manobra restrita e restritas pelo calado.
- Reconhecer luzes e marcas de embarcações fundeadas e encalhadas.
- Interpretar as principais marcas diurnas previstas no RIPEAM.
- Relacionar a configuração luminosa com a condição operacional da embarcação.

**Nota editorial:** os diagramas deste módulo devem ser conferidos com as figuras e os textos oficiais do RIPEAM antes da publicação. As imagens ilustrativas geradas por busca visual não devem ser tratadas como representação normativa definitiva.

---

**Próximo módulo: 05 — Balizamento Marítimo Brasileiro.**

O próximo módulo abordará o sistema de sinalização náutica utilizado no Brasil, incluindo as regiões de balizamento, cores, formatos, sinais laterais, cardinais, perigo isolado, águas seguras e sinais especiais.
