<!-- message_id: 0df0defc-b665-4e07-a762-68a689f103bf | node_id: 0df0defc-b665-4e07-a762-68a689f103bf | chain_index: 263 -->

# 10.7 — Simulado de Revisão

Este simulado reúne os principais conteúdos dos dez módulos do *Guia do Arrais-Amador*. A proposta é avaliar se o candidato consegue relacionar conceitos, interpretar situações de navegação e aplicar corretamente as regras estudadas.

O questionário está organizado em 20 questões de múltipla escolha, abrangendo:

- Introdução à navegação e marinharia.
- Manobras e operações a bordo.
- RIPEAM-72.
- Luzes e marcas.
- Balizamento marítimo brasileiro.
- Sinais de perigo e emergência.
- Segurança e sobrevivência.
- Meteorologia.
- Comunicações náuticas.
- Interpretação e aplicação dos conhecimentos.

<box border radius="lg" padding={3} gap={2}>
  **Orientações do simulado**
  <grid columns={2} gap={2}>
    <grid-item>
      <text color="secondary" size="xs">Questões</text>
      <title size="2xl" tabularNums>20</title>
    </grid-item>
    <grid-item>
      <text color="secondary" size="xs">Alternativas</text>
      <title size="2xl" tabularNums>4</title>
    </grid-item>
    <grid-item>
      <text color="secondary" size="xs">Pontuação</text>
      <title size="2xl" tabularNums>100</title>
    </grid-item>
    <grid-item>
      <text color="secondary" size="xs">Valor por questão</text>
      <title size="2xl" tabularNums>5 pontos</title>
    </grid-item>
  </grid>
  <divider color="subtle"/>
  **Critério de avaliação didática**
  - 18 a 20 acertos: excelente domínio.
  - 15 a 17 acertos: bom domínio.
  - 12 a 14 acertos: precisa revisar alguns conteúdos.
  - Menos de 12 acertos: recomenda-se retomar os módulos.
  <text color="secondary" size="xs">Critério pedagógico deste simulado, não representa necessariamente a regra oficial de aprovação em exame da Marinha.</text>
</box>

## Simulado — 20 questões

{@body const questions = [
{topic:"Módulo 1 — Introdução à navegação",q:"Uma pessoa posicionada a bordo, olhando da popa em direção à proa, identifica o lado esquerdo da embarcação como:",o:["Boreste","Bombordo","Sotavento","Través"],a:1,e:"Bombordo é o lado esquerdo de quem olha em direção à proa. Boreste é o lado direito."},
{topic:"Módulo 1 — Introdução à navegação",q:"A distância vertical entre a linha-d'água e a referência superior do convés é denominada:",o:["Calado","Borda livre","Filame","Derrota"],a:1,e:"A borda livre representa a distância vertical entre a superfície da água e a referência superior aplicável ao convés ou estrutura da embarcação."},
{topic:"Módulo 2 — Marinharia e manobras",q:"Durante o fundeio, a âncora perde sua fixação no fundo e a embarcação começa a se deslocar. Essa situação é denominada:",o:["Suspender","Atracar","Garrar","Guinar"],a:2,e:"Garrar é quando a âncora não mantém a embarcação na posição e começa a arrastar pelo fundo."},
{topic:"Módulo 2 — Marinharia e manobras",q:"Qual é o nome da operação de recolher a âncora e iniciar a saída do fundeadouro?",o:["Fundear","Suspender","Desatracar","Largar"],a:1,e:"Suspender é recolher a âncora. Fundear é lançá-la para manter a embarcação em posição."},
{topic:"Módulo 2 — Marinharia e manobras",q:"Em uma aproximação para atracação, a principal preocupação do condutor deve ser:",o:["Manter velocidade elevada até o contato com o cais","Controlar velocidade, direção e efeitos do vento e da corrente","Desligar o motor antes de iniciar a aproximação em qualquer situação","Aproximar-se sempre contra a corrente, independentemente das condições"],a:1,e:"A aproximação deve ser controlada, considerando espaço disponível, velocidade, vento, corrente, propulsão e características da embarcação."},
{topic:"Módulo 3 — RIPEAM",q:"Duas embarcações de propulsão mecânica estão em rumos cruzados, à vista uma da outra, e existe risco de abalroamento. Uma embarcação avista a outra por boreste. Em regra, ela deve:",o:["Manter o rumo e a velocidade em qualquer circunstância","Manobrar para se manter fora do caminho da outra","Aumentar a velocidade para passar à frente","Alterar obrigatoriamente para bombordo"],a:1,e:"Na situação prevista pela Regra 15, a embarcação que avista a outra por boreste deve manter-se fora do caminho dela, observadas as demais regras aplicáveis."},
{topic:"Módulo 3 — RIPEAM",q:"Uma embarcação que se aproxima de outra por uma direção situada mais de 22,5 graus para ré do través desta última está, em regra, em situação de:",o:["Rumos cruzados","Roda a roda","Ultrapassagem","Encontro frontal"],a:2,e:"A Regra 13 define a situação de ultrapassagem pelo setor de aproximação situado mais de 22,5 graus para ré do través da embarcação alcançada."},
{topic:"Módulo 3 — RIPEAM",q:"Em situação de roda a roda entre duas embarcações de propulsão mecânica, à vista uma da outra e com risco de abalroamento, a manobra prevista é:",o:["Ambas guinarem para bombordo","Ambas guinarem para boreste","A embarcação maior manter o rumo","A embarcação mais rápida passar pela esquerda"],a:1,e:"Pela Regra 14, ambas devem guinar para boreste, de modo que passem uma pela outra por bombordo."},
{topic:"Módulo 3 — RIPEAM",q:"Quando a visibilidade está restrita por nevoeiro, chuva intensa ou outras condições semelhantes, as embarcações devem observar especialmente:",o:["Apenas as regras de ultrapassagem","Apenas as regras de luzes de bordo","As regras de navegação em visibilidade restrita, incluindo a Regra 19","Somente as regras de balizamento"],a:2,e:"A Regra 19 trata da condução de embarcações em condições de visibilidade restrita."},
{topic:"Módulo 4 — Luzes e marcas",q:"A luz de bordo de bombordo de uma embarcação é:",o:["Verde","Branca","Vermelha","Amarela"],a:2,e:"A luz de bombordo é encarnada (vermelha); a de boreste é verde."},
{topic:"Módulo 4 — Luzes e marcas",q:"Uma embarcação sem governo, quando exibe as luzes prescritas para essa condição, apresenta:",o:["Duas luzes encarnadas em linha vertical","Duas luzes verdes em linha vertical","Uma luz branca sobre uma encarnada","Três luzes brancas em linha vertical"],a:0,e:"A embarcação sem governo exibe duas luzes encarnadas dispostas em linha vertical, além das marcas diurnas aplicáveis durante o dia."},
{topic:"Módulo 5 — Balizamento",q:"O Brasil utiliza qual região do sistema internacional de balizamento IALA?",o:["Região A","Região B","Região C","Região D"],a:1,e:"O Brasil utiliza a Região B do sistema IALA."},
{topic:"Módulo 5 — Balizamento",q:"Na direção convencional de entrada, vindo do mar para o porto, o sinal lateral de boreste na Região B é geralmente:",o:["Verde, cilíndrico","Vermelho, cônico","Amarelo, em forma de X","Preto e vermelho, com duas esferas"],a:1,e:"Na Região B, na direção convencional de entrada, os sinais de boreste são encarnados e geralmente cônicos; os de bombordo são verdes."},
{topic:"Módulo 5 — Balizamento",q:"Qual é a principal finalidade de um sinal cardinal?",o:["Indicar uma área exclusiva para pesca","Indicar o quadrante em que se encontram as águas seguras em relação a um perigo","Indicar obrigatoriamente a entrada de um porto","Identificar uma embarcação fundeada"],a:1,e:"Os sinais cardinais indicam em qual quadrante se deve navegar em relação ao perigo sinalizado."},
{topic:"Módulo 6 — Sinais de perigo",q:"Qual sinal internacional deve ser utilizado para indicar perigo grave e iminente, com necessidade de assistência imediata?",o:["SÉCURITÉ","PAN-PAN","MAYDAY","MMSI"],a:2,e:"MAYDAY é o sinal de socorro para perigo grave e iminente."},
{topic:"Módulo 7 — Segurança",q:"Qual atitude é adequada ao identificar um princípio de incêndio a bordo?",o:["Ignorar o foco se estiver distante dos ocupantes","Avaliar a situação, alertar as pessoas e agir com os meios adequados, considerando a segurança e a possibilidade de abandono","Abrir todas as portas e escotilhas em qualquer tipo de incêndio","Lançar combustível ou água sobre qualquer foco de incêndio"],a:1,e:"A resposta depende do tipo e da dimensão do incêndio. É necessário alertar os ocupantes, avaliar riscos, utilizar o equipamento adequado e preparar o abandono se necessário."},
{topic:"Módulo 8 — Meteorologia",q:"O marulho, também conhecido como swell, caracteriza-se por:",o:["Ser uma corrente submarina","Ser uma ondulação que se propaga para longe da região onde foi gerada","Ser uma onda produzida exclusivamente por embarcações","Ser um fenômeno que ocorre somente durante tempestades"],a:1,e:"O marulho é a ondulação que se propaga para longe da área de geração, podendo alcançar regiões com vento local fraco."},
{topic:"Módulo 8 — Meteorologia",q:"Uma previsão de vento fraco na região de navegação significa necessariamente que o mar estará calmo?",o:["Sim, porque as ondas dependem exclusivamente do vento local","Sim, desde que não haja chuva","Não, pois pode haver marulho, corrente e condições geradas em outras regiões","Não, porque toda previsão meteorológica é imprecisa"],a:2,e:"O estado do mar também pode ser influenciado por marulho, correntes e sistemas meteorológicos distantes. Vento local fraco não garante mar calmo."},
{topic:"Módulo 9 — Comunicações",q:"No sistema de rádio VHF marítimo, o canal 70 é destinado principalmente a:",o:["Comunicação de voz de rotina","Chamadas Seletivas Digitais (DSC)","Transmissão de boletins meteorológicos por voz em qualquer região","Comunicação telefônica comum"],a:1,e:"O canal 70 é destinado às chamadas DSC e não deve ser utilizado para comunicação de voz."},
{topic:"Módulo 9 — Comunicações",q:"Qual é a função principal do MMSI?",o:["Medir a velocidade da embarcação","Identificar uma estação ou embarcação em sistemas de comunicação marítima","Indicar a profundidade do local","Transmitir automaticamente a previsão meteorológica"],a:1,e:"MMSI é o número de identificação utilizado em sistemas de comunicação marítima, inclusive DSC e AIS, conforme o equipamento."}
]}
{@body const [answers,setAnswers] = DIL.useState({})}
{@body const [graded,setGraded] = DIL.useState(false)}
{@body const score = questions.reduce((sum,q,i)=>sum+(answers[i]===String(q.a)?1:0),0)}
{@body const topics = [...new Set(questions.map(q=>q.topic))]}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Folha de respostas**
    <badge color="info">{Object.keys(answers).length}/20 respondidas</badge>
  </row>
  <box background="surface-tertiary" height="7px" radius="full" clip>
    <box background="surface-inverted" height="7px" radius="full" width={`${Object.keys(answers).length/20*100}%`}/>
  </box>
  {#each topics as topic}
    <title size="lg">{topic}</title>
    {#each questions as q,i}
      {#if q.topic===topic}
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
                  <text color="success" weight="medium" size="sm">Resposta correta</text>
                {:else}
                  <icon name="x-circle" color="danger"/>
                  <text color="danger" weight="medium" size="sm">Resposta correta: {String.fromCharCode(65+q.a)}</text>
                {/if}
              </row>
              <text size="sm">{q.e}</text>
            </box>
          {/if}
        </box>
        <divider color="subtle"/>
      {/if}
    {/each}
  {/each}
  {#if graded}
    <box padding={3} radius="lg" background="surface-secondary" gap={2}>
      <title size="2xl" color={score>=18?"success":score>=15?"success":score>=12?"warning":"danger"} tabularNums>{score*5}/100 pontos</title>
      **{score} de 20 questões corretas**
      {#if score>=18}
        <badge color="success">Excelente domínio</badge>
        Você demonstrou domínio consistente dos conteúdos avaliados.
      {:else if score>=15}
        <badge color="success">Bom domínio</badge>
        Você apresenta uma boa base, mas deve revisar os erros.
      {:else if score>=12}
        <badge color="warning">Revisão recomendada</badge>
        Revise os módulos relacionados às questões incorretas antes de realizar outro simulado.
      {:else}
        <badge color="danger">Revisão necessária</badge>
        Retome os conceitos fundamentais e refaça o simulado depois de estudar.
      {/if}
      **Recomendação:** não avalie seu preparo somente pela nota total. Identifique os assuntos em que errou e revise as regras correspondentes.
    </box>
    <button block variant="outline" onClick={()=>{setAnswers({});setGraded(false)}}>Refazer simulado</button>
  {:else}
    <button block disabled={Object.keys(answers).length!==20} onClick={()=>setGraded(true)}>Finalizar e corrigir simulado</button>
    <text color="secondary" size="xs">Responda todas as questões para liberar a correção comentada.</text>
  {/if}
</box>

## Recomendações para avaliar seu desempenho

Depois de corrigir o simulado, não se limite a contar os acertos.

Faça uma análise por assunto:

| Resultado observado | Ação recomendada |
|---|---|
| Erros em RIPEAM | Retomar as regras de governo e manobra. |
| Erros em luzes e marcas | Revisar os diagramas e as combinações luminosas. |
| Erros em balizamento | Estudar Região B, sinais laterais e cardinais. |
| Erros em segurança | Revisar prevenção, equipamentos e procedimentos de emergência. |
| Erros em meteorologia | Revisar vento, ondas, correntes e interpretação das previsões. |
| Erros em comunicação | Revisar canais, procedimentos e sinais de emergência. |

<box border radius="lg" padding={3} gap={2}>
  **Uma observação importante sobre o estudo**

  Acertar questões por memorização não significa necessariamente saber conduzir uma embarcação.

  O candidato precisa compreender por que determinada manobra é exigida, como interpretar uma sinalização e quando uma condição ambiental torna a navegação insegura.

  A aprovação na prova é uma etapa da formação. A capacidade de tomar decisões seguras na água exige também formação prática, experiência e responsabilidade.
</box>

---

## Próxima e última seção do módulo

**10.8 — Gabarito Comentado.**

Nela, apresentaremos o gabarito consolidado das questões do simulado, com justificativas técnicas e indicação dos conteúdos que fundamentam cada resposta. Isso permitirá utilizar o material também como instrumento de revisão independente do questionário interativo.
