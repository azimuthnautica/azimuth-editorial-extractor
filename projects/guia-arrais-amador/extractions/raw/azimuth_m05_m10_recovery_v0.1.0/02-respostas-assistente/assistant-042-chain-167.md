<!-- message_id: 9591a086-2c50-4569-bf45-21c9881f2edd | node_id: 9591a086-2c50-4569-bf45-21c9881f2edd | chain_index: 167 -->

# 9.7 — Equipamentos de Comunicação e Sinalização

## 9.7.1. Introdução

Uma embarcação segura não depende de um único equipamento de comunicação. O comandante precisa dispor de meios para transmitir mensagens, receber informações, informar sua posição e solicitar auxílio em situações de emergência.

Os equipamentos de comunicação e sinalização cumprem funções diferentes:

- **Comunicação:** permitem conversar com outras embarcações e estações costeiras.
- **Alerta de socorro:** transmitem automaticamente ou manualmente sinais de emergência.
- **Localização:** ajudam as equipes de busca e salvamento a encontrar a embarcação ou seus ocupantes.
- **Identificação:** permitem reconhecer embarcações e estações.
- **Sinalização:** tornam a embarcação ou as pessoas mais visíveis durante uma emergência.

Neste capítulo, vamos estudar os principais equipamentos e compreender suas funções, limitações e aplicações.

**Uma distinção importante:** os equipamentos exigidos para navios sujeitos à Convenção SOLAS e ao GMDSS não devem ser automaticamente tratados como obrigatórios para todas as embarcações de esporte e recreio. A dotação exigida depende do porte, da classificação, da atividade e da área de navegação, conforme as normas brasileiras aplicáveis.

## 9.7.2. Rádio VHF marítimo fixo

<AsyncImage query="marine fixed VHF DSC radio installed boat helm display microphone" aspectRatio="16:9" width="100%"/>

O rádio VHF fixo é um dos principais equipamentos de comunicação de uma embarcação.

Ele permite estabelecer contato por radiotelefonia com outras embarcações e estações costeiras dentro de seu alcance de comunicação.

Suas funções incluem:

- Comunicação de rotina.
- Chamadas de socorro e urgência.
- Recepção de mensagens de segurança.
- Comunicação com estações costeiras.
- Comunicação entre embarcações.

### Principais componentes

| Componente | Função |
|---|---|
| Transceptor | Transmite e recebe sinais de rádio |
| Microfone | Capta a voz do operador |
| Alto-falante | Reproduz o áudio recebido |
| Antena | Irradia e recebe os sinais de rádio |
| Seletor de canais | Permite escolher o canal de operação |
| Controle de volume | Ajusta o áudio recebido |
| Squelch | Reduz o ruído de fundo quando não há sinal suficiente |
| PTT | Botão que ativa a transmissão |

### Cuidados com a instalação

A eficiência do VHF depende de uma instalação adequada.

- Instalar a antena em posição elevada e desobstruída.
- Utilizar antena compatível com a faixa marítima.
- Verificar cabos, conectores e aterramento, conforme o projeto.
- Proteger o equipamento contra umidade e corrosão.
- Manter a alimentação elétrica em boas condições.
- Realizar testes de funcionamento de maneira apropriada, sem interferir em canais de socorro.

O rádio fixo costuma oferecer maior potência de transmissão e melhor desempenho de antena do que um equipamento portátil, mas isso não significa que tenha alcance ilimitado.

## 9.7.3. Rádio VHF portátil

<AsyncImage query="handheld waterproof marine VHF radio floating orange emergency boat" aspectRatio="16:9" width="100%"/>

O VHF portátil é um equipamento compacto, alimentado por bateria, que permite realizar comunicações sem depender diretamente da instalação elétrica principal da embarcação.

Pode ser utilizado:
- Como equipamento complementar ao rádio fixo.
- Durante manobras de atracação e desatracação.
- Em embarcações de apoio.
- Em situações de abandono, quando adequado para essa finalidade.
- Como alternativa de comunicação em caso de falha do equipamento principal.

### VHF fixo versus portátil

| Característica | VHF fixo | VHF portátil |
|---|---|---|
| Alimentação | Sistema elétrico da embarcação | Bateria própria |
| Antena | Externa, normalmente elevada | Integrada ao equipamento |
| Potência | Geralmente superior | Geralmente inferior |
| Alcance | Normalmente maior | Normalmente menor |
| Mobilidade | Instalado em posição fixa | Pode ser transportado |
| Autonomia | Depende da alimentação de bordo | Depende da bateria |

### Cuidados com o portátil

- Manter a bateria carregada.
- Verificar periodicamente o estado da bateria.
- Proteger o equipamento contra impactos e corrosão.
- Utilizar acessórios compatíveis.
- Conhecer os canais e procedimentos de emergência.
- Manter o equipamento acessível.

Um rádio portátil guardado em um compartimento trancado, com bateria descarregada, não representa uma alternativa operacional confiável.

## 9.7.4. Chamada Seletiva Digital — DSC

<AsyncImage query="marine VHF radio digital selective calling DSC distress button display" aspectRatio="16:9" width="100%"/>

O DSC (*Digital Selective Calling*) é um sistema de chamada digital utilizado no Serviço Móvel Marítimo e integrado ao GMDSS.

Em vez de depender exclusivamente de uma chamada por voz, o sistema permite transmitir mensagens digitais de chamada e alerta.

Entre suas funções estão:

- Transmitir alertas digitais de socorro.
- Identificar a estação transmissora.
- Chamar uma estação específica.
- Realizar chamadas destinadas a grupos de estações.
- Transmitir determinadas informações de segurança e urgência.

No VHF marítimo, o DSC utiliza o Canal 70, frequência de 156,525 MHz.

**O Canal 70 não deve ser utilizado para conversação por voz.**

### Como funciona o botão DISTRESS?

Em equipamentos compatíveis, o botão DISTRESS permite iniciar uma chamada digital de socorro.

<AsyncImage query="marine VHF DSC red distress button protective cover close up" aspectRatio="16:9" width="100%"/>

O procedimento geral é:

1. Abrir a proteção do botão, quando existente.
2. Pressionar e manter o botão pelo período indicado pelo fabricante.
3. O equipamento transmite o alerta digital de socorro.
4. Se houver conexão com um receptor GNSS, o alerta poderá incluir a posição da embarcação.
5. Após a transmissão, seguir o procedimento de radiotelefonia no Canal 16, quando possível, para explicar a natureza do perigo.

O procedimento exato depende do modelo e do manual do equipamento.

<box background="surface" border radius="lg" padding={3} gap={2}>
  <row align="center" gap={2}>
    <icon name="alert-triangle" color="danger" size="lg"/>
    **Atenção ao botão DISTRESS**
  </row>
  Nunca pressione o botão apenas para experimentar ou demonstrar seu funcionamento.

  Um alerta falso pode mobilizar recursos de busca e salvamento e comprometer operações reais. Os testes devem seguir o procedimento de teste autorizado pelo fabricante e pelas regras aplicáveis.
</box>

## 9.7.5. MMSI — Identidade do Serviço Móvel Marítimo

O MMSI (*Maritime Mobile Service Identity*) é um número de identificação utilizado nas comunicações marítimas digitais.

Ele permite identificar estações de embarcações, estações costeiras e determinados grupos de estações.

O MMSI é composto por **nove algarismos**.

Sua função é permitir que equipamentos compatíveis, como rádios VHF com DSC, identifiquem digitalmente a estação envolvida na comunicação.

### Exemplo ilustrativo

<box border radius="lg" padding={3} gap={2}>
  <text color="secondary" weight="medium" textAlign="center" size="xs">IDENTIDADE MARÍTIMA FICTÍCIA</text>
  <title size="2xl" tabularNums textAlign="center">710123456</title>
  <text color="secondary" textAlign="center" size="xs">Número meramente ilustrativo. Não utilizar em equipamentos reais.</text>
</box>

O MMSI deve ser obtido e cadastrado conforme os procedimentos da Anatel. Quando utilizado em equipamentos de socorro e segurança, deve corresponder corretamente à identidade da estação.

Um erro no cadastro pode comprometer a identificação e o encaminhamento de uma chamada digital de emergência. <Cite refs={["turn259292search6","turn259292search8"]}/>

## 9.7.6. EPIRB — Radiobaliza Indicadora de Posição de Emergência

<AsyncImage query="406 MHz marine EPIRB emergency position indicating radio beacon orange float free bracket" aspectRatio="16:9" width="100%"/>

A EPIRB (*Emergency Position-Indicating Radio Beacon*) é uma radiobaliza destinada a transmitir um alerta de socorro por meio de satélites do sistema internacional Cospas-Sarsat.

Sua finalidade é permitir que um alerta de emergência seja recebido e encaminhado às autoridades de busca e salvamento.

Diferentemente do rádio VHF, a EPIRB não depende de uma estação costeira estar dentro do alcance direto da embarcação.

### Como funciona?

Em termos gerais:

1. A EPIRB é ativada manualmente ou automaticamente, conforme seu modelo e instalação.
2. O equipamento transmite um sinal digital de socorro na faixa de 406 MHz.
3. Os satélites do sistema Cospas-Sarsat recebem o sinal.
4. O sistema processa o alerta e encaminha os dados ao centro de controle competente.
5. As autoridades de busca e salvamento recebem as informações para avaliação e providências.

<AsyncImage query="Cospas Sarsat satellite EPIRB emergency beacon search and rescue infographic diagram" aspectRatio="16:9" width="100%"/>

### Características importantes

- Transmite alerta na faixa de 406 MHz.
- Possui identificação própria.
- Pode incluir informação de posição quando equipada com recursos de localização.
- Alguns modelos possuem sinal de localização adicional em 121,5 MHz, utilizado por meios de busca próximos.
- Pode possuir mecanismo de liberação automática em caso de naufrágio, dependendo do modelo e da instalação.

A frequência de 121,5 MHz não deve ser confundida com a frequência principal de alerta por satélite. O sistema Cospas-Sarsat deixou de processar alertas de socorro em 121,5 MHz em 2009. <Cite refs={["turn259292search0","turn259292search2"]}/>

### Cuidados com a EPIRB

- Instalar em local acessível e conforme as instruções do fabricante.
- Verificar a validade da bateria.
- Conferir o estado físico do equipamento.
- Manter os dados de identificação atualizados.
- Conhecer o procedimento de ativação.
- Não ativar sem uma situação real de perigo, salvo testes autorizados.

**A EPIRB não substitui o rádio VHF.** Os equipamentos desempenham funções complementares: o VHF permite comunicação por voz, enquanto a EPIRB transmite um alerta de socorro por satélite.

## 9.7.7. SART — Transponder de Busca e Salvamento

<AsyncImage query="marine radar SART search and rescue transponder orange cylindrical survival craft device" aspectRatio="16:9" width="100%"/>

O SART (*Search and Rescue Radar Transponder*) é um equipamento utilizado para auxiliar a localização de embarcações de sobrevivência e pessoas em situações de abandono.

O modelo tradicional de radar SART opera na faixa de 9 GHz, respondendo aos sinais de radar de embarcações ou aeronaves de busca.

Quando recebe o sinal de um radar compatível, o equipamento transmite respostas que aparecem na tela do radar como uma sequência característica de ecos.

Essas respostas ajudam a equipe de busca a identificar a direção e a posição aproximada do equipamento.

### Características

- É utilizado em operações de busca e salvamento.
- Pode ser transportado para uma embarcação de sobrevivência.
- Precisa ser ativado conforme o procedimento do fabricante.
- Depende de um radar compatível para produzir a resposta característica.
- Não deve ser confundido com uma EPIRB.

<AsyncImage query="marine radar screen SART distinctive line of dots arcs search and rescue" aspectRatio="16:9" width="100%"/>

A localização do SART deve ser planejada de modo que o equipamento fique acessível e possa ser utilizado adequadamente durante uma emergência.

## 9.7.8. AIS-SART — Transmissor AIS de Busca e Salvamento

<AsyncImage query="AIS SART automatic identification system search rescue transmitter orange pole survival craft" aspectRatio="16:9" width="100%"/>

O AIS-SART é uma alternativa tecnológica ao SART tradicional.

Em vez de responder aos pulsos de um radar, transmite mensagens de identificação e localização por meio do sistema AIS.

Essas transmissões podem ser recebidas por equipamentos AIS compatíveis instalados em embarcações ou aeronaves de busca.

As frequências utilizadas são:

| Canal | Frequência |
|---|---:|
| AIS 1 | 161,975 MHz |
| AIS 2 | 162,025 MHz |

<Cite refs={["turn259292search7","turn259292search44"]}/>

### Diferença entre SART e AIS-SART

| Característica | SART tradicional | AIS-SART |
|---|---|---|
| Tecnologia | Resposta a radar | Transmissão AIS |
| Faixa principal | 9 GHz | VHF AIS |
| Equipamento receptor | Radar compatível | Receptor AIS compatível |
| Finalidade | Auxiliar localização | Auxiliar localização |
| Uso | Busca e salvamento | Busca e salvamento |

Os dois equipamentos têm a mesma finalidade geral, mas utilizam tecnologias diferentes. A compatibilidade do equipamento receptor é fundamental.

## 9.7.9. AIS — Sistema de Identificação Automática

<AsyncImage query="marine AIS automatic identification system vessel traffic display chartplotter screen" aspectRatio="16:9" width="100%"/>

O AIS (*Automatic Identification System*) é um sistema que permite a troca automática de informações entre embarcações e, conforme a infraestrutura, estações em terra.

Entre as informações transmitidas podem estar:

- Identificação da embarcação.
- Posição geográfica.
- Rumo sobre o fundo.
- Velocidade sobre o fundo.
- Estado de navegação.
- Outras informações estáticas e dinâmicas, conforme a classe e configuração do equipamento.

O AIS facilita a identificação de embarcações e contribui para a percepção do tráfego marítimo.

### AIS Classe A e Classe B

| Característica | Classe A | Classe B |
|---|---|---|
| Aplicação típica | Navios sujeitos a requisitos específicos | Embarcações menores e de recreio, entre outras |
| Taxa de transmissão | Geralmente mais elevada | Geralmente menor |
| Prioridade operacional | Maior | Menor |
| Aplicação | Tráfego comercial e profissional | Embarcações que utilizam AIS voluntariamente ou conforme exigência |

A obrigatoriedade de AIS depende da categoria da embarcação, atividade e normas aplicáveis. Não se deve afirmar que toda embarcação de esporte e recreio precisa possuir AIS.

<box background="surface" radius="lg" padding={3} gap={2}>
  **Limitação importante do AIS**

  O AIS não é um sistema infalível de prevenção de colisões.

  - Nem todas as embarcações transmitem AIS.
  - Um equipamento pode estar desligado ou apresentar falhas.
  - As informações transmitidas podem estar incorretas.
  - O alcance depende das condições de propagação e instalação.

  O AIS complementa, mas não substitui a vigilância visual, auditiva, o radar e as regras do RIPEAM.
</box>

## 9.7.10. GPS/GNSS — Sistemas de posicionamento por satélite

<AsyncImage query="marine GPS chartplotter navigation display boat helm showing nautical chart position" aspectRatio="16:9" width="100%"/>

O GNSS (*Global Navigation Satellite System*) é a denominação geral dos sistemas globais de navegação por satélite.

O GPS é um dos sistemas que compõem esse conjunto.

Esses sistemas permitem determinar a posição geográfica da embarcação e fornecer informações utilizadas na navegação.

Entre suas funções estão:
- Latitude e longitude.
- Velocidade sobre o fundo.
- Rumo sobre o fundo.
- Marcação de pontos de referência.
- Planejamento de rotas.
- Registro de trajetos.

### GPS e comunicação marítima

O GPS não é, por si só, um equipamento de comunicação.

Ele fornece informações de posicionamento que podem ser utilizadas por outros equipamentos, como:

- Rádio VHF com DSC.
- EPIRB com receptor GNSS integrado.
- Equipamentos AIS.
- Sistemas de navegação e cartas eletrônicas.

Um rádio VHF com DSC conectado corretamente a um receptor GNSS pode transmitir a posição da embarcação no alerta digital de socorro.

**Atenção:** se a posição não estiver disponível ou atualizada, o alerta poderá não conter coordenadas precisas. Por isso, o comandante deve conhecer sua posição e saber informá-la manualmente.

## 9.7.11. Comunicação por satélite

<AsyncImage query="marine satellite communication terminal antenna dome on recreational yacht" aspectRatio="16:9" width="100%"/>

Os sistemas de comunicação por satélite permitem estabelecer contato além do alcance habitual do VHF.

Podem ser utilizados para:
- Comunicação por voz.
- Envio de mensagens.
- Transmissão de dados.
- Compartilhamento de posição.
- Comunicação em áreas oceânicas.
- Envio de alertas de emergência, quando o serviço e o equipamento oferecem essa funcionalidade.

Entre as soluções disponíveis existem telefones satelitais, terminais marítimos e comunicadores pessoais.

### VHF versus comunicação por satélite

| Característica | VHF marítimo | Satélite |
|---|---|---|
| Alcance | Predominantemente linha de visada | Cobertura definida pela rede de satélites |
| Comunicação local | Muito adequada | Possível, mas geralmente mais complexa |
| Comunicação oceânica | Limitada sem outras estações ou sistemas | Adequada com serviço compatível |
| Dependência | Antena, propagação e estações ao alcance | Terminal, cobertura e assinatura/serviço |
| Emergência | VHF/DSC e comunicação direta | Depende da funcionalidade de alerta do serviço |

Não confunda um comunicador satelital comum com uma EPIRB certificada. A possibilidade de enviar uma mensagem de emergência não significa que o equipamento esteja integrado ao sistema Cospas-Sarsat.

## 9.7.12. Comparação geral dos equipamentos

A tabela a seguir reúne os principais recursos estudados nesta seção.

| Equipamento | Função principal | Meio de operação |
|---|---|---|
| VHF fixo | Comunicação por voz | Rádio VHF |
| VHF portátil | Comunicação móvel por voz | Rádio VHF |
| VHF com DSC | Chamada digital e voz | VHF/DSC |
| MMSI | Identificação digital | Identificador numérico |
| EPIRB | Alerta de socorro | Satélite, 406 MHz |
| SART | Localização em busca e salvamento | Radar, 9 GHz |
| AIS-SART | Localização em busca e salvamento | AIS/VHF |
| AIS | Identificação e acompanhamento do tráfego | VHF/AIS |
| GPS/GNSS | Posicionamento | Satélites de navegação |
| Terminal satelital | Comunicação a longa distância | Satélite |

## 9.7.13. Dotação de equipamentos: o que é obrigatório?

A presença de um equipamento a bordo não significa automaticamente que ele seja obrigatório para todas as embarcações.

As exigências variam conforme a classificação da embarcação, porte, atividade e área de navegação.

No Brasil, é necessário consultar as Normas da Autoridade Marítima aplicáveis e as regras de homologação, registro e licenciamento da Anatel.

A Anatel publicou orientação específica sobre o registro de equipamentos de radiocomunicação de embarcações de médio e grande porte no sistema Mosaico, esclarecendo também situações em que embarcações pequenas de navegação interior não estão sujeitas à mesma exigência. <Cite refs={["turn259292search8","turn259292search2"]}/>

Para navios sujeitos à Convenção SOLAS, o GMDSS possui requisitos próprios de equipamentos, como VHF com DSC, EPIRB e dispositivos de localização para busca e salvamento. Esses requisitos não devem ser generalizados para todas as embarcações de lazer. <Cite refs={["turn259292search44","turn259292search3"]}/>

**Recomendação operacional:** antes de adquirir ou instalar um equipamento, confirme sua homologação, compatibilidade, registro e exigência para a categoria e área de navegação da embarcação.

## 9.7.14. Erros comuns no uso dos equipamentos

| Erro | Consequência |
|---|---|
| Confundir EPIRB com GPS | Esperar que um equipamento de posicionamento transmita um alerta de socorro |
| Pressionar o botão DISTRESS para testar | Gerar um alerta falso de emergência |
| Utilizar um MMSI incorreto | Comprometer a identificação digital |
| Manter o VHF portátil descarregado | Perder uma alternativa de comunicação |
| Confundir SART com EPIRB | Utilizar incorretamente os recursos de localização |
| Acreditar que AIS substitui vigilância | Aumentar o risco de colisão |
| Instalar a antena VHF incorretamente | Reduzir o alcance e a confiabilidade |
| Não atualizar os dados de identificação | Prejudicar a resposta a um alerta de emergência |

## 9.7.15. Quadro-resumo

<box border radius="lg" padding={3} gap={3}>
  <title size="lg">Equipamentos de comunicação e sinalização</title>
  <list gap={2} marker="number">
    <list-item>**VHF fixo:** comunicação principal por radiotelefonia.</list-item>
    <list-item>**VHF portátil:** alternativa móvel e complementar.</list-item>
    <list-item>**DSC:** chamada digital, incluindo alertas de socorro.</list-item>
    <list-item>**MMSI:** identificação numérica da estação marítima.</list-item>
    <list-item>**EPIRB:** alerta de emergência transmitido por satélite em 406 MHz.</list-item>
    <list-item>**SART:** localização por radar durante operações de busca.</list-item>
    <list-item>**AIS-SART:** localização utilizando transmissões AIS.</list-item>
    <list-item>**AIS:** identificação e acompanhamento do tráfego marítimo.</list-item>
    <list-item>**GPS/GNSS:** determinação da posição geográfica.</list-item>
    <list-item>**Satélite:** comunicação além do alcance habitual do VHF.</list-item>
  </list>
  <divider color="subtle"/>
  **Princípio fundamental:** nenhum equipamento isolado substitui a preparação da tripulação, o planejamento da navegação e a capacidade de tomar decisões em uma emergência.
</box>

## 9.7.16. Quiz de fixação

{@body const questions = [
{q:"Qual é a principal função do rádio VHF marítimo fixo?",a:["Determinar a profundidade","Estabelecer comunicações por rádio com embarcações e estações costeiras","Transmitir exclusivamente sinais de satélite","Substituir o GPS"],c:1,e:"O VHF fixo é um dos principais equipamentos de radiocomunicação da embarcação."},
{q:"Qual é a principal vantagem de um VHF portátil?",a:["Alcance sempre superior ao fixo","Funcionamento sem qualquer bateria","Mobilidade e alimentação independente do sistema elétrico principal","Substituir todos os equipamentos de socorro"],c:2,e:"O VHF portátil pode ser transportado e funciona com sua própria bateria."},
{q:"Qual é a frequência do Canal 70, destinado ao DSC?",a:["156,800 MHz","156,525 MHz","161,975 MHz","162,025 MHz"],c:1,e:"O Canal 70 utiliza 156,525 MHz e é destinado à chamada seletiva digital, sem conversação por voz."},
{q:"O que significa MMSI?",a:["Identidade do Serviço Móvel Marítimo","Sistema Meteorológico de Segurança Internacional","Indicador de Velocidade Marítima","Equipamento de Identificação por Radar"],c:0,e:"MMSI é a identidade numérica de nove algarismos utilizada para identificar estações no Serviço Móvel Marítimo."},
{q:"Qual é a principal função de uma EPIRB?",a:["Transmitir conversas de rotina","Determinar a profundidade","Transmitir alerta de socorro por satélite","Substituir a bússola"],c:2,e:"A EPIRB transmite alertas de socorro na faixa de 406 MHz para o sistema Cospas-Sarsat."},
{q:"Qual é a frequência principal de alerta por satélite da EPIRB?",a:["156,800 MHz","406 MHz","121,5 MHz","9 GHz"],c:1,e:"A faixa de 406 MHz é utilizada pelas radiobalizas de emergência por satélite. A frequência de 121,5 MHz não é mais processada pelo Cospas-Sarsat para alertas de socorro."},
{q:"Qual é a função de um SART tradicional?",a:["Transmitir mensagens de texto","Fornecer previsão meteorológica","Responder a sinais de radar para auxiliar a localização","Transmitir identificação AIS"],c:2,e:"O SART tradicional responde aos sinais de radar compatíveis, auxiliando as equipes de busca."},
{q:"Qual é a diferença entre SART e AIS-SART?",a:["Não existe diferença","O SART tradicional responde ao radar e o AIS-SART transmite sinais AIS","O AIS-SART utiliza exclusivamente satélites","O SART tradicional funciona apenas por voz"],c:1,e:"Os equipamentos têm finalidade semelhante, mas tecnologias diferentes: radar no SART tradicional e AIS no AIS-SART."},
{q:"Qual é a principal função do AIS?",a:["Substituir o RIPEAM","Transmitir automaticamente informações de identificação e navegação","Enviar alertas EPIRB por satélite","Medir a profundidade do mar"],c:1,e:"O AIS troca informações de identificação e movimento entre embarcações e estações compatíveis."},
{q:"O GPS/GNSS é um equipamento de comunicação?",a:["Sim, sempre transmite mensagens de voz","Sim, substitui o VHF","Não, sua função principal é fornecer posicionamento","Sim, é equivalente a uma EPIRB"],c:2,e:"O GPS/GNSS determina posição. Outros equipamentos podem utilizar essa informação para transmitir alertas ou mensagens."},
{q:"Uma embarcação possui AIS. Isso significa que pode dispensar a vigilância visual?",a:["Sim, porque o AIS detecta todos os obstáculos","Sim, quando o radar está desligado","Não, o AIS complementa e não substitui a vigilância","Sim, desde que esteja em águas abrigadas"],c:2,e:"O AIS não detecta todas as embarcações ou obstáculos e não substitui a vigilância nem as regras do RIPEAM."},
{q:"Os requisitos de equipamentos do GMDSS/SOLAS devem ser aplicados automaticamente a todas as embarcações de recreio?",a:["Sim, sem exceção","Não, as exigências dependem da categoria, porte, atividade e área de navegação","Sim, apenas para embarcações pequenas","Não, porque equipamentos de comunicação são sempre opcionais"],c:1,e:"As exigências da SOLAS/GMDSS aplicam-se a navios dentro de seu escopo. As embarcações de esporte e recreio seguem as normas brasileiras específicas."}
]}
{@body const [answers,setAnswers] = DIL.useState({})}
{@body const [graded,setGraded] = DIL.useState(false)}
{@body const score = questions.reduce((n,q,i)=>n+(answers[i]===String(q.c)?1:0),0)}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Avaliação — Seção 9.7**
    <badge color="info">{Object.keys(answers).length}/{questions.length} respondidas</badge>
  </row>
  <box background="surface-tertiary" height="6px" radius="full" clip>
    <box background="surface-inverted" height="6px" radius="full" width={`${Object.keys(answers).length/questions.length*100}%`}/>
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
              <text color="success" weight="semibold" size="sm">Correto</text>
            {:else}
              <icon name="x-circle" color="danger"/>
              <text color="danger" weight="semibold" size="sm">Incorreto — resposta: {String.fromCharCode(65+q.c)}</text>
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
      **{score>=11?"Excelente domínio dos equipamentos.":score>=9?"Bom resultado. Revise as respostas incorretas.":"É necessário revisar os equipamentos e suas funções."}**
      <text color="secondary" size="sm">Aproveitamento: {Math.round(score/questions.length*100)}%</text>
      <button block variant="outline" onClick={()=>{setAnswers({});setGraded(false)}}>Refazer avaliação</button>
    </box>
  {:else}
    <button block disabled={Object.keys(answers).length!==questions.length} onClick={()=>setGraded(true)}>Corrigir avaliação</button>
  {/if}
</box>

## Referências técnicas

- **Marinha do Brasil — GMDSS / SALVAMAR:** estrutura do Sistema Global de Socorro e Segurança Marítima e equipamentos empregados. <Cite refs={["turn259292search3","turn259292search45"]}/>
- **Anatel — Identificação do Serviço Móvel Marítimo:** definição e utilização do MMSI. <Cite refs={["turn259292search6"]}/>
- **Anatel — Ato nº 883/2024 e alterações pelo Ato nº 5018/2026:** frequências marítimas, EPIRB e AIS-SART. <Cite refs={["turn259292search2","turn259292search7"]}/>
- **Anatel — Registro de equipamentos do Serviço Móvel Marítimo:** orientações sobre registro no sistema Mosaico. <Cite refs={["turn259292search8"]}/>
- **IMO — Resolução MSC.496(105):** requisitos de equipamentos GMDSS no âmbito da Convenção SOLAS. <Cite refs={["turn259292search44"]}/>

---

<badge color="success">Seção 9.7 concluída</badge>

Com esta seção, a sequência didática provisória do Módulo 9 chega ao seu último conteúdo previsto.

O próximo passo editorial é preparar a **9.8 — Revisão Geral: Comunicações Náuticas**, reunindo VHF, canais, chamadas de socorro, fraseologia, estações costeiras e equipamentos, com checklist operacional e avaliação final integrada.

*Observação editorial:* o sumário original do módulo ainda precisa ser confrontado com esta sequência provisória antes do fechamento definitivo do e-book.
