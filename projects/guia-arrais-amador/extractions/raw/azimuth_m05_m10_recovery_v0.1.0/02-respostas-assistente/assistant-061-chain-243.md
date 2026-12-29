<!-- message_id: 511a98f7-69ea-437b-ba3e-d68b0ec4b515 | node_id: 511a98f7-69ea-437b-ba3e-d68b0ec4b515 | chain_index: 243 -->

# Módulo 9 — Comunicações Náuticas

## 9.7 — Equipamentos de Comunicação e Sinalização

A comunicação náutica depende de equipamentos adequados, corretamente instalados e em condições de funcionamento. Em uma emergência, não basta possuir um rádio a bordo: é necessário saber operá-lo, conhecer os canais apropriados e manter os equipamentos prontos para uso.

Nesta seção, vamos conhecer os principais recursos de comunicação e localização utilizados na navegação, com atenção especial ao rádio VHF e aos dispositivos de emergência.

### 1. Rádio VHF marítimo

<AsyncImageGroup query={["marine fixed VHF radio installed boat helm","handheld waterproof marine VHF radio on boat","marine VHF radio antenna mounted sailboat"]} aspectRatio="5:4" layout="bento"/>

O rádio VHF (*Very High Frequency*) é um dos principais meios de comunicação entre embarcações e entre embarcações e estações costeiras.

É utilizado para:

- Comunicação de rotina entre embarcações.
- Contato com marinas, clubes náuticos e estruturas portuárias.
- Recebimento de informações de segurança.
- Comunicação de urgência e socorro.
- Coordenação de operações de busca e salvamento.

Existem dois formatos comuns:

| Tipo | Características |
|---|---|
| VHF fixo | Instalado permanentemente na embarcação, normalmente conectado a uma antena externa. |
| VHF portátil | Equipamento transportável, geralmente alimentado por bateria recarregável. Pode servir como meio complementar ou de contingência. |

O rádio fixo costuma oferecer maior alcance quando instalado corretamente, principalmente pela posição e altura da antena. O portátil oferece mobilidade, mas seu alcance pode ser menor.

**Atenção:** o alcance do VHF depende principalmente da altura das antenas, da potência, das condições de propagação e de obstáculos. Não se deve presumir que a comunicação será possível a uma distância fixa.

### 2. Componentes e cuidados com o VHF

<AsyncImage query="marine VHF radio antenna coaxial cable microphone installation boat labeled components" aspectRatio="16:9"/>

Os principais componentes de uma instalação VHF são:

- **Transceptor:** equipamento que transmite e recebe mensagens.
- **Microfone:** permite transmitir a comunicação por voz.
- **Antena:** irradia e recebe os sinais de rádio.
- **Cabo coaxial:** conecta o rádio à antena.
- **Alimentação elétrica:** fornece energia ao equipamento.
- **Alto-falante:** reproduz as mensagens recebidas.

Cuidados essenciais:

1. Verificar o estado da antena e de sua fixação.
2. Inspecionar cabos, conectores e sinais de corrosão.
3. Manter a alimentação elétrica em boas condições.
4. Proteger o equipamento contra água, umidade e impactos, conforme sua especificação.
5. Conhecer o procedimento de seleção de canais e ajuste de volume e silenciador (*squelch*).
6. Testar o equipamento de acordo com as orientações do fabricante e as regras aplicáveis, sem transmitir mensagens de teste em canais de socorro.

### 3. Chamada Seletiva Digital — DSC

<AsyncImage query="marine VHF radio digital selective calling DSC distress red button close up" aspectRatio="16:9"/>

A Chamada Seletiva Digital, conhecida pela sigla DSC (*Digital Selective Calling*), permite enviar chamadas digitais por rádio.

Em equipamentos compatíveis, pode permitir:

- Envio de alerta digital de socorro.
- Identificação da embarcação por meio do MMSI.
- Chamadas seletivas para estações específicas.
- Transmissão de informações de posição, quando o equipamento está conectado a uma fonte de posicionamento compatível.

No VHF marítimo, a frequência internacional de DSC para socorro, segurança e chamada é **156,525 MHz, correspondente ao canal 70**. O canal 70 é destinado à comunicação digital DSC, não à conversação por voz. A frequência internacional de chamada e socorro por radiotelefonia é **156,8 MHz, canal 16**. <Cite refs={["turn981769search4","turn981769search10"]}/>

**MMSI — Identidade do Serviço Móvel Marítimo**

O MMSI (*Maritime Mobile Service Identity*) é um código numérico de nove dígitos utilizado para identificar estações e dispositivos do serviço móvel marítimo em sistemas compatíveis.

Quando um equipamento DSC utiliza MMSI, esse número precisa estar corretamente programado. Um MMSI incorreto pode comprometer a identificação da embarcação durante uma chamada digital de emergência. A regulamentação da Anatel estabelece requisitos para a identificação e utilização do MMSI nos equipamentos abrangidos. <Cite refs={["turn981769search1","turn981769search9"]}/>

**Não confunda:**

- Canal 16: comunicação por voz.
- Canal 70: chamadas digitais DSC.
- MMSI: identificação digital da estação ou dispositivo.

### 4. Radiobaliza de emergência — EPIRB

<AsyncImage query="marine EPIRB emergency position indicating radio beacon orange floating distress beacon" aspectRatio="16:9"/>

A EPIRB (*Emergency Position-Indicating Radio Beacon*) é uma radiobaliza destinada a transmitir um alerta de emergência que auxilia na localização de uma embarcação em perigo.

Conforme o modelo, pode ser ativada manualmente ou automaticamente quando liberada e colocada na água. Os modelos com receptor GNSS podem transmitir informações de posição, contribuindo para acelerar a localização.

A EPIRB utiliza o sistema internacional de satélites Cospas-Sarsat para encaminhar alertas às estruturas de busca e salvamento.

Cuidados importantes:

- Conhecer a localização e o modo de liberação do equipamento.
- Verificar validade da bateria e prazo de manutenção.
- Conferir o registro e os dados de identificação.
- Seguir as instruções do fabricante para testes.
- Não ativar o equipamento sem uma situação real de emergência, salvo procedimentos de teste autorizados.

A EPIRB não substitui o rádio VHF. Ela cumpre uma função diferente: transmitir um alerta de emergência para facilitar a localização.

### 5. SART e AIS-SART

<grid columns={2} gap={3}>
  <grid-item>
    <AsyncImage query="marine radar SART search and rescue transponder orange cylinder" aspectRatio="5:4"/>
    **Radar SART**

    <text size="sm" color="secondary">Transponder de busca e salvamento que responde a sinais de radar, produzindo indicações que ajudam uma unidade de busca a localizar a embarcação ou a balsa.</text>
  </grid-item>
  <grid-item>
    <AsyncImage query="AIS SART search and rescue transmitter orange maritime device" aspectRatio="5:4"/>
    **AIS-SART**

    <text size="sm" color="secondary">Transmissor de busca e salvamento que emite mensagens AIS com informações de identificação e posição, permitindo sua visualização em equipamentos receptores compatíveis.</text>
  </grid-item>
</grid>

Os dois equipamentos têm a finalidade de auxiliar na localização durante operações de busca e salvamento, mas utilizam tecnologias diferentes.

- O radar SART responde a sinais de radar.
- O AIS-SART transmite informações pelo sistema AIS.

Esses dispositivos são encontrados principalmente em embarcações sujeitas a requisitos específicos de equipamentos de segurança. Não se deve concluir que são obrigatórios em toda embarcação de esporte e recreio.

### 6. Sistema AIS

<AsyncImage query="marine AIS vessel traffic display chartplotter ships targets navigation screen" aspectRatio="16:9"/>

O AIS (*Automatic Identification System*) é um sistema de identificação automática que permite a troca de informações entre embarcações e, conforme a infraestrutura disponível, estações costeiras.

Entre os dados transmitidos por uma estação AIS podem estar:

- Identificação da embarcação.
- Posição geográfica.
- Rumo e velocidade.
- Informações de navegação, quando disponíveis e corretamente configuradas.

O AIS pode ajudar o navegante a identificar outras embarcações e compreender o tráfego ao redor. Entretanto, **não substitui a vigilância visual, o radar, o VHF nem as regras do RIPEAM**.

Nem todas as embarcações possuem AIS. Além disso, os dados podem estar ausentes, incorretos ou desatualizados. Portanto, nunca se deve presumir que uma embarcação não está presente apenas porque não aparece na tela.

### 7. Outros recursos de comunicação e sinalização

Além do VHF, existem equipamentos que auxiliam na comunicação e na sinalização de emergência.

| Equipamento | Função principal |
|---|---|
| Telefone celular | Comunicação por rede móvel, quando há cobertura. |
| GPS | Determinação da posição; não é, por si só, um equipamento de comunicação. |
| Apito | Emissão de sinal sonoro de curta distância. |
| Buzina ou dispositivo sonoro | Sinalização sonora conforme as regras aplicáveis. |
| Lanterna | Sinalização visual e iluminação em situações de emergência. |
| Espelho de sinalização | Reflexão da luz solar para chamar a atenção de unidades de busca. |
| Bandeiras e sinais visuais | Comunicação e identificação por convenções náuticas. |

<AsyncImageGroup query={["marine emergency signaling mirror handheld","marine waterproof emergency flashlight boat","marine whistle safety equipment","nautical distress signal flags at sea"]} aspectRatio="5:4"/>

O celular pode ser um recurso complementar, mas não deve ser considerado substituto do rádio marítimo. A cobertura pode desaparecer justamente quando a embarcação se afasta da costa ou enfrenta condições adversas.

### 8. Escolha e manutenção dos equipamentos

A seleção dos equipamentos deve considerar:

- Tipo e porte da embarcação.
- Área de navegação.
- Distância da costa e disponibilidade de estações costeiras.
- Duração prevista da viagem.
- Número de pessoas a bordo.
- Requisitos regulamentares aplicáveis.

A NORMAM-211/DPC é a referência da Autoridade Marítima para atividades de esporte e recreio. A versão vigente deve ser consultada para identificar as exigências específicas de cada embarcação e área de navegação. A versão publicada pela DPC foi atualizada em 2026. <Cite refs={["turn981769search0","turn981769search3"]}/>

**Checklist de inspeção antes de sair:**

- [ ] Rádio VHF ligado e funcionando.
- [ ] Antena e conexões em boas condições.
- [ ] Bateria do rádio portátil carregada.
- [ ] Canal de trabalho e canal de socorro conhecidos.
- [ ] MMSI corretamente programado, quando aplicável.
- [ ] Equipamentos de sinalização acessíveis.
- [ ] Lanternas e baterias verificadas.
- [ ] EPIRB, SART ou outros dispositivos específicos inspecionados, quando existentes.
- [ ] Tripulação orientada sobre a localização e o uso dos equipamentos.

### 9. Exemplo prático: pane de motor e necessidade de assistência

Imagine que uma embarcação de esporte e recreio esteja navegando próximo à costa quando o motor apresenta uma falha. A embarcação perde capacidade de deslocamento e começa a derivar em direção a uma área de risco.

O condutor deve avaliar imediatamente a gravidade da situação.

**Se não houver perigo grave e iminente à vida:**

1. Avaliar a posição e a possibilidade de fundeio seguro.
2. Comunicar a situação por VHF, utilizando o canal adequado.
3. Informar identificação, posição, natureza da pane e assistência necessária.
4. Manter escuta e seguir as orientações recebidas.

**Se houver perigo grave e iminente:**

1. Declarar MAYDAY pelo procedimento adequado.
2. Informar identificação, posição, natureza do perigo e número de pessoas a bordo.
3. Acionar os recursos de emergência disponíveis, como DSC ou EPIRB, quando aplicável.
4. Preparar os ocupantes para as medidas de segurança e eventual abandono, se necessário.

O equipamento de comunicação não elimina a necessidade de tomar medidas imediatas para proteger as pessoas a bordo.

---

### Quadro-resumo

| Equipamento | Para que serve |
|---|---|
| VHF fixo | Comunicação marítima por voz. |
| VHF portátil | Comunicação móvel e contingência. |
| DSC | Chamadas digitais, inclusive alertas de socorro. |
| MMSI | Identificação digital da estação marítima. |
| EPIRB | Alerta de emergência e auxílio à localização por satélite. |
| Radar SART | Auxilia na localização por radar. |
| AIS-SART | Auxilia na localização por mensagens AIS. |
| AIS | Identificação e acompanhamento do tráfego equipado. |
| Celular | Comunicação complementar, condicionada à cobertura. |

**Conceito fundamental:** equipamentos diferentes cumprem funções diferentes. O rádio permite comunicação; a EPIRB transmite um alerta; o SART auxilia na localização; e o AIS ajuda a identificar o tráfego. Nenhum deles dispensa a vigilância e a condução segura da embarcação.

### Teste seus conhecimentos — 9.7

{@body const questions = [{q:"Qual é a finalidade do canal 70 no VHF marítimo?",o:["Comunicação por voz de rotina.","Chamadas digitais DSC.","Transmissão de sinais sonoros.","Comunicação exclusiva entre marinas."],a:1,e:"O canal 70, na frequência de 156,525 MHz, é destinado às chamadas digitais DSC."},{q:"O que representa o MMSI?",o:["A frequência do rádio VHF.","A potência de transmissão do equipamento.","A identidade digital da estação marítima.","O alcance máximo da antena."],a:2,e:"O MMSI é um identificador numérico de nove dígitos utilizado nos sistemas do serviço móvel marítimo."},{q:"Qual equipamento transmite um alerta de emergência por satélite?",o:["AIS convencional.","EPIRB.","Apito.","GPS isolado."],a:1,e:"A EPIRB transmite um alerta de emergência pelo sistema Cospas-Sarsat."},{q:"Qual é a principal diferença entre Radar SART e AIS-SART?",o:["Um utiliza radar e o outro transmite mensagens AIS.","Um funciona somente por voz e o outro por satélite.","Ambos são rádios VHF convencionais.","Um identifica o vento e o outro a corrente."],a:0,e:"O Radar SART responde a sinais de radar; o AIS-SART transmite informações pelo sistema AIS."},{q:"O AIS substitui a vigilância visual e o cumprimento do RIPEAM?",o:["Sim, quando está ligado.","Sim, se todas as embarcações tiverem AIS.","Não. É um recurso complementar.","Somente durante a noite."],a:2,e:"O AIS não substitui a vigilância, a avaliação do risco de abalroamento nem as regras de navegação."}]}
{@body const [answers,setAnswers] = DIL.useState({})}
{@body const [graded,setGraded] = DIL.useState(false)}
{@body const score = questions.filter((q,i)=>answers[i]===String(q.a)).length}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Questionário**
    <badge color="info">{Object.keys(answers).length}/{questions.length} respondidas</badge>
  </row>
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
              <text color="success" weight="semibold" size="sm">Resposta correta</text>
            {:else}
              <icon name="x-circle" color="danger"/>
              <text color="danger" weight="semibold" size="sm">Resposta incorreta — correta: {String.fromCharCode(65+q.a)}</text>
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
    <box background="surface" radius="md" padding={3} gap={1}>
      <title size="xl" color={score>=4?"success":"default"} tabularNums>{score}/{questions.length}</title>
      **{score===5?"Excelente domínio do conteúdo.":score>=4?"Bom resultado. Revise os pontos que errou.": "É necessário revisar os conceitos e refazer o questionário."}**
    </box>
    <button block variant="outline" onClick={()=>{setAnswers({});setGraded(false)}}>Refazer questionário</button>
  {:else}
    <button block disabled={Object.keys(answers).length!==questions.length} onClick={()=>setGraded(true)}>Corrigir respostas</button>
  {/if}
</box>

### Referências técnicas para consulta

- <Link ref="turn981769search0" title="NORMAM-211/DPC — Normas para atividades de esporte e recreio"/> — referência normativa brasileira para verificar os requisitos aplicáveis à embarcação.
- <Link ref="turn981769search1" title="Resolução Anatel nº 777/2025"/> — regras do Serviço Limitado Móvel Marítimo, MMSI e certificação.
- <Link ref="turn981769search4" title="Ato Anatel nº 883/2024"/> — requisitos técnicos e frequências do serviço móvel marítimo.
- <Link ref="turn981769search9" title="Anatel — Identificação do Serviço Móvel Marítimo"/>.
- <Link ref="turn981769search57" title="IMO — Recomendações sobre equipamentos GMDSS em embarcações não SOLAS"/>.

<text color="secondary" size="xs">Nota editorial: os equipamentos GMDSS citados não devem ser interpretados como obrigatórios para todas as embarcações de esporte e recreio. A exigência depende da regulamentação aplicável, do tipo de embarcação e da área de navegação. Esta seção é material didático e não substitui a consulta à norma vigente.</text>

---

**Módulo 9 — Comunicações Náuticas: conteúdo principal concluído.**

O próximo passo é o **Módulo 10 — Revisão e Preparação para a Prova**, começando pelo resumo das regras do RIPEAM. Antes da edição final do e-book, recomendo uma revisão cruzada dos módulos 3, 4 e 9 para uniformizar terminologia, canais e referências normativas.
