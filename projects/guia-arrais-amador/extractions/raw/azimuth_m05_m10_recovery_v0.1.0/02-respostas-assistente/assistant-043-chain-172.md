<!-- message_id: 7141c179-c9ef-401f-9f87-29b0740d9b7d | node_id: 7141c179-c9ef-401f-9f87-29b0740d9b7d | chain_index: 172 -->

# 9.8 — Revisão Geral: Comunicações Náuticas

## 9.8.1. Objetivo da revisão

Esta revisão reúne os conhecimentos essenciais sobre comunicação marítima estudados no Módulo 9: operação do rádio VHF, canais e frequências, chamadas de socorro, comunicação de rotina, contato com estações costeiras e equipamentos de comunicação e localização.

O objetivo não é apenas memorizar nomes de canais e expressões. O comandante precisa saber **qual meio utilizar, em que situação, como transmitir a mensagem e quais informações são indispensáveis**.

Uma comunicação mal executada pode atrasar uma assistência, dificultar a localização da embarcação ou interferir em uma operação de socorro.

Ao final, você deverá ser capaz de:

- Identificar os principais componentes e funções do rádio VHF.
- Diferenciar os canais de chamada por voz e de chamada digital.
- Distinguir MAYDAY, PAN-PAN e SÉCURITÉ.
- Estruturar uma mensagem de socorro.
- Realizar chamadas de rotina com disciplina.
- Reconhecer as funções de estações costeiras e do SALVAMAR.
- Diferenciar VHF, DSC, MMSI, EPIRB, SART, AIS e GPS/GNSS.

## 9.8.2. Rádio VHF: princípios fundamentais

O rádio VHF marítimo é utilizado para comunicação entre embarcações e estações costeiras. Sua propagação ocorre predominantemente em linha de visada, de modo que o alcance depende da altura das antenas, dos obstáculos, da instalação e das condições de propagação.

Os principais componentes são:

| Componente | Função |
|---|---|
| Transceptor | Transmite e recebe sinais |
| Antena | Irradia e recebe ondas de rádio |
| Microfone | Capta a voz |
| Alto-falante | Reproduz o áudio recebido |
| Seletor de canais | Escolhe o canal de operação |
| Squelch | Controla a abertura do áudio na presença de sinal |
| PTT | Aciona a transmissão |

### VHF fixo e portátil

- **Fixo:** normalmente possui antena externa instalada em posição elevada e alimentação pelo sistema elétrico da embarcação.
- **Portátil:** utiliza bateria própria, oferece mobilidade e pode servir como recurso complementar de comunicação.

O alcance do portátil costuma ser menor, mas sua independência da instalação elétrica principal pode ser muito importante em uma emergência.

### Procedimento básico de transmissão

1. Verificar se o rádio está ligado e funcionando.
2. Selecionar o canal apropriado.
3. Escutar antes de transmitir.
4. Identificar a estação chamada e a própria embarcação.
5. Falar de forma clara e objetiva.
6. Soltar o PTT ao terminar.

## 9.8.3. Canais e frequências essenciais

As frequências de referência mais importantes estudadas neste módulo são:

| Canal | Frequência | Utilização |
|---|---:|---|
| VHF 06 | 156,300 MHz | Comunicações de segurança entre embarcações e operações aplicáveis |
| VHF 13 | 156,650 MHz | Segurança da navegação entre embarcações |
| VHF 16 | 156,800 MHz | Socorro, urgência, segurança e chamada por voz |
| VHF 70 | 156,525 MHz | Chamada seletiva digital (DSC), sem voz |

<Cite refs={["turn991676search0","turn991676search3"]}/>

<box border radius="lg" padding={3} gap={2}>
  <title size="lg">Dois canais que não podem ser confundidos</title>
  <row align="center" gap={3}>
    <box background="surface-secondary" radius="md" size="76px" justify="center" align="center">
      <title size="2xl" tabularNums>16</title>
      <text size="xs" color="secondary">156,800 MHz</text>
    </box>
    <box flex="1" gap={1}>
      **Canal 16 — voz**

      Chamadas de socorro, urgência, segurança e chamada por radiotelefonia.
    </box>
  </row>
  <divider color="subtle"/>
  <row align="center" gap={3}>
    <box background="surface-secondary" radius="md" size="76px" justify="center" align="center">
      <title size="2xl" tabularNums>70</title>
      <text size="xs" color="secondary">156,525 MHz</text>
    </box>
    <box flex="1" gap={1}>
      **Canal 70 — digital**

      Chamadas seletivas digitais. Não utilizar para conversação por voz.
    </box>
  </row>
</box>

**Atualização normativa importante:** o Ato Anatel nº 883/2024 recebeu alterações em 2026, inclusive pelo Ato nº 5018/2026. Por isso, tabelas antigas de canais e frequências não devem ser consideradas automaticamente vigentes. A tabela acima apresenta as referências centrais deste módulo; a utilização operacional deve respeitar o arranjo atualizado e a finalidade regulamentar de cada canal. <Cite refs={["turn991676search0"]}/>

## 9.8.4. MAYDAY, PAN-PAN e SÉCURITÉ

Os três sinais possuem finalidades diferentes.

| Sinal | Classificação | Quando utilizar |
|---|---|---|
| MAYDAY | Socorro | Perigo grave e iminente, com necessidade de assistência imediata |
| PAN-PAN | Urgência | Situação que exige assistência ou atenção urgente, sem caracterizar naquele momento perigo grave e iminente |
| SÉCURITÉ | Segurança | Aviso importante para a segurança da navegação ou das pessoas |

### Como memorizar

<box border radius="lg" padding={3} gap={3}>
  <box gap={1}>
    <badge color="danger">MAYDAY</badge>
    **Minha embarcação ou alguém a bordo está em perigo grave e iminente.**
  </box>
  <divider color="subtle"/>
  <box gap={1}>
    <badge color="warning">PAN-PAN</badge>
    **Tenho uma situação urgente que exige atenção ou assistência.**
  </box>
  <divider color="subtle"/>
  <box gap={1}>
    <badge color="info">SÉCURITÉ</badge>
    **Tenho uma informação importante para a segurança de outras embarcações.**
  </box>
</box>

### Estrutura de uma chamada MAYDAY

- MAYDAY, MAYDAY, MAYDAY.
- THIS IS e identificação da embarcação.
- Posição.
- Natureza do perigo.
- Assistência necessária.
- Número de pessoas a bordo e outras informações relevantes.

A estrutura segue a fraseologia marítima padronizada da IMO. <Cite refs={["turn991676search58","turn991676search59"]}/>

## 9.8.5. Comunicação de rotina

Uma chamada de rotina deve ser breve e organizada.

**Sequência recomendada:**

1. Escutar o canal.
2. Chamar a estação desejada.
3. Identificar a própria embarcação.
4. Aguardar a resposta.
5. Transmitir a informação.
6. Combinar mudança de canal, quando necessária.
7. Encerrar a comunicação.

### Expressões essenciais

| Expressão | Significado |
|---|---|
| THIS IS | Identificação de quem transmite |
| OVER | Terminei e aguardo resposta |
| OUT | Comunicação encerrada |
| ROGER | Recebido e compreendido |
| SAY AGAIN | Repita a mensagem |
| STAND BY | Aguarde |
| AFFIRMATIVE | Sim |
| NEGATIVE | Não |

O Canal 16 não deve ser usado para conversas prolongadas. Quando necessário para estabelecer contato, a chamada deve ser breve e a conversa transferida para um canal de trabalho adequado, com confirmação da outra estação. <Cite refs={["turn991676search61","turn991676search62"]}/>

## 9.8.6. Comunicação com estações costeiras e SALVAMAR

Uma estação costeira é uma estação terrestre que se comunica com embarcações. Seus serviços dependem de sua autorização, estrutura e área de cobertura.

No Brasil, é importante conhecer a diferença entre:

- **RENEC:** Rede Nacional de Estações Costeiras, que integra serviços de comunicação marítima.
- **SALVAMAR:** serviço da Marinha responsável pela coordenação de busca e salvamento.
- **VTS:** serviço de tráfego de embarcações em áreas específicas, com procedimentos próprios.

### Emergências marítimas e fluviais

<box border radius="lg" padding={3} gap={2}>
  <text color="secondary" weight="medium" size="xs">TELEFONE DE EMERGÊNCIA DA MARINHA</text>
  <title size="2xl" color="success" tabularNums>185</title>
  <text color="secondary" size="sm">Emergências marítimas e fluviais.</text>
  <text color="secondary" size="xs">A Marinha também divulga contatos dos centros regionais SALVAMAR. Consulte os dados oficiais atualizados. <Cite refs={["turn991676search4"]}/></text>
</box>

O telefone 185 é uma alternativa importante, mas não substitui o pedido de socorro por rádio quando o VHF estiver disponível. Em uma emergência, utilize os meios acessíveis sem atrasar o alerta.

## 9.8.7. Equipamentos de comunicação, alerta e localização

É fundamental compreender que os equipamentos apresentados no módulo não fazem a mesma coisa.

| Equipamento | Função principal |
|---|---|
| VHF fixo | Comunicação por voz |
| VHF portátil | Comunicação móvel por voz |
| DSC | Chamada digital e alerta de socorro |
| MMSI | Identificação digital da estação |
| EPIRB | Alerta de socorro por satélite |
| SART | Auxílio à localização por radar |
| AIS-SART | Auxílio à localização por AIS |
| AIS | Identificação e acompanhamento do tráfego |
| GPS/GNSS | Determinação da posição |
| Terminal satelital | Comunicação por satélite |

### Frequências para memorizar

- **156,800 MHz:** VHF Canal 16.
- **156,525 MHz:** VHF Canal 70, DSC.
- **406 MHz:** radiobalizas EPIRB por satélite.
- **161,975 MHz:** AIS 1.
- **162,025 MHz:** AIS 2.

<Cite refs={["turn991676search0","turn991676search5"]}/>

### Diferenças fundamentais

**EPIRB não é GPS:** a EPIRB transmite um alerta de socorro; o GPS/GNSS determina a posição.

**SART não é EPIRB:** o SART auxilia a localização durante operações de busca; a EPIRB transmite um alerta por satélite.

**AIS não substitui o radar:** o AIS transmite informações de embarcações equipadas e operantes, mas não identifica todos os obstáculos ou alvos.

**DSC não é comunicação por voz:** a chamada digital utiliza o Canal 70; a radiotelefonia de socorro utiliza o Canal 16.

## 9.8.8. Checklist de preparação da comunicação antes da saída

Utilize este checklist como parte da preparação da embarcação.

{@body const checks = [
"Verifiquei o funcionamento do rádio VHF fixo.",
"Verifiquei o estado da antena, cabos e conectores.",
"Verifiquei a carga e o funcionamento do VHF portátil, se disponível.",
"Sei selecionar o Canal 16 e conheço sua finalidade.",
"Sei que o Canal 70 é destinado ao DSC e não à voz.",
"Conheço o procedimento de chamada MAYDAY.",
"Sei informar a posição geográfica da embarcação.",
"Conheço a identificação e o MMSI cadastrados, quando aplicável.",
"Sei onde estão os equipamentos de alerta e salvatagem.",
"Verifiquei a validade e as condições dos equipamentos aplicáveis.",
"Conheço os meios de contato de emergência disponíveis para a área.",
"Tenho alternativas de comunicação em caso de falha do equipamento principal."
]}
{@body const [checked,setChecked] = DIL.useState({})}
<box border radius="lg" padding={3} gap={3}>
  <row justify="between" align="center">
    **Checklist de comunicação**
    <badge color={checks.every((_,i)=>checked[i])?"success":"secondary"}>{Object.values(checked).filter(Boolean).length}/{checks.length}</badge>
  </row>
  <box background="surface-tertiary" height="7px" radius="full" clip>
    <box background="surface-inverted" height="7px" radius="full" width={`${Object.values(checked).filter(Boolean).length/checks.length*100}%`}/>
  </box>
  {#each checks as item,i}
    <checkbox key={i} checked={!!checked[i]} onChange={v=>setChecked(p=>({...p,[i]:v}))}>{item}</checkbox>
  {/each}
  <button block variant="outline" onClick={()=>setChecked({})}>Reiniciar checklist</button>
  <text color="secondary" size="xs">Este checklist é uma ferramenta de preparação e não substitui a verificação da dotação obrigatória prevista nas normas aplicáveis à embarcação.</text>
</box>

## 9.8.9. Cenário integrado de emergência

Imagine uma embarcação de esporte e recreio navegando no litoral de São Paulo.

O motor apresenta uma falha e a embarcação começa a derivar em direção a uma área de pedras.

O comandante deve avaliar a situação sem perder tempo:

1. Verificar a posição e a evolução da deriva.
2. Colocar os coletes salva-vidas e preparar a tripulação.
3. Identificar se existe perigo grave e iminente.
4. Transmitir MAYDAY pelo Canal 16, caso esteja caracterizado o perigo.
5. Informar a posição, natureza do perigo, assistência necessária e número de pessoas a bordo.
6. Utilizar DSC, se disponível e aplicável, sem deixar de transmitir a mensagem por voz quando possível.
7. Acionar outros meios de alerta disponíveis, como EPIRB, quando necessário.
8. Manter o rádio disponível e acompanhar as instruções recebidas.
9. Preparar os recursos de sobrevivência e evitar o abandono prematuro da embarcação, salvo quando permanecer a bordo representar risco maior.

<AsyncImage query="coast guard rescue small recreational boat rough sea rescue operation" aspectRatio="16:9" width="100%"/>

O comandante não deve esperar que todos os equipamentos estejam disponíveis para transmitir o pedido de socorro. A prioridade é alertar os serviços de salvamento e informar corretamente a situação.

## 9.8.10. Erros críticos que o comandante deve evitar

| Erro | Risco |
|---|---|
| Não saber utilizar o Canal 16 | Incapacidade de realizar corretamente uma chamada de socorro por voz |
| Confundir Canal 70 com canal de voz | Falha na comunicação |
| Não conhecer a própria posição | Dificuldade de localização |
| Utilizar PAN-PAN em situação de perigo grave e iminente | Atraso na classificação correta do socorro |
| Utilizar MAYDAY para ocorrências sem perigo grave e iminente | Acionamento inadequado de recursos |
| Pressionar DISTRESS para demonstração | Alerta falso de socorro |
| Manter o VHF portátil descarregado | Perda de uma alternativa de comunicação |
| Acreditar que AIS detecta todos os perigos | Falsa sensação de segurança |
| Depender exclusivamente do VHF | Falta de alternativa fora da cobertura |

## 9.8.11. Avaliação final do Módulo 9

Esta avaliação integra os conhecimentos de todas as seções. São 12 questões que abordam conceitos, procedimentos e decisões operacionais.

{@body const questions = [
{q:"Qual é a frequência do Canal 16 VHF marítimo?",a:["156,525 MHz","156,800 MHz","161,975 MHz","162,025 MHz"],c:1,e:"O Canal 16 opera em 156,800 MHz e é utilizado para socorro, urgência, segurança e chamada por radiotelefonia."},
{q:"Qual é a finalidade do Canal 70?",a:["Conversação de rotina","Comunicação entre embarcações por voz","Chamada seletiva digital (DSC)","Comunicação de operações portuárias por voz"],c:2,e:"O Canal 70 opera em 156,525 MHz e é destinado ao DSC, sem comunicação por voz."},
{q:"Quando deve ser utilizado MAYDAY?",a:["Quando se deseja confirmar uma posição","Quando existe perigo grave e iminente e é necessária assistência imediata","Para informar um objeto à deriva sem perigo para a própria embarcação","Para qualquer pane de motor, independentemente das circunstâncias"],c:1,e:"MAYDAY é o sinal de socorro reservado às situações de perigo grave e iminente."},
{q:"Qual sinal deve ser utilizado para comunicar uma situação urgente que ainda não caracteriza perigo grave e iminente?",a:["MAYDAY","PAN-PAN","SÉCURITÉ","ROGER"],c:1,e:"PAN-PAN anuncia uma situação de urgência que exige atenção ou assistência, mas ainda não justifica MAYDAY."},
{q:"Qual sinal anuncia uma informação importante para a segurança da navegação?",a:["SÉCURITÉ","MAYDAY","PAN-PAN","OUT"],c:0,e:"SÉCURITÉ é utilizado para transmitir mensagens de segurança, como avisos de perigos à navegação."},
{q:"Qual informação é indispensável em uma chamada de socorro para facilitar a localização da embarcação?",a:["A marca do motor","A cor do casco","A posição geográfica","O nome do fabricante do rádio"],c:2,e:"A posição geográfica permite que os serviços de salvamento localizem a embarcação."},
{q:"O que significa MMSI?",a:["Sistema de monitoramento meteorológico","Identidade do Serviço Móvel Marítimo","Indicador de sinal de radar","Código internacional de profundidade"],c:1,e:"MMSI é o identificador numérico de nove algarismos utilizado no Serviço Móvel Marítimo."},
{q:"Qual equipamento transmite alerta de socorro por satélite na faixa de 406 MHz?",a:["AIS","SART tradicional","EPIRB","GPS"],c:2,e:"A EPIRB transmite alertas de socorro por meio do sistema Cospas-Sarsat."},
{q:"Qual é a principal função de um SART tradicional?",a:["Enviar chamadas DSC","Responder aos sinais de radar para auxiliar a localização","Determinar a posição por satélite","Transmitir mensagens de voz"],c:1,e:"O SART tradicional responde aos sinais de radar e ajuda as equipes de busca a localizar a embarcação de sobrevivência."},
{q:"O AIS substitui a vigilância visual e as regras do RIPEAM?",a:["Sim, em qualquer condição","Sim, quando conectado ao GPS","Não, é um recurso complementar","Sim, desde que tenha antena externa"],c:2,e:"O AIS complementa a percepção do tráfego, mas não substitui vigilância, radar quando disponível e cumprimento do RIPEAM."},
{q:"Qual é o telefone de emergência marítima e fluvial divulgado pela Marinha do Brasil?",a:["190","185","192","193"],c:1,e:"O telefone 185 é o número divulgado pela Marinha para emergências marítimas e fluviais."},
{q:"Uma embarcação transmite PAN-PAN por pane no motor, mas começa a derivar em direção a pedras, com risco iminente de naufrágio. Qual é a decisão correta?",a:["Continuar com PAN-PAN até receber resposta","Transmitir SÉCURITÉ","Elevar a chamada para MAYDAY imediatamente","Encerrar o rádio para economizar bateria"],c:2,e:"A classificação acompanha a evolução do perigo. Quando há perigo grave e iminente, deve-se transmitir MAYDAY sem atraso."}
]}
{@body const [answers,setAnswers] = DIL.useState({})}
{@body const [graded,setGraded] = DIL.useState(false)}
{@body const score = questions.reduce((n,q,i)=>n+(answers[i]===String(q.c)?1:0),0)}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Prova final — Módulo 9**
    <badge color="info">{Object.keys(answers).length}/{questions.length} respondidas</badge>
  </row>
  <box background="surface-tertiary" height="7px" radius="full" clip>
    <box background="surface-inverted" height="7px" radius="full" width={`${Object.keys(answers).length/questions.length*100}%`}/>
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
              <text color="danger" weight="semibold" size="sm">Resposta incorreta — alternativa {String.fromCharCode(65+q.c)}</text>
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
      <title size="2xl" color={score>=10?"success":"default"} tabularNums>{score}/{questions.length}</title>
      **{score>=11?"Excelente domínio das comunicações náuticas.":score>=9?"Bom resultado. Revise os conceitos em que errou.":score>=7?"Conhecimento parcial. Recomenda-se revisar o módulo.":"Resultado insuficiente. Refaça o estudo antes de avançar."}**
      <text color="secondary" size="sm">Aproveitamento: {Math.round(score/questions.length*100)}%</text>
      <button block variant="outline" onClick={()=>{setAnswers({});setGraded(false)}}>Refazer avaliação</button>
    </box>
  {:else}
    <button block disabled={Object.keys(answers).length!==questions.length} onClick={()=>setGraded(true)}>Corrigir prova final</button>
  {/if}
</box>

## 9.8.12. Referências técnicas e normativas

1. **Anatel — Ato nº 883/2024, com alterações posteriores:** requisitos técnicos e operacionais do Serviço Móvel Marítimo, incluindo frequências e canais VHF. <Cite refs={["turn991676search0"]}/>
2. **Anatel — Resolução nº 789/2026:** disposições sobre frequências do serviço móvel marítimo e regulamentação nacional. <Cite refs={["turn991676search3"]}/>
3. **IMO — Resolução A.918(22):** *IMO Standard Marine Communication Phrases*, fraseologia padronizada para comunicações marítimas. <Cite refs={["turn991676search58","turn991676search59"]}/>
4. **IMO — Resolução A.954(23):** *Proper Use of VHF Channels at Sea*, boas práticas para operação do rádio VHF. <Cite refs={["turn991676search61","turn991676search62"]}/>
5. **Marinha do Brasil — SALVAMAR:** contatos de emergência e estrutura de busca e salvamento. <Cite refs={["turn991676search4"]}/>
6. **Cospas-Sarsat:** sistema internacional de alerta de emergência por satélite. <Cite refs={["turn991676search5"]}/>

---

<badge color="success">Módulo 9 — revisão didática concluída</badge>

## Fechamento do Módulo 9

O conteúdo desenvolvido cobre sete áreas essenciais:

1. Introdução ao rádio VHF marítimo.
2. Canais e frequências de comunicação.
3. Canal 16 e chamadas de socorro.
4. Procedimentos MAYDAY, PAN-PAN e SÉCURITÉ.
5. Comunicação de rotina.
6. Comunicação com estações costeiras.
7. Equipamentos de comunicação e sinalização.

A revisão final consolida esses assuntos e oferece um checklist operacional e uma avaliação integrada.

**Pendência editorial importante:** antes de considerar o módulo definitivamente fechado para publicação, é necessário confrontar a sequência provisória com o sumário original e fazer uma auditoria técnica das seções 9.1 a 9.7. Em especial, as referências a canais, frequências, obrigações de equipamentos e procedimentos precisam permanecer alinhadas às versões normativas vigentes na data da edição.

O próximo passo natural é iniciar o **Módulo 10**, mas precisamos recuperar o título e a estrutura do sumário editorial original para não inventar a sequência de capítulos.
