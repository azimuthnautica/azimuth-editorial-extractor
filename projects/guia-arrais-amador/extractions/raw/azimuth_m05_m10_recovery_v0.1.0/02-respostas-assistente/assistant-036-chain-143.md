<!-- message_id: f24c167b-7cb3-437a-b913-9a5726946d24 | node_id: f24c167b-7cb3-437a-b913-9a5726946d24 | chain_index: 143 -->

# Módulo 9 — Comunicações Náuticas

A comunicação náutica é um componente essencial da segurança da navegação. Ela permite transmitir informações entre embarcações, solicitar auxílio, receber orientações de estações costeiras e coordenar ações em situações de emergência.

Neste módulo, estudaremos os principais meios de comunicação utilizados na navegação de recreio, com atenção especial ao rádio VHF marítimo e aos procedimentos internacionais de comunicação.

**Sequência do módulo:**

1. Introdução ao rádio VHF.
2. Canais e frequências de comunicação.
3. Canal 16 e chamadas de socorro.
4. Procedimentos MAYDAY, PAN-PAN e SECURITÉ.
5. Comunicação de rotina.
6. Comunicação com estações costeiras.
7. Equipamentos de comunicação e sinalização.

---

## 9.1 — Introdução ao Rádio VHF Marítimo

### 9.1.1. O que é o rádio VHF marítimo?

O rádio VHF (*Very High Frequency*, ou frequência muito alta) é um equipamento de radiocomunicação utilizado no serviço móvel marítimo para transmitir e receber mensagens entre embarcações e entre embarcações e estações costeiras.

É um dos principais meios de comunicação de segurança a bordo, especialmente em navegação costeira e em áreas com cobertura de estações terrestres.

O equipamento permite:

- Comunicar com outras embarcações.
- Solicitar auxílio em situações de perigo.
- Transmitir informações urgentes relacionadas à segurança.
- Receber avisos e orientações de estações costeiras.
- Coordenar operações de apoio e salvamento.
- Manter contato com marinas, clubes náuticos e outras estações autorizadas, conforme os canais e regras aplicáveis.

O rádio VHF não substitui os equipamentos de salvatagem, a navegação segura nem o planejamento da viagem. Ele é uma ferramenta de comunicação e segurança que deve estar disponível e ser operada corretamente.

### 9.1.2. O que significa VHF?

A faixa VHF compreende frequências de rádio entre 30 MHz e 300 MHz.

No serviço móvel marítimo, são utilizadas frequências específicas dentro dessa faixa, organizadas em canais para diferentes finalidades.

<AsyncImage query="marine VHF radio transceiver boat cockpit close up display channel 16" aspectRatio="16:9" width="100%"/>

O rádio marítimo VHF normalmente possui:

- **Transceptor:** equipamento que transmite e recebe sinais.
- **Microfone:** utilizado para transmitir a voz.
- **Alto-falante:** reproduz as mensagens recebidas.
- **Antena:** transmite e recebe as ondas de rádio.
- **Seletor de canais:** permite selecionar o canal de comunicação.
- **Controle de volume:** ajusta o nível de áudio recebido.
- **Controle de silenciador (squelch):** reduz o ruído quando não há sinal recebido.
- **Botão de transmissão (PTT):** acionado para falar.

Em muitos equipamentos, o botão PTT fica no próprio microfone. Ao pressioná-lo, o rádio passa a transmitir; ao soltá-lo, retorna à recepção.

### 9.1.3. Como funciona a comunicação VHF?

A comunicação VHF marítima ocorre por meio de ondas eletromagnéticas transmitidas pela antena.

Em condições normais, a propagação é predominantemente em linha de visada. Isso significa que a distância de comunicação depende bastante da altura e da localização das antenas, além de obstáculos e condições de propagação.

<AsyncImage query="marine VHF radio antenna sailboat mast coastal communication illustration" aspectRatio="16:9" width="100%"/>

Por essa razão:

- Uma antena instalada em posição elevada tende a ampliar o alcance.
- Morros, edifícios, ilhas e outras obstruções podem prejudicar a comunicação.
- A potência do transmissor influencia o alcance, mas não elimina limitações de propagação.
- A qualidade da antena, dos cabos e das conexões também interfere no desempenho.

O alcance não deve ser considerado fixo. Uma comunicação possível em determinada região pode não funcionar em outra, mesmo utilizando o mesmo equipamento.

### 9.1.4. Alcance e limitações do rádio VHF

O alcance de um rádio VHF marítimo depende principalmente da altura das antenas e das condições de propagação.

Diferentemente de sistemas que utilizam satélites, o VHF convencional não oferece cobertura global. Seu alcance é normalmente limitado pelo horizonte rádioelétrico.

<box gap={2}>
  <AsyncImage query="marine VHF radio line of sight propagation diagram boat antenna coast station horizon" aspectRatio="16:9" width="100%"/>
  <caption>Representação conceitual da comunicação em linha de visada entre uma embarcação e uma estação costeira.</caption>
</box>

Alguns fatores que influenciam o alcance:

- Altura da antena da embarcação.
- Altura da antena da estação receptora.
- Potência de transmissão.
- Qualidade da antena, cabos e conectores.
- Obstáculos naturais ou construídos.
- Condições atmosféricas de propagação.

**Importante:** não se deve planejar uma navegação contando com um alcance fixo de comunicação. A existência de um rádio VHF a bordo não garante que haverá contato com uma estação costeira em qualquer ponto da rota.

### 9.1.5. Comunicação simplex: transmitir e receber

Na radiotelefonia marítima VHF, muitos canais de comunicação entre embarcações utilizam operação simplex.

Isso significa que as estações transmitem e recebem no mesmo canal, alternadamente. Enquanto uma estação transmite, as demais normalmente aguardam para responder.

O procedimento básico é:

1. Escutar antes de transmitir.
2. Verificar se o canal está livre.
3. Pressionar o botão PTT.
4. Falar de maneira clara e objetiva.
5. Soltar o PTT para ouvir a resposta.

<AsyncImage query="marine VHF handheld radio microphone push to talk PTT button close up" aspectRatio="16:9" width="100%"/>

Não se deve manter o botão PTT pressionado enquanto se espera uma resposta. Quando o botão está pressionado, o equipamento está transmitindo e não recebe a resposta pelo mesmo circuito de comunicação.

### 9.1.6. Canal 16: frequência internacional de socorro e chamada

O Canal 16 é uma das frequências mais importantes da comunicação marítima por radiotelefonia.

<box border radius="lg" padding={3} gap={2}>
  <text color="secondary" weight="medium" size="xs">CANAL INTERNACIONAL DE SOCORRO, SEGURANÇA E CHAMADA</text>
  <title size="2xl" color="default" tabularNums>16</title>
  <title size="xl" tabularNums>156,800 MHz</title>
  Utilizado para chamadas de socorro, urgência, segurança e chamada inicial por radiotelefonia.
</box>

O Canal 16 permite que uma embarcação estabeleça contato inicial com outra embarcação ou estação costeira. Depois que o contato é estabelecido, as estações devem, quando aplicável, transferir a conversa para um canal de trabalho apropriado, deixando o Canal 16 livre para comunicações prioritárias.

O canal deve ser utilizado com disciplina. Conversas longas, testes desnecessários e assuntos particulares prejudicam a disponibilidade da frequência para chamadas importantes.

A regulamentação brasileira da Anatel identifica 156,8 MHz como frequência internacional de socorro, segurança e chamada para radiotelefonia marítima em VHF. <Cite refs={["turn155851search5","turn155851search7"]}/>

### 9.1.7. Radiotelefonia e chamada seletiva digital (DSC)

Alguns rádios marítimos possuem o sistema DSC (*Digital Selective Calling*), ou chamada seletiva digital.

Esse sistema permite transmitir chamadas digitais entre estações marítimas, incluindo alertas de socorro, chamadas individuais e chamadas para grupos.

A frequência internacional de chamada e socorro DSC em VHF é:

<box border radius="lg" padding={3} gap={1}>
  **Canal 70 — DSC**
  <title size="xl" tabularNums>156,525 MHz</title>
  <text color="secondary" size="sm">Frequência de chamada seletiva digital. Não é destinada à conversação por voz.</text>
</box>

O DSC é diferente da chamada por voz realizada no Canal 16:

| Recurso | Canal 16 | Canal 70 |
|---|---|---|
| Frequência | 156,800 MHz | 156,525 MHz |
| Modalidade | Radiotelefonia | Chamada seletiva digital |
| Uso | Chamadas por voz, socorro, urgência e segurança | Chamadas digitais, inclusive alertas de socorro |
| Conversação por voz | Sim | Não |

O funcionamento do DSC depende da compatibilidade do equipamento, da configuração correta e, para determinadas funcionalidades, do registro e da programação dos identificadores da estação, como o MMSI (*Maritime Mobile Service Identity*).

A frequência de 156,525 MHz e a utilização do DSC são previstas na regulamentação técnica da Anatel. <Cite refs={["turn155851search5","turn155851search6"]}/>

### 9.1.8. Potência de transmissão

Os rádios VHF marítimos podem oferecer diferentes níveis de potência, conforme o equipamento e as regras aplicáveis.

É comum encontrar equipamentos com seleção entre potência baixa e alta, por exemplo:

- **1 watt:** potência reduzida, útil para comunicações próximas quando suficiente.
- **25 watts:** potência elevada, utilizada quando necessária e permitida para o equipamento e a estação.

A potência maior não deve ser utilizada automaticamente em todas as situações. O objetivo é estabelecer uma comunicação confiável sem causar interferência desnecessária.

A regulamentação técnica brasileira estabelece limites e condições específicos para as estações do serviço móvel marítimo. A potência autorizada deve ser conferida conforme a categoria do equipamento e a regulamentação vigente. <Cite refs={["turn155851search6","turn155851search7"]}/>

### 9.1.9. Boas práticas de utilização do rádio

A operação correta depende tanto do equipamento quanto da disciplina de quem o utiliza.

**Antes de navegar:**

- Verifique o funcionamento do rádio.
- Confira a antena, os cabos e as conexões.
- Verifique a alimentação elétrica e a bateria.
- Confirme a seleção do canal apropriado.
- Conheça a localização do microfone e dos controles.
- Saiba como realizar uma chamada de socorro.

**Durante a navegação:**

- Mantenha atenção às comunicações de segurança.
- Escute antes de transmitir.
- Utilize linguagem simples, clara e objetiva.
- Identifique corretamente a estação chamada e a estação que transmite.
- Evite conversas desnecessárias nos canais destinados à segurança.
- Não transmita informações falsas ou chamadas de socorro indevidas.

**Atenção à regularização:** a instalação e a operação de estações de radiocomunicação devem observar as exigências da Anatel e as normas da Autoridade Marítima aplicáveis à embarcação. A exigência de licença, habilitação e dotação de equipamentos depende do tipo de estação, da embarcação e da atividade. Não se deve presumir que a posse de um rádio portátil dispense todas essas exigências.

### 9.1.10. Exemplo prático: primeira chamada entre embarcações

Imagine que uma embarcação chamada *Mar Azul* deseja estabelecer contato com outra embarcação chamada *Vento Sul*.

O procedimento ilustrativo seria:

1. Selecionar o Canal 16.
2. Escutar para verificar se o canal está livre.
3. Pressionar o PTT e chamar a outra embarcação.
4. Aguardar a resposta.
5. Após o contato, combinar um canal de trabalho adequado.
6. Mudar para o canal combinado e continuar a conversa.

Exemplo de chamada:

<box background="surface-secondary" radius="lg" padding={3} gap={2}>
  **Embarcação Mar Azul:**

  "Vento Sul, Vento Sul, Vento Sul. Aqui é Mar Azul. Câmbio."

  <divider color="subtle"/>
  **Embarcação Vento Sul:**

  "Mar Azul, aqui é Vento Sul. Estou na escuta. Câmbio."

  <divider color="subtle"/>
  **Embarcação Mar Azul:**

  "Vento Sul, vamos passar para o canal de trabalho combinado. Câmbio."
</box>

O exemplo apresenta uma comunicação simples de rotina. Chamadas de socorro e urgência seguem procedimentos específicos, que serão estudados nas próximas seções.

### 9.1.11. Quadro-resumo

| Conceito | Informação essencial |
|---|---|
| VHF | Faixa de radiofrequência entre 30 e 300 MHz |
| Canal 16 | 156,800 MHz — radiotelefonia de socorro, urgência, segurança e chamada |
| Canal 70 | 156,525 MHz — chamada seletiva digital (DSC) |
| Propagação | Predominantemente em linha de visada |
| PTT | Botão que aciona a transmissão |
| Simplex | Transmissão e recepção alternadas no mesmo canal |
| Antena | Influencia diretamente o alcance e a qualidade da comunicação |
| MMSI | Identificador de estação utilizado em sistemas marítimos, incluindo DSC |

## 9.1.12. Quiz de fixação — Introdução ao Rádio VHF

{@body const qs=[{q:"O que significa a sigla VHF?",a:["Very High Frequency.","Variable High Frequency.","Visual High Frequency.","Very Horizontal Frequency."],c:0,e:"VHF significa Very High Frequency, ou frequência muito alta."},{q:"Qual é a faixa de frequências correspondente ao VHF?",a:["3 a 30 MHz.","30 a 300 MHz.","300 a 3.000 MHz.","3 a 30 GHz."],c:1,e:"A faixa VHF compreende frequências entre 30 e 300 MHz."},{q:"Qual é a frequência do Canal 16 marítimo?",a:["156,525 MHz.","157,000 MHz.","156,800 MHz.","160,000 MHz."],c:2,e:"O Canal 16 utiliza a frequência de 156,800 MHz para radiotelefonia marítima."},{q:"Qual é a principal finalidade do Canal 70?",a:["Conversação por voz.","Chamada seletiva digital (DSC).","Transmissão de música.","Comunicação exclusiva entre embarcações de pesca."],c:1,e:"O Canal 70 é destinado à chamada seletiva digital e não à conversação por voz."},{q:"O que significa pressionar o botão PTT?",a:["Desligar o equipamento.","Aumentar o volume.","Acionar a transmissão.","Mudar automaticamente para o Canal 16."],c:2,e:"PTT significa Push-to-Talk. Ao pressioná-lo, o equipamento transmite."},{q:"Qual fator influencia diretamente o alcance de um rádio VHF?",a:["A cor do casco.","A altura e a posição das antenas.","A quantidade de combustível.","O tamanho do leme."],c:1,e:"A altura das antenas e as condições de propagação são fatores fundamentais para o alcance."},{q:"Em uma comunicação simplex, como ocorre a transmissão?",a:["As duas estações falam simultaneamente no mesmo canal.","As estações transmitem e recebem alternadamente no mesmo canal.","A comunicação ocorre exclusivamente por satélite.","A transmissão acontece somente em ondas curtas."],c:1,e:"No sistema simplex, as estações utilizam o mesmo canal, transmitindo alternadamente."},{q:"Após estabelecer contato inicial no Canal 16 para uma conversa de rotina, qual deve ser a conduta?",a:["Permanecer no Canal 16 durante toda a conversa.","Desligar o rádio.","Passar para um canal de trabalho apropriado, conforme combinado.","Selecionar obrigatoriamente o Canal 70."],c:2,e:"O Canal 16 deve permanecer disponível para chamadas prioritárias. As conversas devem prosseguir em canal de trabalho adequado."}]}
{@body const [ans,setAns]=DIL.useState({})}
{@body const [graded,setGraded]=DIL.useState(false)}
{@body const points=qs.reduce((s,q,i)=>s+(ans[i]===String(q.c)?1:0),0)}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Avaliação da seção 9.1**
    <badge color="info">8 questões</badge>
  </row>
  <text color="secondary" size="xs">Respondidas: {Object.keys(ans).length}/8</text>
  {#each qs as q,i}
    <box gap={2}>
      **{i+1}. {q.q}**
      <radio-group direction="col" value={ans[i]??""} disabled={graded} onChange={v=>setAns(old=>({...old,[i]:v}))}>
        {#each q.a as a,j}
          <radio value={String(j)}>{String.fromCharCode(65+j)}) {a}</radio>
        {/each}
      </radio-group>
      {#if graded}
        <box background="surface-secondary" radius="md" padding={2} gap={1}>
          <row align="center" gap={2}>
            {#if ans[i]===String(q.c)}
              <icon name="check-circle-filled" color="success"/>
              <text color="success" weight="semibold" size="sm">Correta</text>
            {:else}
              <icon name="x-circle" color="danger"/>
              <text color="danger" weight="semibold" size="sm">Incorreta — alternativa {String.fromCharCode(65+q.c)}</text>
            {/if}
          </row>
          <text size="sm">{q.e}</text>
        </box>
      {/if}
    </box>
    {#if i!==qs.length-1}<divider color="subtle"/>{/if}
  {/each}
  {#if graded}
    <box background="surface-secondary" radius="lg" padding={3} gap={2}>
      <title size="2xl" tabularNums>{points}/8</title>
      **{Math.round(points/8*100)}% de aproveitamento**
      {points>=7?"Excelente domínio dos fundamentos.":points>=5?"Revise os conceitos em que houve erros.":"Recomenda-se revisar a seção antes de avançar."}
      <button block color="secondary" variant="outline" onClick={()=>{setAns({});setGraded(false)}}>Refazer quiz</button>
    </box>
  {:else}
    <button block disabled={Object.keys(ans).length!==8} onClick={()=>setGraded(true)}>Corrigir respostas</button>
  {/if}
</box>

**Referências técnicas:**
- <Link url="https://informacoes.anatel.gov.br/legislacao/resolucoes-internas/2157-resolucao-789" title="Anatel — Resolução nº 789/2026"/>: frequências internacionais de socorro e chamada.
- <Link url="https://www.marinha.mil.br/dpc/sites/www.marinha.mil.br.dpc/files/Plancom.pdf" title="Marinha do Brasil — Plano de Comunicações para a Segurança da Navegação"/>.
- <Link url="https://www.marinha.mil.br/com5dn/node/22" title="Marinha do Brasil — Serviço Móvel Marítimo e RENEC"/>.

<badge color="success">Seção 9.1 concluída</badge>

**Próxima seção: 9.2 — Canais e Frequências de Comunicação.**

Nela vamos estudar a organização dos canais marítimos, suas finalidades, frequências e os cuidados necessários para selecionar o canal correto em cada situação.
