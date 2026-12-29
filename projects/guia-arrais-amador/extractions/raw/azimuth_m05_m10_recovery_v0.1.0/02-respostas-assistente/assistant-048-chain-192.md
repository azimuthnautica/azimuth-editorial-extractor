<!-- message_id: ca7ad70b-6da9-4a5d-ba0e-ec7395cb3da3 | node_id: ca7ad70b-6da9-4a5d-ba0e-ec7395cb3da3 | chain_index: 192 -->

# Módulo 08 — Meteorologia e Condições de Navegação

## 8.5 — Ondas e Condições do Mar

O estado do mar é um dos fatores mais importantes no planejamento de uma navegação. Mesmo quando o vento parece moderado, ondas elevadas, curtas ou vindas de direções diferentes podem comprometer o conforto, a estabilidade e o controle de uma embarcação.

Para o Arrais-Amador, não basta observar se o mar está “agitado” ou “calmo”. É necessário compreender **a altura das ondas, o período, a direção de propagação e a relação entre as ondas, o vento, a profundidade e a costa**.

O objetivo desta seção é ensinar o navegante a reconhecer as condições do mar, interpretar informações básicas de previsão e identificar situações que podem representar risco.

## 8.5.1 — Como se formam as ondas?

As ondas do mar são movimentos da superfície da água. Muitas são geradas pela transferência de energia do vento para a superfície oceânica.

Quando o vento sopra sobre a água, pequenas ondulações começam a se formar. Com a continuidade da ação do vento, essas ondulações podem crescer e se transformar em ondas maiores.

O desenvolvimento das ondas depende principalmente de três fatores:

- **Intensidade do vento:** ventos mais fortes podem transferir mais energia à superfície.
- **Duração:** quanto mais tempo o vento atua, maior pode ser o desenvolvimento das ondas.
- **Pista de vento (*fetch*):** extensão de água sobre a qual o vento sopra sem grandes interrupções.

<AsyncImage query="ocean wave generation by wind fetch educational scientific diagram wind speed duration distance" aspectRatio="16:9" width="100%" fit="contain"/>

Uma pista de vento extensa permite que as ondas se desenvolvam por distâncias maiores. Por isso, um vento que sopra sobre uma grande área oceânica pode produzir ondas mais desenvolvidas do que um vento semelhante atuando sobre uma baía pequena.

Nem todas as ondas são geradas localmente. Ondulações podem viajar por longas distâncias a partir de regiões onde foram formadas.

## 8.5.2 — Ondas de vento e ondulação oceânica

É importante distinguir dois fenômenos:

**Ondas de vento (*wind waves*)**

São geradas principalmente pelo vento que atua na região. Podem apresentar cristas mais irregulares e períodos relativamente curtos, especialmente em áreas costeiras e protegidas.

**Ondulação oceânica (*swell*)**

É formada por sistemas de ondas que se propagam para longe da região de geração. Pode alcançar uma costa mesmo quando o vento local está fraco ou sopra de outra direção.

<grid columns={2} gap={3}>
  <grid-item>
    <AsyncImage query="wind generated short choppy sea waves close up" aspectRatio="5:4" width="100%"/>
    **Ondas de vento**
    <text size="sm" color="secondary">Frequentemente mais irregulares e associadas ao vento local.</text>
  </grid-item>
  <grid-item>
    <AsyncImage query="long period ocean swell rolling waves clean lines open sea" aspectRatio="5:4" width="100%"/>
    **Ondulação**
    <text size="sm" color="secondary">Pode chegar de regiões distantes, mesmo sem vento forte no local.</text>
  </grid-item>
</grid>

Uma situação perigosa ocorre quando a ondulação encontra vento local em direção diferente. A superfície pode ficar confusa, com ondas de características distintas e movimentos difíceis de prever.

**Atenção:** mar aparentemente calmo próximo à embarcação não significa ausência de ondulação significativa na área de navegação.

## 8.5.3 — Partes e características de uma onda

Para interpretar as condições do mar, é necessário conhecer os principais elementos de uma onda.

<AsyncImage query="ocean wave anatomy educational diagram crest trough wave height wavelength period labeled nautical" aspectRatio="16:9" width="100%" fit="contain"/>

| Elemento | Definição |
|---|---|
| Crista | Ponto mais elevado da onda |
| Cavado | Região mais baixa entre duas cristas |
| Altura | Distância vertical entre a crista e o cavado |
| Comprimento | Distância horizontal entre duas cristas consecutivas |
| Período | Tempo entre a passagem de duas cristas consecutivas por um mesmo ponto |
| Direção | Direção de propagação da onda |

A altura e o comprimento ajudam a compreender o formato da onda. O período indica o intervalo de tempo entre ondas sucessivas.

Por exemplo, se duas cristas passam por um mesmo ponto com intervalo de 8 segundos, o período observado é de 8 segundos.

Essas informações são utilizadas nas previsões marítimas e nos boletins de condições do mar. <Cite refs={["turn905215search0","turn905215search3","turn905215search36"]}/>

## 8.5.4 — O que é altura significativa das ondas?

Nas previsões meteorológicas e oceanográficas, é comum encontrar a expressão **altura significativa das ondas**, identificada pela sigla Hs.

Ela corresponde à média da altura do terço mais alto das ondas observadas ou estimadas em determinado período.

Isso significa que a altura significativa não representa necessariamente a altura de todas as ondas, nem estabelece um limite máximo.

<box border radius="lg" padding={3} gap={2}>
  **Exemplo didático**

  Imagine um conjunto de 9 ondas com as seguintes alturas:

  <row align="end" gap={1} height="92px">
    {#each [0.5,0.7,0.8,0.9,1.0,1.1,1.3,1.5,1.8] as h,i}
      <box flex="1" justify="end" align="center" gap={1}>
        <text size="2xs" color="secondary" tabularNums>{h.toFixed(1)} m</text>
        <box background="rgba(40,130,190,0.75)" radius="xs" width="100%" height={`${h/1.8*55}px`}/>
      </box>
    {/each}
  </row>
  <text size="xs" color="secondary">Representação esquemática de nove ondas medidas.</text>
  As três maiores têm alturas de 1,3 m, 1,5 m e 1,8 m.

  \[
  H_s = \frac{1,3+1,5+1,8}{3}=1,53\ m
  \]

  <title size="2xl" color="info" tabularNums>1,53 m</title>
  <text color="secondary" size="xs">Altura significativa calculada neste exemplo simplificado.</text>
</box>

Uma previsão de Hs igual a 1,5 m não significa que todas as ondas terão exatamente 1,5 m. Algumas serão menores e outras poderão ser maiores.

O navegante não deve interpretar a altura significativa como a maior onda possível. <Cite refs={["turn905215search2","turn905215search3","turn905215search9"]}/>

## 8.5.5 — Período das ondas e sua influência

O período é uma informação tão importante quanto a altura.

Duas regiões podem apresentar ondas com a mesma altura, mas períodos diferentes. A sensação e os efeitos sobre uma embarcação podem ser bastante distintos.

| Característica | Período curto | Período longo |
|---|---|---|
| Intervalo entre cristas | Menor | Maior |
| Aparência frequente | Ondas mais próximas | Ondas mais espaçadas |
| Efeito possível | Movimento mais brusco e desconfortável | Movimento mais amplo e prolongado |
| Atenção especial | Mar curto e irregular | Ondulação que pode atingir a costa e águas rasas |

<AsyncImage query="comparison diagram short period steep waves versus long period swell ocean waves nautical education" aspectRatio="16:9" width="100%" fit="contain"/>

Uma embarcação pequena pode sofrer movimentos intensos em um mar curto e irregular, mesmo quando a altura das ondas não parece excepcional.

Ondulações de período longo também exigem atenção, principalmente quando se aproximam de águas rasas, costões, praias e entradas de canais.

**Não existe uma regra simples segundo a qual ondas de período longo são sempre seguras ou ondas de período curto são sempre perigosas.** A avaliação depende da altura, da forma, da direção, da profundidade e das características da embarcação. <Cite refs={["turn905215search2","turn905215search3","turn905215search7"]}/>

## 8.5.6 — Direção das ondas em relação à embarcação

A direção de propagação das ondas influencia diretamente os movimentos da embarcação.

<AsyncImage query="motorboat encountering waves from bow stern beam quarter nautical diagram top view labels" aspectRatio="16:9" width="100%" fit="contain"/>

| Incidência | Efeito possível |
|---|---|
| Ondas pela proa | Arfagem e impactos na região dianteira |
| Ondas pela popa | Alterações no governo e tendência de aceleração ou guinada em determinadas condições |
| Ondas pelo través | Balanço lateral e risco de adernamento |
| Ondas pela alheta | Combinação de balanço e guinada |
| Ondas pela bochecha | Movimento combinado de arfagem e balanço |

A resposta da embarcação varia conforme o casco, a velocidade, o comprimento, a distribuição de peso e a relação entre o tamanho da embarcação e as ondas.

Não existe um único ângulo de navegação que seja seguro para todas as embarcações e condições. O comandante deve manter velocidade compatível com o estado do mar e evitar manobras bruscas.

## 8.5.7 — O que acontece quando as ondas chegam à costa?

À medida que as ondas se aproximam de regiões rasas, começam a interagir com o fundo do mar.

Essa interação pode provocar:

- Redução da velocidade de propagação.
- Diminuição do comprimento de onda.
- Aumento da inclinação da onda.
- Mudanças na direção de propagação.
- Arrebentação, quando a onda se torna instável e quebra.

<AsyncImage query="wave shoaling refraction breaking near shore underwater seabed cross section educational diagram" aspectRatio="16:9" width="100%" fit="contain"/>

Esse processo é especialmente importante em praias, bancos de areia, barras, entradas de canais e regiões próximas a costões.

Uma ondulação que parece moderada em águas mais profundas pode se tornar muito mais perigosa ao alcançar uma região rasa. O efeito pode ser agravado por correntes e pela configuração do fundo.

**Atenção:** não se aproxime de praias, costões ou barras apenas porque a água parece tranquila. A arrebentação pode surgir ou se intensificar rapidamente conforme a profundidade e as condições das ondas. <Cite refs={["turn905215search1","turn905215search4","turn905215search3"]}/>

## 8.5.8 — Mar cruzado e ondas irregulares

O mar cruzado ocorre quando sistemas de ondas provenientes de direções diferentes se encontram na mesma região.

Isso pode acontecer, por exemplo, quando uma ondulação oceânica chega à costa enquanto o vento local gera ondas em outra direção.

<AsyncImage query="cross sea crossing waves two wave systems intersecting ocean surface aerial view" aspectRatio="16:9" width="100%"/>

Essa combinação pode produzir:

- Superfície irregular e desorganizada.
- Movimentos simultâneos em diferentes direções.
- Balanços e guinadas difíceis de antecipar.
- Maior desconforto para tripulantes.
- Dificuldade de manter uma trajetória estável.

O mar cruzado exige atenção porque a altura isolada das ondas não revela toda a complexidade da situação.

## 8.5.9 — Como as ondas afetam uma embarcação pequena?

Embarcações de pequeno porte podem apresentar respostas significativas às ondas, especialmente quando estão carregadas, com distribuição inadequada de peso ou operando próximas dos limites de suas características construtivas.

Os principais movimentos são:

<AsyncImage query="boat six degrees of freedom roll pitch yaw heave surge sway nautical motion diagram" aspectRatio="16:9" width="100%" fit="contain"/>

| Movimento | Descrição |
|---|---|
| Balanço (*roll*) | Inclinação lateral |
| Arfagem (*pitch*) | Movimento de subida e descida da proa e da popa |
| Guinada (*yaw*) | Rotação em torno do eixo vertical |
| Caturro | Movimento repetido de elevação e mergulho da proa, associado à arfagem |
| Elevação vertical (*heave*) | Subida e descida de toda a embarcação |

Os movimentos podem ocorrer simultaneamente. Em determinadas condições, ondas pelo través podem provocar balanços intensos; ondas pela proa podem produzir impactos e movimentos bruscos de arfagem.

A tripulação deve permanecer em posições seguras, utilizar os equipamentos de segurança e evitar deslocamentos desnecessários durante a navegação em mar agitado.

## 8.5.10 — Cuidados ao navegar com ondas

Quando o mar apresenta ondas significativas, o comandante deve adaptar a navegação às condições encontradas.

**Antes de sair:**

- Consultar a previsão de ondas e sua evolução.
- Verificar altura significativa, período e direção.
- Avaliar a existência de ondulação de longo período.
- Considerar barras, bancos, costões e entradas de portos.
- Conferir lotação, distribuição de peso e equipamentos.
- Avaliar a experiência da tripulação e a capacidade da embarcação.

**Durante a navegação:**

- Manter velocidade compatível com as condições do mar.
- Evitar impactos excessivos contra as ondas.
- Manter vigilância sobre ondas maiores e mudanças na direção do mar.
- Evitar manobras bruscas.
- Manter tripulantes sentados ou em posições seguras.
- Não permitir deslocamento desnecessário de pessoas e objetos.
- Reavaliar a rota e considerar retorno ou abrigo quando as condições piorarem.

<AsyncImageGroup query={["small motorboat navigating moderate ocean swell from safe distance","small recreational boat rough choppy sea whitecaps safety","small boat crew wearing life jackets seated in rough water"]} aspectRatio="5:4" layout="carousel"/>

**Não tente vencer o mar pela força do motor.** A velocidade inadequada pode aumentar impactos, perda de controle e risco de embarque de água.

A decisão de reduzir velocidade, alterar a rota, procurar abrigo ou interromper a navegação deve considerar o comportamento real da embarcação e as condições previstas.

## 8.5.11 — Como interpretar uma previsão de ondas

Ao consultar um boletim meteorológico ou oceanográfico, o navegante deve procurar informações sobre:

| Informação | O que representa |
|---|---|
| Altura significativa (Hs) | Média do terço mais alto das ondas |
| Período | Intervalo entre cristas sucessivas |
| Direção | De onde o sistema de ondas se propaga |
| Ondas de vento | Ondas produzidas pelo vento local |
| Ondulação (*swell*) | Ondas geradas em regiões distantes |
| Horário de validade | Período em que a previsão se aplica |

O CHM disponibiliza previsões de vento e ondas para áreas costeiras e oceânicas brasileiras, integradas à análise dos sistemas meteorológicos. O boletim de Previsão Meteoceanográfica apresenta informações para as 48 horas seguintes e deve ser consultado junto aos avisos de mau tempo vigentes. <Cite refs={["turn905215search5","turn905215search12"]}/>

<box border radius="lg" padding={3} gap={2}>
  **Fontes oficiais para consulta**

  - <Link url="https://www.marinha.mil.br/chm/dados-do-smm-previsao-oceanografica/previsao-meteoceanografica" title="Previsão Meteoceanográfica — CHM"/>.
  - <Link url="https://www.marinha.mil.br/chm/dados-do-smm-avisos-de-mau-tempo/avisos-de-mau-tempo" title="Avisos de Mau Tempo — CHM"/>.
</box>

## 8.5.12 — Exemplo prático: passeio costeiro em Caraguatatuba

Imagine uma embarcação de esporte e recreio planejando um passeio pela região costeira de Caraguatatuba, com intenção de navegar nas proximidades de praias e costões.

A previsão informa:

- Altura significativa das ondas: 1,5 m.
- Período predominante: 7 segundos.
- Ondulação de Sudeste.
- Vento local de Nordeste, com aumento previsto durante a tarde.

<AsyncImage query="Caraguatatuba Sao Paulo coastline aerial view sea Ilhabela background" aspectRatio="16:9" width="100%"/>

Esses dados indicam a presença de sistemas de ondas e vento com direções diferentes. O comandante não deve concluir que a navegação é segura apenas porque a altura significativa é de 1,5 m.

É necessário avaliar:

1. Se o período e a direção das ondas são compatíveis com a embarcação.
2. Se existem regiões rasas ou pontos de arrebentação no percurso.
3. Se o vento previsto pode agravar as condições durante o retorno.
4. Se há locais adequados para abrigo.
5. Se a experiência da tripulação é compatível com a navegação planejada.

Se as condições estiverem acima da capacidade segura da embarcação ou da tripulação, a saída deve ser adiada ou cancelada.

**Lembre-se:** a previsão é uma ferramenta de planejamento, não uma garantia de que o mar permanecerá exatamente como indicado.

## 8.5.13 — Erros comuns

- Acreditar que todas as ondas possuem a altura indicada na previsão.
- Ignorar o período das ondas.
- Confundir ondas geradas pelo vento local com ondulação oceânica.
- Considerar que mar calmo próximo à costa significa ausência de ondulação.
- Aproximar-se de barras e praias sem avaliar a arrebentação.
- Ignorar a combinação de ondas provenientes de direções diferentes.
- Manter velocidade excessiva em mar agitado.
- Considerar que uma embarcação maior ou mais potente está automaticamente protegida.

## 8.5.14 — Quadro-resumo

<box border radius="lg" padding={3} gap={2}>
  <title size="lg">Ondas e condições do mar</title>
  | Conceito | O que lembrar |
  |---|---|
  | Crista | Parte mais alta da onda |
  | Cavado | Parte mais baixa |
  | Altura | Distância entre crista e cavado |
  | Período | Intervalo entre cristas |
  | Comprimento | Distância entre cristas |
  | Fetch | Extensão de água sobre a qual sopra o vento |
  | Ondas de vento | Geradas pelo vento local |
  | Ondulação | Pode vir de regiões distantes |
  | Altura significativa | Média do terço mais alto das ondas |
  | Arrebentação | Quebra da onda em região rasa |
  | Mar cruzado | Sistemas de ondas em direções diferentes |

  <divider color="subtle"/>
  <row align="center" gap={2}>
    <icon name="anchor" size="xl" color="secondary"/>
    **Regra de ouro:** não avalie o mar apenas pela altura das ondas. Observe também período, direção, profundidade, arrebentação e capacidade da embarcação.
  </row>
</box>

## 8.5.15 — Quiz de fixação

{@body const questions = [{q:"O que é o período de uma onda?",o:["A distância entre duas praias","O intervalo entre a passagem de duas cristas consecutivas por um mesmo ponto","A altura entre a crista e o cavado","A velocidade do vento"],a:1,e:"O período é o intervalo de tempo entre a passagem de duas cristas sucessivas por um mesmo ponto."},{q:"O que caracteriza uma ondulação oceânica (swell)?",o:["É sempre produzida pelo vento que sopra sobre a embarcação","É uma onda gerada exclusivamente pela maré","É formada por ondas que se propagam para longe da região onde foram geradas","É uma onda que existe apenas em águas rasas"],a:2,e:"A ondulação pode viajar por longas distâncias e alcançar regiões onde o vento local é fraco ou sopra em outra direção."},{q:"O que significa altura significativa das ondas?",o:["A altura máxima absoluta de todas as ondas","A média da altura do terço mais alto das ondas","A altura de todas as ondas individuais","A altura da maré durante a preamar"],a:1,e:"A altura significativa representa a média do terço mais alto das ondas de um conjunto observado ou estimado."},{q:"O que pode acontecer quando ondas se aproximam de águas rasas?",o:["Elas desaparecem imediatamente","Elas deixam de sofrer influência do fundo","Podem ficar mais inclinadas e arrebentar","Passam a ter sempre menor altura"],a:2,e:"A interação com o fundo pode reduzir a velocidade de propagação, modificar a direção e aumentar a inclinação até ocorrer a arrebentação."},{q:"O que caracteriza o mar cruzado?",o:["Ondas provenientes de direções diferentes na mesma região","Ausência total de ondas","Ondas produzidas exclusivamente por embarcações","Ondas que se propagam sempre paralelas à costa"],a:0,e:"O encontro de sistemas de ondas de direções diferentes pode deixar a superfície irregular e dificultar o controle da embarcação."},{q:"Uma previsão indica Hs de 1,5 m. Qual interpretação está correta?",o:["Todas as ondas terão exatamente 1,5 m","Nenhuma onda poderá ultrapassar 1,5 m","É a média do terço mais alto das ondas, podendo existir ondas maiores","A embarcação está automaticamente autorizada a navegar"],a:2,e:"A altura significativa não é um máximo absoluto e não representa um limite de segurança operacional."}]}
{@body const [answers,setAnswers] = DIL.useState({})}
{@body const [submitted,setSubmitted] = DIL.useState(false)}
{@body const score = questions.reduce((n,q,i)=>n+(answers[i]===String(q.a)?1:0),0)}
<box border radius="lg" padding={3} gap={3}>
  <row justify="between" align="center">
    **Avaliação — 6 questões**
    <badge color="info">{Object.keys(answers).length}/6 respondidas</badge>
  </row>
  {#each questions as q,i}
    <box gap={2}>
      **{i+1}. {q.q}**
      <radio-group direction="col" value={answers[i]??""} disabled={submitted} onChange={v=>setAnswers(old=>({...old,[i]:v}))}>
        {#each q.o as option,j}
          <radio value={String(j)}>{String.fromCharCode(65+j)}) {option}</radio>
        {/each}
      </radio-group>
      {#if submitted}
        <box background="surface-secondary" radius="md" padding={2} gap={1}>
          <row align="center" gap={2}>
            {#if answers[i]===String(q.a)}
              <icon name="check-circle-filled" color="success"/>
              **Correto**
            {:else}
              <icon name="x-circle" color="danger"/>
              **Incorreto — alternativa {String.fromCharCode(65+q.a)}**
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
  {#if submitted}
    <box background="surface" radius="md" padding={3} gap={1}>
      <title size="2xl" color={score>=5?"success":"default"} tabularNums>{score}/6</title>
      **{score===6?"Excelente!":score>=5?"Muito bom!":score>=3?"Revise os conceitos que errou.":"Releia a seção antes de avançar."}**
    </box>
    <button block variant="outline" onClick={()=>{setAnswers({});setSubmitted(false);}}>Refazer avaliação</button>
  {:else}
    <button block disabled={Object.keys(answers).length!==6} onClick={()=>setSubmitted(true)}>Corrigir respostas</button>
  {/if}
</box>

**Referências técnicas da seção**

- <Link url="https://www.marinha.mil.br/chm/dados-do-smm-previsao-oceanografica/previsao-meteoceanografica" title="Centro de Hidrografia da Marinha — Previsão Meteoceanográfica"/>.
- <Link url="https://www.marinha.mil.br/chm/dados-do-smm-avisos-de-mau-tempo/avisos-de-mau-tempo" title="CHM — Avisos de Mau Tempo"/>.
- <Cite refs={["turn905215search1","turn905215search2","turn905215search3","turn905215search4","turn905215search5","turn905215search7"]}/>

---

<badge color="success">Seção 8.5 concluída</badge>

A próxima seção, conforme o sumário editorial definitivo, será **8.6 — Correntes e Variações Ambientais**, abordando correntes marítimas, correntes costeiras, influência das marés, deriva e os riscos de navegar em regiões de encontro entre corrente e ondas.
