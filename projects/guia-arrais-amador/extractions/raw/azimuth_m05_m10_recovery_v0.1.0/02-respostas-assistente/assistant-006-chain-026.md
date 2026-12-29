<!-- message_id: d113403f-639c-4d85-a0de-595ea2a071b2 | node_id: d113403f-639c-4d85-a0de-595ea2a071b2 | chain_index: 26 -->

# 5.6 Sinais de Águas Seguras

<text color="secondary" size="xs" weight="medium">MÓDULO 05 · BALIZAMENTO MARÍTIMO BRASILEIRO</text>

Os **sinais de águas seguras** indicam que há águas navegáveis em toda a sua volta. Diferentemente dos sinais laterais, cardinais e de perigo isolado, eles não identificam um bordo específico de canal nem um quadrante de passagem em relação a um perigo.

São utilizados, por exemplo, para marcar o eixo de um canal, a entrada de um porto ou um ponto de aterragem — sempre conforme a indicação da carta náutica e das publicações oficiais.

A identificação visual é direta: **faixas verticais encarnadas e brancas**, marca de tope esférica encarnada quando existente e luz branca com características próprias.

## 5.6.1 Conceito e finalidade

De acordo com o artigo 3.12 da NORMAM-601/DHN, o sinal de águas seguras pode ser empregado para indicar:

- A existência de águas navegáveis em todo o seu entorno.
- O meio de um canal.
- Um ponto de aterragem (*landfall*), isto é, uma referência de aproximação à costa após uma navegação em mar aberto.
- Um ponto de espera.

A expressão **águas seguras** deve ser entendida no contexto do balizamento: o sinal indica águas navegáveis ao seu redor. Isso não significa que toda a região seja livre de riscos, que qualquer calado seja permitido ou que não existam restrições de navegação.

A carta náutica continua sendo indispensável para conhecer profundidades, perigos, limites do canal e demais condições locais. <Cite refs={["turn415529search0","turn415529search12"]}/>

## 5.6.2 Identificação visual

O sinal de águas seguras tem uma combinação visual própria, diferente das demais categorias de sinais do sistema IALA.

<AsyncImageGroup query={["IALA safe water mark red white vertical stripes spherical buoy red sphere topmark","IALA safe water mark red white vertical stripes pillar buoy","IALA safe water mark red white vertical stripes spar buoy"]} aspectRatio="5:4" layout="carousel"/>

| Elemento | Característica |
|---|---|
| Cores | Faixas verticais encarnadas e brancas |
| Marca de tope | Uma esfera encarnada, quando existente |
| Formatos | Cilíndrico, esférico, pilar ou charuto |
| Luz, quando houver | Branca |
| Ritmos luminosos permitidos | Isofásico, ocultação, lampejo longo de 10 segundos ou Morse A |

A marca de tope esférica encarnada é opcional. Portanto, sua ausência não descaracteriza necessariamente um sinal de águas seguras. A combinação de faixas verticais encarnadas e brancas é o principal elemento visual para seu reconhecimento. <Cite refs={["turn415529search0","turn415529search12"]}/>

**Atenção:** não confunda faixas verticais com faixas horizontais. A orientação das faixas é parte essencial da identificação.

## 5.6.3 Formatos e apresentação do sinal

Os sinais de águas seguras podem apresentar diferentes formatos de estrutura flutuante:

- **Cilíndrico:** corpo com formato aproximadamente circular e paredes laterais retas.
- **Esférico:** corpo arredondado.
- **Pilar:** estrutura vertical, relativamente estreita.
- **Charuto:** estrutura alongada e estreita, com formato semelhante a um fuso.

<AsyncImage query="IALA safe water marks different buoy shapes spherical pillar spar cylindrical comparison" aspectRatio="16:9" width="100%" fit="contain"/>

O formato não deve ser utilizado isoladamente para classificar o sinal. A identificação deve considerar principalmente as cores, a marca de tope quando existente e a característica luminosa.

## 5.6.4 Características luminosas

Quando luminoso, o sinal de águas seguras exibe luz branca. A NORMAM-601/DHN admite quatro características:

1. Luz isofásica.
2. Luz de ocultação.
3. Luz de lampejo longo com período de 10 segundos.
4. Luz em código Morse representando a letra A.

Essas características permitem identificar o sinal durante a noite, quando a pintura e o formato da estrutura podem não ser facilmente reconhecidos. <Cite refs={["turn415529search0","turn415529search1"]}/>

### A) Luz isofásica — Iso

É a luz em que a duração da emissão luminosa é igual à duração da obscuridade.

<box border radius="lg" padding={3} gap={2}>
  **Representação simplificada**
  <row gap={1} align="center">
    <box background="#F5D66B" radius="sm" height="24px" flex="1"/>
    <box background="surface-tertiary" radius="sm" height="24px" flex="1"/>
    <box background="#F5D66B" radius="sm" height="24px" flex="1"/>
    <box background="surface-tertiary" radius="sm" height="24px" flex="1"/>
  </row>
  <row justify="between">
    <text color="secondary" size="xs">Luz</text>
    <text color="secondary" size="xs">Escuridão</text>
    <text color="secondary" size="xs">Luz</text>
    <text color="secondary" size="xs">Escuridão</text>
  </row>
  <text size="sm">As fases de luz e escuridão possuem a mesma duração.</text>
</box>

A NORMAM-601 estabelece que o período da luz isofásica não deve ser inferior a 2 segundos nem superior a 12 segundos, recomendando-se que não ultrapasse 4 segundos.

### B) Luz de ocultação — Oc

Na luz de ocultação, a duração total das fases luminosas em um período é nitidamente maior que a duração total dos eclipses.

<box border radius="lg" padding={3} gap={2}>
  **Representação simplificada**
  <row gap={1} align="center">
    <box background="#F5D66B" radius="sm" height="24px" flex="3"/>
    <box background="surface-tertiary" radius="sm" height="24px" flex="1"/>
    <box background="#F5D66B" radius="sm" height="24px" flex="3"/>
    <box background="surface-tertiary" radius="sm" height="24px" flex="1"/>
  </row>
  <text size="sm">A luz permanece acesa por mais tempo do que permanece apagada.</text>
</box>

É importante não confundir ocultação com isofase:

- Isofásica: luz e escuridão têm durações iguais.
- Ocultação: a duração total da luz é maior que a duração total da escuridão.

### C) Lampejo longo — LpL 10s

O sinal pode apresentar um lampejo longo, repetido a cada 10 segundos.

Um lampejo longo tem duração igual ou superior a 2 segundos. O período de 10 segundos corresponde ao ciclo completo entre o início de um lampejo e o início do seguinte.

<box border radius="lg" padding={3} gap={2}>
  **Representação simplificada**
  <row align="center" gap={2}>
    <box background="#F5D66B" radius="md" padding={2} flex="1" align="center">
      **LUZ**
      <text color="#242424" size="xs">≥ 2 s</text>
    </box>
    <box background="surface-tertiary" radius="md" padding={2} flex="2" align="center">
      **ECLIPSE**
      <text color="secondary" size="xs">Completa o período</text>
    </box>
  </row>
  <text color="secondary" size="xs">O ciclo completo tem período de 10 segundos.</text>
</box>

### D) Código Morse — letra A

O sinal também pode utilizar a letra A em código Morse:

\[
\text{A} = \cdot \; -
\]

Ou seja:

- Um ponto: emissão curta.
- Um traço: emissão longa.

<box border radius="lg" padding={3} gap={2}>
  **Representação da letra A**
  <row align="center" gap={2}>
    <box background="#F5D66B" radius="md" padding={2} flex="1" align="center">
      <title color="#242424" size="2xl">·</title>
      **Ponto**
      <text color="#242424" size="xs">Curto</text>
    </box>
    <box background="#F5D66B" radius="md" padding={2} flex="2" align="center">
      <title color="#242424" size="2xl">—</title>
      **Traço**
      <text color="#242424" size="xs">Longo</text>
    </box>
  </row>
  <text color="secondary" size="xs">A duração do traço é, no mínimo, três vezes a duração do ponto.</text>
</box>

O período da luz em código Morse não deve ultrapassar 30 segundos. <Cite refs={["turn415529search1"]}/>

**Para a prova:** memorize as quatro possibilidades luminosas: Iso, Oc, lampejo longo de 10 segundos e Morse A.

## 5.6.5 Onde os sinais de águas seguras podem ser encontrados

A utilização desses sinais varia conforme a configuração da área e a finalidade do auxílio à navegação.

<AsyncImageGroup query={["safe water buoy red white stripes mid channel maritime navigation","safe water mark landfall buoy offshore nautical","safe water mark harbor entrance red white buoy"]} aspectRatio="5:4" layout="carousel"/>

**Exemplos de utilização:**

| Situação | Função do sinal |
|---|---|
| Meio de um canal | Identificar uma referência central de águas navegáveis |
| Entrada de porto | Assinalar uma referência de aproximação ou aterragem |
| Ponto de aterragem | Indicar uma referência de chegada à costa |
| Ponto de espera | Identificar uma posição de referência para aguardar |

O navegante deve verificar na carta náutica a função atribuída ao sinal naquela localidade. Não se deve presumir que toda boia de águas seguras representa o centro de um canal.

## 5.6.6 Diferença entre águas seguras e perigo isolado

Essas duas categorias merecem atenção especial porque ambas podem apresentar luz branca e ambas se relacionam com águas navegáveis em torno do sinal.

<grid columns={2} gap={3}>
  <grid-item>
    <AsyncImage query="IALA safe water buoy red white vertical stripes red sphere" aspectRatio="5:4" width="100%" fit="contain"/>
    **Águas seguras**
    - Faixas verticais encarnadas e brancas.
    - Uma esfera encarnada, se houver marca de tope.
    - Luz branca em ritmos específicos.
    - Indica águas navegáveis ao redor.
  </grid-item>
  <grid-item>
    <AsyncImage query="IALA isolated danger buoy black red horizontal stripes two black spheres" aspectRatio="5:4" width="100%" fit="contain"/>
    **Perigo isolado**
    - Preto com faixas horizontais encarnadas.
    - Duas esferas pretas obrigatórias.
    - Luz branca com dois lampejos agrupados.
    - Indica um perigo localizado.
  </grid-item>
</grid>

| Elemento | Águas seguras | Perigo isolado |
|---|---|---|
| Cores | Encarnado e branco | Preto e encarnado |
| Faixas | Verticais | Horizontais |
| Marca de tope | Uma esfera encarnada, opcional | Duas esferas pretas, obrigatórias |
| Luz | Iso, Oc, LpL 10s ou Morse A | Grupo de dois lampejos |
| Mensagem | Águas navegáveis em todo o entorno | Perigo localizado com águas navegáveis ao redor |

<Cite refs={["turn415529search0","turn415529search12"]}/>

A distinção visual é decisiva: faixas verticais encarnadas e brancas indicam águas seguras; faixas horizontais pretas e encarnadas identificam perigo isolado.

## 5.6.7 Erros comuns de interpretação

<box border radius="lg" padding={3} gap={2}>
  <row align="center" gap={2}>
    <icon name="alert-triangle" color="danger" size="lg"/>
    **Erros que devem ser evitados**
  </row>
  - Confundir faixas verticais com horizontais.
  - Acreditar que a esfera encarnada é obrigatória em todos os sinais de águas seguras.
  - Confundir luz isofásica com luz de ocultação.
  - Interpretar o período de 10 segundos do lampejo longo como duração da emissão luminosa.
  - Acreditar que o sinal garante profundidade suficiente para qualquer embarcação.
  - Presumir que todo sinal de águas seguras está no centro de um canal.
</box>

## 5.6.8 Quadro-resumo

<box border radius="lg" padding={3} gap={2}>
  <title size="lg">Sinal de Águas Seguras</title>
  <AsyncImage query="IALA safe water mark red white vertical stripes buoy red spherical topmark" aspectRatio="16:9" width="100%" fit="contain"/>
  | Elemento | Identificação |
  |---|---|
  | Finalidade | Indicar águas navegáveis em todo o entorno |
  | Cores | Faixas verticais encarnadas e brancas |
  | Marca de tope | Uma esfera encarnada, opcional |
  | Formatos | Cilíndrico, esférico, pilar ou charuto |
  | Luz | Branca |
  | Ritmos luminosos | Iso, Oc, LpL 10s ou Morse A |
  | Aplicações | Meio de canal, ponto de aterragem ou espera |
  <badge color="success">Ponto-chave para a prova</badge>
  **Faixas verticais encarnadas e brancas = águas seguras. Luz branca com Iso, Oc, lampejo longo de 10 segundos ou Morse A.**
</box>

## 5.6.9 Quiz de fixação

{@body const questions = [{q:"Qual é a combinação de cores característica do sinal de águas seguras?",o:["Preto com faixas horizontais encarnadas.","Faixas verticais encarnadas e brancas.","Amarelo com faixa horizontal preta.","Verde com faixas verticais brancas."],a:1,e:"O sinal de águas seguras apresenta faixas verticais encarnadas e brancas."},{q:"Qual é a marca de tope do sinal de águas seguras, quando existente?",o:["Duas esferas pretas.","Dois cones pretos.","Uma esfera encarnada.","Um cilindro verde."],a:2,e:"A marca de tope é uma esfera encarnada, mas seu uso é opcional."},{q:"Qual das alternativas apresenta somente ritmos luminosos admitidos para o sinal de águas seguras?",o:["Dois lampejos, três lampejos, nove lampejos e luz amarela.","Isofásico, ocultação, lampejo longo de 10 segundos e Morse A.","Luz verde contínua, lampejo simples e Morse B.","Lampejo longo de 5 segundos, Morse S e luz encarnada."],a:1,e:"A NORMAM-601 admite luz branca isofásica, de ocultação, lampejo longo com período de 10 segundos ou Morse A."},{q:"Na luz isofásica, qual é a relação entre luz e escuridão?",o:["A luz dura mais que a escuridão.","A escuridão dura mais que a luz.","As durações são iguais.","A luz é contínua, sem eclipses."],a:2,e:"Na característica isofásica, os intervalos de luz e escuridão têm a mesma duração."},{q:"O que representa a característica luminosa Morse A?",o:["Dois lampejos curtos.","Um ponto seguido de um traço.","Um traço seguido de dois pontos.","Três lampejos rápidos."],a:1,e:"A letra A em código Morse é formada por ponto seguido de traço."}]}
{@body const [answers,setAnswers] = DIL.useState({})}
{@body const [graded,setGraded] = DIL.useState(false)}
{@body const score = questions.reduce((s,q,i)=>s+(answers[i]===String(q.a)?1:0),0)}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Avaliação — Seção 5.6**
    <badge color="info">5 questões</badge>
  </row>
  <row justify="between">
    <text color="secondary" size="xs">Progresso</text>
    <text color="secondary" size="xs" tabularNums>{Object.keys(answers).length}/5 respondidas</text>
  </row>
  <box background="surface-tertiary" height="6px" radius="full" clip>
    <box background="surface-inverted" height="6px" radius="full" width={`${Object.keys(answers).length/5*100}%`}/>
  </box>
  {#each questions as q,i}
    <box gap={2}>
      **{i+1}. {q.q}**
      <radio-group direction="col" value={answers[i]??""} disabled={graded} onChange={v=>setAnswers(p=>({...p,[i]:v}))}>
        {#each q.o as option,j}
          <radio value={String(j)}>{String.fromCharCode(65+j)}) {option}</radio>
        {/each}
      </radio-group>
      {#if graded}
        <box background="surface-secondary" radius="md" padding={2} gap={1}>
          <row align="center" gap={2}>
            {#if answers[i]===String(q.a)}
              <icon name="check-circle-filled" color="success"/>
              **Correto**
            {:else}
              <icon name="x-circle" color="danger"/>
              **Incorreto — resposta: {String.fromCharCode(65+q.a)}**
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
    <title size="xl" color={score>=4?"success":"default"} tabularNums>{score}/5 acertos</title>
    **{score===5?"Excelente domínio do conteúdo.":score>=4?"Bom resultado. Revise os detalhes das respostas.":score>=3?"Resultado intermediário. Releia os ritmos luminosos.":"Revise a seção antes de avançar."}**
    <button block color="secondary" variant="outline" onClick={()=>{setAnswers({});setGraded(false)}}>Refazer quiz</button>
  {:else}
    <button block disabled={Object.keys(answers).length!==5} onClick={()=>setGraded(true)}>Corrigir respostas</button>
    <text color="secondary" size="xs">O gabarito comentado será exibido após responder às cinco questões.</text>
  {/if}
</box>

## Referências normativas e técnicas

1. **Marinha do Brasil — NORMAM-601/DHN**, artigo 3.12 — Sinal de Águas Seguras. <Cite refs={["turn415529search0","turn415529search1"]}/>
2. **Marinha do Brasil — Lista de Sinais e Cartas (LSC), 9ª edição, 2025–2029**, Sistema de Balizamento Marítimo, Região B, seção 5 — Sinais de Águas Seguras. <Cite refs={["turn415529search12"]}/>

Consulta oficial:
- <Link ref="turn415529search1" title="NORMAM-601/DHN — Marinha do Brasil"/>
- <Link ref="turn415529search12" title="Lista de Sinais e Cartas — DHN, 9ª edição"/>

<badge color="success">Seção 5.6 concluída</badge>

**Próxima seção: 5.7 — Sinais Especiais.**
