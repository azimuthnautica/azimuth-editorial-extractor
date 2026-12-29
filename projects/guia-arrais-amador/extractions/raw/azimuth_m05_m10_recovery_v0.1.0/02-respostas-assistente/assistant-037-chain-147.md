<!-- message_id: e0ec04ef-55e7-4527-bc95-732674a7ada8 | node_id: e0ec04ef-55e7-4527-bc95-732674a7ada8 | chain_index: 147 -->

# 9.2 — Canais e Frequências de Comunicação

## 9.2.1. Organização dos canais marítimos VHF

O rádio VHF marítimo utiliza canais numerados para organizar as comunicações entre embarcações, estações costeiras e outros serviços autorizados.

Cada canal corresponde a uma frequência ou a um par de frequências, dependendo da modalidade de operação.

A escolha correta do canal é importante porque cada faixa possui uma finalidade específica. Utilizar um canal inadequado pode causar interferências, prejudicar comunicações de segurança ou impedir o contato com a estação desejada.

No Brasil, a utilização das frequências do serviço móvel marítimo deve respeitar a regulamentação da Agência Nacional de Telecomunicações (Anatel), as orientações da Autoridade Marítima e as condições operacionais da região. <Cite refs={["turn276148search0","turn276148search4"]}/>

## 9.2.2. Canais fundamentais para o navegante

A tabela abaixo reúne canais importantes para compreender a organização das comunicações marítimas. A finalidade efetivamente autorizada deve ser conferida na regulamentação e nas instruções aplicáveis à região.

| Canal | Frequência (MHz) | Finalidade principal |
|---|---:|---|
| 06 | 156,300 | Comunicações de segurança entre navios e operações de busca e salvamento, conforme procedimento aplicável |
| 09 | 156,450 | Canal que pode ser utilizado em serviços específicos, conforme autorização e regulamentação local |
| 13 | 156,650 | Segurança da navegação, especialmente entre navios |
| 16 | 156,800 | Socorro, urgência, segurança e chamada por voz |
| 70 | 156,525 | Chamada seletiva digital (DSC), sem conversação por voz |

<Cite refs={["turn276148search0","turn276148search34","turn276148search4"]}/>

<box border radius="lg" padding={3} gap={2}>
  <text color="secondary" size="xs" weight="medium">CANAIS QUE MERECEM MEMORIZAÇÃO</text>
  <grid columns={2} gap={2}>
    <grid-item>
      <box background="surface-secondary" radius="md" padding={3}>
        <title size="2xl" tabularNums>16</title>
        **156,800 MHz**
        <text color="secondary" size="xs">Socorro e chamada por voz</text>
      </box>
    </grid-item>
    <grid-item>
      <box background="surface-secondary" radius="md" padding={3}>
        <title size="2xl" tabularNums>70</title>
        **156,525 MHz**
        <text color="secondary" size="xs">Socorro e chamada digital DSC</text>
      </box>
    </grid-item>
    <grid-item>
      <box background="surface-secondary" radius="md" padding={3}>
        <title size="2xl" tabularNums>13</title>
        **156,650 MHz**
        <text color="secondary" size="xs">Segurança da navegação</text>
      </box>
    </grid-item>
    <grid-item>
      <box background="surface-secondary" radius="md" padding={3}>
        <title size="2xl" tabularNums>06</title>
        **156,300 MHz**
        <text color="secondary" size="xs">Segurança e coordenação SAR</text>
      </box>
    </grid-item>
  </grid>
</box>

**Atenção:** o canal 70 não é um canal de conversação. Ele é reservado à chamada seletiva digital. Não se deve selecionar esse canal para conversar com outra embarcação por voz. <Cite refs={["turn276148search0","turn276148search4"]}/>

## 9.2.3. Canais simplex e duplex

Uma distinção importante na organização dos canais marítimos é a forma como ocorre a transmissão e a recepção.

**Simplex:** as estações utilizam a mesma frequência para transmitir e receber, de maneira alternada.

**Duplex:** a transmissão e a recepção utilizam frequências diferentes, permitindo comunicação simultânea, conforme a configuração das estações.

<box gap={2}>
  <box border radius="lg" padding={3} gap={2}>
    **Comunicação simplex**
    <row align="center" justify="center" gap={2}>
      <box background="surface-secondary" padding={2} radius="md" flex="1" align="center">
        **Barco A**
        <text size="xs" color="secondary">Transmite</text>
      </box>
      <icon name="arrow-left-right" size="xl"/>
      <box background="surface-secondary" padding={2} radius="md" flex="1" align="center">
        **Barco B**
        <text size="xs" color="secondary">Recebe</text>
      </box>
    </row>
    <caption>As estações alternam entre transmissão e recepção.</caption>
  </box>
  <box border radius="lg" padding={3} gap={2}>
    **Comunicação duplex**
    <row align="center" justify="center" gap={2}>
      <box background="surface-secondary" padding={2} radius="md" flex="1" align="center">
        **Barco A**
        <text size="xs" color="secondary">Transmite em F1</text>
      </box>
      <icon name="arrow-left-right" size="xl"/>
      <box background="surface-secondary" padding={2} radius="md" flex="1" align="center">
        **Estação costeira**
        <text size="xs" color="secondary">Transmite em F2</text>
      </box>
    </row>
    <caption>As estações utilizam frequências distintas para transmitir e receber.</caption>
  </box>
</box>

Em canais duplex, o rádio marítimo seleciona automaticamente as frequências correspondentes ao canal, quando configurado para esse padrão.

O navegante não deve tentar alterar manualmente as frequências de transmissão e recepção. Deve selecionar o canal correto e utilizar o equipamento conforme suas especificações.

## 9.2.4. Frequências de transmissão e recepção

Em canais simplex, a frequência de transmissão e a de recepção são iguais.

Em canais duplex, elas são diferentes.

| Característica | Simplex | Duplex |
|---|---|---|
| Frequência de transmissão | Igual à recepção | Diferente da recepção |
| Comunicação simultânea | Não | Sim, quando as estações permitem |
| Aplicação | Comunicação direta entre embarcações | Frequentemente utilizado em comunicações com estações costeiras |
| Operação | Alternada | Simultânea |

Essa distinção é especialmente importante para compreender por que determinadas comunicações com estações costeiras podem funcionar de maneira diferente das comunicações diretas entre duas embarcações.

## 9.2.5. Canal 13 — Segurança da navegação

O Canal 13, na frequência de 156,650 MHz, é designado internacionalmente para comunicações de segurança da navegação, especialmente entre navios.

Pode ser utilizado em comunicações relacionadas à movimentação de embarcações e à segurança da navegação, observadas as regras e condições estabelecidas pela administração competente.

Exemplos de informações que podem estar relacionadas a esse tipo de comunicação:

- Avisos sobre manobras e movimentação de navios.
- Informações de tráfego em áreas de navegação movimentadas.
- Coordenação de passagem em situações específicas.
- Informações necessárias para prevenir situações de risco entre embarcações.

O Canal 13 não deve ser confundido com o Canal 16. O primeiro é destinado a comunicações de segurança da navegação; o segundo é a frequência internacional de socorro, urgência, segurança e chamada por voz. <Cite refs={["turn276148search0","turn276148search4"]}/>

## 9.2.6. Canal 06 — Comunicações de segurança

O Canal 06, na frequência de 156,300 MHz, é utilizado em comunicações de segurança entre embarcações e em operações de busca e salvamento, especialmente nas comunicações na cena de ação, conforme os procedimentos aplicáveis.

É importante compreender que ele não substitui o Canal 16 para a chamada inicial de socorro por radiotelefonia.

Em uma situação de emergência, a estação deve seguir os procedimentos de socorro apropriados, e não escolher arbitrariamente um canal de trabalho.

<Cite refs={["turn276148search39","turn276148search0"]}/>

## 9.2.7. Canal 16 — Prioridade para socorro, urgência, segurança e chamada

O Canal 16, na frequência de 156,800 MHz, é a principal referência de radiotelefonia VHF para chamadas de socorro, urgência e segurança.

Também é utilizado para estabelecer o contato inicial entre estações.

Após o contato inicial, quando não se tratar de uma comunicação prioritária, as estações devem passar para um canal de trabalho apropriado, de acordo com a finalidade da comunicação e as instruções da estação costeira.

O Canal 16 não deve ser utilizado para conversas prolongadas ou assuntos particulares.

## 9.2.8. Canal 70 — Chamada Seletiva Digital

O Canal 70, na frequência de 156,525 MHz, é destinado exclusivamente à chamada seletiva digital (DSC).

Por meio desse sistema, um equipamento compatível pode transmitir informações digitais para estabelecer chamadas e enviar alertas de socorro.

Entre as funcionalidades estão:

- Chamadas digitais individuais.
- Chamadas para grupos.
- Alertas digitais de socorro.
- Transmissão de identificação da estação, quando configurada adequadamente.

A chamada digital não substitui a comunicação por voz que poderá ser necessária para complementar a informação e coordenar o atendimento.

**Regra fundamental:** nunca utilizar o Canal 70 para conversação por voz. <Cite refs={["turn276148search0","turn276148search4"]}/>

## 9.2.9. Escuta e monitoramento dos canais

A escuta é uma parte essencial da segurança das comunicações.

A embarcação equipada com VHF deve observar as exigências de escuta previstas para sua categoria e área de navegação.

O Canal 16 é uma referência fundamental para a escuta de chamadas de socorro, urgência, segurança e chamada por voz. Quando o equipamento dispõe de DSC, também devem ser observadas as exigências aplicáveis de monitoramento do Canal 70.

O procedimento de escuta permite:

- Receber chamadas dirigidas à embarcação.
- Tomar conhecimento de situações de perigo próximas.
- Acompanhar comunicações relevantes à segurança.
- Responder a solicitações de auxílio, quando possível e apropriado.

O uso de recursos como *Dual Watch* ou *Tri Watch* depende das características do rádio. Esses recursos permitem monitorar mais de um canal, mas não dispensam o cumprimento das exigências de escuta aplicáveis.

<Cite refs={["turn276148search34","turn276148search36","turn276148search8"]}/>

## 9.2.10. Procedimento para selecionar um canal

Antes de transmitir, o operador deve:

1. Identificar a finalidade da comunicação.
2. Verificar qual canal é apropriado.
3. Escutar para confirmar se o canal está livre.
4. Selecionar o canal correto no rádio.
5. Ajustar o volume e o silenciador.
6. Transmitir a mensagem de forma clara e objetiva.
7. Confirmar que a comunicação foi compreendida.

<box border radius="lg" padding={3} gap={2}>
  **Exemplo de seleção de canal**

  <list connector="solid" marker="number" gap={2}>
    <list-item>
      **Existe uma situação de perigo?**

      Utilizar o procedimento de socorro correspondente, normalmente pelo Canal 16 por voz e, quando disponível e aplicável, pelo DSC no Canal 70.
    </list-item>
    <list-item>
      **É uma comunicação de segurança da navegação entre navios?**

      O Canal 13 é uma referência internacional para esse tipo de comunicação.
    </list-item>
    <list-item>
      **É uma comunicação na cena de uma operação de busca e salvamento?**

      O Canal 06 pode ser utilizado conforme a coordenação e os procedimentos da operação.
    </list-item>
    <list-item>
      **É uma conversa de rotina?**

      Estabelecer contato inicial pelo canal apropriado e passar para um canal de trabalho autorizado, quando necessário.
    </list-item>
  </list>
</box>

## 9.2.11. Erros comuns na utilização dos canais

1. Utilizar o Canal 16 para conversas particulares.
2. Tentar conversar por voz no Canal 70.
3. Confundir o Canal 13 com o Canal 16.
4. Transmitir sem verificar se o canal está ocupado.
5. Permanecer no canal de chamada após estabelecer uma comunicação de rotina.
6. Supor que todos os canais possuem a mesma finalidade em qualquer região.
7. Ignorar as instruções de uma estação costeira ou da coordenação de uma operação de salvamento.

## 9.2.12. Quadro-resumo para memorização

| Canal | Frequência | Associação principal |
|---|---:|---|
| 06 | 156,300 MHz | Segurança e comunicações de operações SAR |
| 13 | 156,650 MHz | Segurança da navegação entre navios |
| 16 | 156,800 MHz | Socorro, urgência, segurança e chamada por voz |
| 70 | 156,525 MHz | Chamada seletiva digital |

<text color="secondary" size="xs">SAR: Search and Rescue — Busca e Salvamento. As finalidades e condições de uso devem ser observadas conforme a regulamentação aplicável.</text>

## 9.2.13. Quiz de fixação — Canais e Frequências

{@body const qs=[{q:"Qual é a frequência do Canal 16?",a:["156,300 MHz.","156,650 MHz.","156,800 MHz.","156,525 MHz."],c:2,e:"O Canal 16 utiliza 156,800 MHz e é destinado a socorro, urgência, segurança e chamada por radiotelefonia."},{q:"Qual é a finalidade do Canal 70?",a:["Comunicação por voz entre embarcações.","Chamada seletiva digital (DSC).","Transmissão de boletins meteorológicos por voz.","Comunicação exclusiva de rotina."],c:1,e:"O Canal 70, em 156,525 MHz, é reservado à chamada seletiva digital. Não é canal de conversação por voz."},{q:"Qual canal é designado internacionalmente para segurança da navegação entre navios?",a:["Canal 13.","Canal 16.","Canal 70.","Canal 09."],c:0,e:"O Canal 13, frequência 156,650 MHz, é designado para comunicações de segurança da navegação, especialmente entre navios."},{q:"Qual é a frequência do Canal 06?",a:["156,800 MHz.","156,300 MHz.","156,525 MHz.","156,650 MHz."],c:1,e:"O Canal 06 utiliza 156,300 MHz e pode ser utilizado em comunicações de segurança e na cena de operações de busca e salvamento."},{q:"O que caracteriza um canal simplex?",a:["Utiliza sempre satélite.","Permite transmissão simultânea em frequências diferentes.","Utiliza a mesma frequência para transmissão e recepção, alternadamente.","Não permite comunicação entre embarcações."],c:2,e:"No simplex, as estações utilizam a mesma frequência e transmitem alternadamente."},{q:"O que caracteriza um canal duplex?",a:["Transmissão e recepção em frequências distintas.","Transmissão apenas por voz.","Uso exclusivo para socorro.","Ausência de frequência de recepção."],c:0,e:"No duplex, transmissão e recepção utilizam frequências diferentes."},{q:"Após uma chamada de rotina estabelecida no Canal 16, qual é a conduta adequada?",a:["Continuar toda a conversa no Canal 16.","Passar para um canal de trabalho apropriado, conforme combinado.","Mudar obrigatoriamente para o Canal 70.","Desligar o rádio."],c:1,e:"O canal de chamada deve permanecer disponível para comunicações prioritárias. A conversa de rotina deve prosseguir em canal de trabalho apropriado."},{q:"Uma embarcação precisa transmitir um alerta de socorro por DSC. Qual canal deve utilizar?",a:["Canal 06.","Canal 13.","Canal 16 por voz exclusivamente.","Canal 70."],c:3,e:"O Canal 70 é destinado à chamada seletiva digital, inclusive alertas digitais de socorro. A comunicação por voz complementar segue os procedimentos aplicáveis."}]}
{@body const [answers,setAnswers]=DIL.useState({})}
{@body const [graded,setGraded]=DIL.useState(false)}
{@body const score=qs.reduce((s,q,i)=>s+(answers[i]===String(q.c)?1:0),0)}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Avaliação da seção 9.2**
    <badge color="info">8 questões</badge>
  </row>
  <text color="secondary" size="xs">Respondidas: {Object.keys(answers).length}/8</text>
  {#each qs as q,i}
    <box gap={2}>
      **{i+1}. {q.q}**
      <radio-group direction="col" value={answers[i]??""} disabled={graded} onChange={v=>setAnswers(old=>({...old,[i]:v}))}>
        {#each q.a as a,j}
          <radio value={String(j)}>{String.fromCharCode(65+j)}) {a}</radio>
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
    <box background="surface-secondary" padding={3} radius="lg" gap={2}>
      <title size="2xl" tabularNums>{score}/8</title>
      **{Math.round(score/8*100)}% de aproveitamento**
      {score>=7?"Bom domínio dos canais fundamentais.":score>=5?"Revise as frequências e finalidades dos canais.":"Recomenda-se revisar a seção e refazer o quiz."}
      <button block color="secondary" variant="outline" onClick={()=>{setAnswers({});setGraded(false)}}>Refazer quiz</button>
    </box>
  {:else}
    <button block disabled={Object.keys(answers).length!==8} onClick={()=>setGraded(true)}>Corrigir respostas</button>
  {/if}
</box>

### Referências técnicas

- <Link url="https://informacoes.anatel.gov.br/legislacao/atos-de-requisitos-tecnicos-de-gestao-do-espectro/2024/1918-ato-883" title="Anatel — Ato nº 883/2024, requisitos técnicos de gestão do espectro"/>. <Cite refs={["turn276148search0"]}/>
- <Link url="https://informacoes.anatel.gov.br/legislacao/resolucoes-internas/2157-resolucao-789" title="Anatel — Resolução nº 789/2026"/>. <Cite refs={["turn276148search4"]}/>
- <Link url="https://www.marinha.mil.br/dpc/sites/www.marinha.mil.br.dpc/files/Plancom.pdf" title="Marinha do Brasil — Plano de Comunicações para a Segurança da Navegação"/>. <Cite refs={["turn276148search34"]}/>

<badge color="success">Seção 9.2 concluída</badge>

**Próxima seção: 9.3 — Canal 16 e Chamadas de Socorro.**

Vamos aprofundar o procedimento de chamada de emergência, a identificação da embarcação, as informações que devem ser transmitidas e as providências após o alerta.
