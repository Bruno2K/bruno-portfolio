import type { Locale } from "../i18n/config.ts";

type CaseDecision = {
  title: string;
  explanation: string;
};

type CaseDetails = {
  title: string;
  summary: string;
  introduction: string;
  problem: string;
  contribution: string;
  outcome: string;
  before: readonly string[];
  after: readonly string[];
  decisions: readonly [CaseDecision, CaseDecision, ...CaseDecision[]];
  failure: { title: string; steps: readonly string[]; boundary: string };
  evidence: string;
};

type ProfessionalCase = {
  slug: string;
  copy: Record<Locale, CaseDetails>;
};

export const professionalCases: readonly ProfessionalCase[] = [
  {
    slug: "messaging-platform",
    copy: {
      en: {
        title: "Omnichannel Messaging Platform",
        summary:
          "Rebuilt a live customer support platform so teams could route conversations and report on queues, active sessions, and completed work.",
        introduction:
          "Support teams were already using the platform when the rebuild began, and our team had access to only part of the legacy code. An incoming message needed to reach the right conversation. The operations team also needed to see what was waiting and what had happened after a conversation closed.",
        problem:
          "Cassandra made it hard to query across the queue, active sessions, and completed conversations for operational dashboards.",
        contribution:
          "I was responsible for the technical rebuild, with support from a junior engineer. I restructured the Node.js backend, rewrote the existing Java router in Python, and selected MariaDB for the new version.",
        outcome:
          "The rebuilt platform went on to serve more operations and supported reporting on queue activity, wait time, handling time, and abandonment.",
        before: [
          "A tightly coupled Node.js backend handled the core support workflow alongside an existing Java routing component.",
          "The Cassandra storage model made it difficult to bring together records from different stages of a conversation in one report.",
        ],
        after: [
          "When a message starts a new conversation, it enters the support queue.",
          "When a message arrives during an active session, the routing logic sends it to the existing conversation.",
          "Operational queries in MariaDB can follow conversations from the queue through active handling to completion.",
        ],
        decisions: [
          {
            title: "Keep the existing routing boundary",
            explanation:
              "I rewrote the Java router in Python and kept it separate as I restructured the Node.js backend. Folding the routing rules into the core would have placed them alongside the rest of the support workflow. Keeping that boundary gave session routing a defined place in the rebuild.",
          },
          {
            title: "Use a relational model for operational reporting",
            explanation:
              "Keeping Cassandra would have meant designing additional query paths around the reports the old model made difficult. I chose MariaDB so reporting could relate queue entries, active sessions, and completed conversations in SQL. That fit dashboards that needed to follow the same work across stages.",
          },
        ],
        failure: {
          title: "A support channel stops receiving",
          steps: [
            "A customer’s first message starts a conversation and enters the queue. A second message arrives while an agent is handling it and goes to the same conversation.",
            "The channel stops receiving messages. The team can still consult the messages the platform already captured.",
          ],
          boundary:
            "Persistence preserves the captured conversation. It cannot recover new messages sent to the unavailable channel that never reached the platform.",
        },
        evidence:
          "The flow and example describe the routing and reporting design. Use across more operations and the resulting reporting capabilities are historical observations. The implementation and operational records are private, so readers cannot independently verify those outcomes from this portfolio.",
      },
      "pt-br": {
        title: "Plataforma de Mensageria Omnichannel",
        summary:
          "Reconstruí uma plataforma de atendimento em uso para encaminhar conversas e gerar relatórios sobre filas, atendimentos em curso e conversas encerradas.",
        introduction:
          "As equipes de atendimento já usavam a plataforma quando a reconstrução começou, e nossa equipe tinha acesso a apenas parte do código legado. Cada mensagem precisava chegar à conversa certa. A operação também precisava enxergar o que estava na fila e consultar o que aconteceu depois que um atendimento terminou.",
        problem:
          "O modelo de dados no Cassandra dificultava cruzar registros da fila, das sessões ativas e dos atendimentos encerrados para montar painéis operacionais.",
        contribution:
          "Assumi a responsabilidade técnica pela reconstrução, com o apoio de um desenvolvedor júnior. Reestruturei o backend em Node.js, reescrevi em Python o componente de roteamento que já existia em Java e escolhi MariaDB para a nova versão.",
        outcome:
          "A plataforma reconstruída passou a atender mais operações e permitiu gerar relatórios sobre filas, tempo de espera, tempo de atendimento e abandono.",
        before: [
          "Um backend em Node.js com forte acoplamento concentrava o fluxo de atendimento. O roteamento já tinha um componente próprio em Java.",
          "O modelo de armazenamento no Cassandra dificultava reunir, em um mesmo relatório, os registros das diferentes etapas de uma conversa.",
        ],
        after: [
          "Quando uma mensagem inicia uma conversa, ela entra na fila de atendimento.",
          "Quando uma mensagem chega durante uma sessão ativa, o roteamento encaminha a mensagem para a conversa em andamento.",
          "As consultas operacionais no MariaDB acompanham a conversa desde a fila, passando pelo atendimento, até o encerramento.",
        ],
        decisions: [
          {
            title: "Manter o roteamento como componente separado",
            explanation:
              "Reescrevi o componente Java em Python e o mantive separado ao reestruturar o backend em Node.js. Incorporar as regras de roteamento ao núcleo concentraria ali também as decisões sobre o destino das mensagens. Mantê-las em um componente próprio deu a essa responsabilidade um lugar definido na reconstrução.",
          },
          {
            title: "Adotar um modelo relacional para os relatórios",
            explanation:
              "Manter o Cassandra exigiria criar caminhos de consulta específicos para os relatórios que o modelo anterior dificultava. Escolhi MariaDB para relacionar em SQL os registros de fila, as sessões ativas e as conversas encerradas. Assim, os painéis podiam acompanhar o mesmo atendimento ao longo dessas etapas.",
          },
        ],
        failure: {
          title: "Um canal de atendimento deixa de receber mensagens",
          steps: [
            "A primeira mensagem de um cliente abre uma conversa e entra na fila. A segunda chega enquanto um atendente está com a sessão ativa e segue para a mesma conversa.",
            "O canal deixa de receber mensagens. A equipe ainda consegue consultar as mensagens que a plataforma já registrou.",
          ],
          boundary:
            "A persistência preserva o histórico capturado. Ela não recupera novas mensagens enviadas ao canal indisponível que nunca chegaram à plataforma.",
        },
        evidence:
          "O fluxo e o exemplo descrevem o desenho do roteamento e dos relatórios. O uso em mais operações e os recursos de relatório são resultados observados na época. A implementação e os registros operacionais são privados, por isso esses resultados não podem ser verificados de forma independente pelo portfólio.",
      },
    },
  },
  {
    slug: "feedback-automation",
    copy: {
      en: {
        title: "Customer Satisfaction Survey Automation",
        summary:
          "Built a Python pipeline that replaced semi-manual survey processing and could resume work from recorded progress.",
        introduction:
          "A semi-manual survey workflow sometimes sent the same survey again. Automating the schedule alone would leave the team with the same question after an interruption: which sends had already happened, and which work was still pending?",
        problem:
          "File intake, dispatch, and follow-up needed a shared record of progress that survived a restart.",
        contribution:
          "I designed and built the modular Python pipeline and its schedulers from scratch, from file ingestion and dispatch through follow-ups, analysis, and export.",
        outcome:
          "The pipeline replaced the semi-manual workflow and was reused across operations.",
        before: [
          "The operation prepared and tracked surveys with a mix of manual steps and automation.",
          "Running the workflow again could repeat a send.",
        ],
        after: [
          "At ingestion, the pipeline records the identity of each input batch and its status, such as seen, invalid, or processed.",
          "Scheduled stages check the stored progress before dispatch and follow-up. Stages can pick up unfinished work and skip sends already recorded.",
          "The pipeline analyzes survey results and exports the output.",
        ],
        decisions: [
          {
            title: "Store progress in the database",
            explanation:
              "A scheduler can remember progress in memory only while its process is alive. I stored batch identity and stage progress in the database so a later run could look up where that batch had stopped.",
          },
          {
            title: "Record progress by stage instead of marking the whole batch done",
            explanation:
              "A single completion flag would leave a partial run ambiguous. With stage-level progress, a scheduled job can distinguish an invalid input from pending work and skip a recorded send while allowing the remaining stages to proceed.",
          },
        ],
        failure: {
          title: "A restarted job sees the same batch again",
          steps: [
            "A job reads the batch after a restart and sees that its campaign was already recorded as sent. It skips that dispatch.",
            "A batch marked invalid stays out of dispatch. A batch with a valid input and an unfinished stage can be picked up from its recorded progress.",
          ],
          boundary:
            "The check prevents repeats for sends already recorded. If a dispatch succeeds just before a failure and the send record was never written, the check alone cannot rule out a duplicate.",
        },
        evidence:
          "The flow explains what the stored state can tell a restarted job. The example illustrates the design. Replacement and reuse are historical observations. The implementation and operational records are private, so readers cannot independently verify those outcomes from this portfolio.",
      },
      "pt-br": {
        title: "Automação de Pesquisas de Satisfação",
        summary:
          "Criei um pipeline em Python que substituiu o fluxo semimanual de pesquisas e permitiu retomar o processamento a partir do progresso registrado.",
        introduction:
          "O fluxo semimanual de pesquisas de satisfação às vezes disparava a mesma pesquisa de novo. Automatizar só o agendamento deixaria a equipe com a mesma dúvida depois de uma interrupção: quais disparos já aconteceram e o que ainda ficou pendente?",
        problem:
          "A entrada de arquivos, o disparo e o acompanhamento precisavam consultar um registro de progresso que sobrevivesse a reinicializações.",
        contribution:
          "Projetei e implementei do zero o pipeline modular em Python e o agendamento das rotinas, da leitura dos arquivos e do disparo até o acompanhamento, a análise e a exportação.",
        outcome:
          "O pipeline substituiu o fluxo semimanual e foi reutilizado em outras operações.",
        before: [
          "A operação preparava e acompanhava as pesquisas combinando etapas manuais e automatizadas.",
          "Executar o fluxo de novo podia repetir um disparo.",
        ],
        after: [
          "Na entrada, o pipeline registra a identidade de cada lote e seu estado, como recebido, inválido ou processado.",
          "As rotinas agendadas consultam o progresso registrado antes do disparo e do acompanhamento. Assim, podem retomar etapas pendentes e pular disparos já registrados.",
          "O pipeline analisa as respostas e exporta os resultados.",
        ],
        decisions: [
          {
            title: "Persistir o progresso no banco de dados",
            explanation:
              "O agendador só consegue manter o progresso em memória enquanto o processo está ativo. Registrei no banco a identidade do lote e o progresso por etapa para que uma execução posterior pudesse identificar onde o processamento havia parado.",
          },
          {
            title: "Registrar o progresso por etapa",
            explanation:
              "Uma única marca de conclusão deixaria em aberto o que aconteceu numa execução parcial. Com o progresso por etapa, a rotina consegue distinguir uma entrada inválida de trabalho pendente e pular um disparo já registrado enquanto dá sequência às demais etapas.",
          },
        ],
        failure: {
          title: "Após reiniciar, a rotina encontra o mesmo lote",
          steps: [
            "A rotina lê o lote depois de reiniciar e encontra a campanha registrada como enviada. Ela pula esse disparo.",
            "Um lote marcado como inválido fica fora do disparo. Quando a entrada é válida e há uma etapa pendente, a rotina pode retomar o lote a partir do progresso registrado.",
          ],
          boundary:
            "A consulta evita repetir disparos já registrados. Se o envio acontecer pouco antes de uma falha e seu registro não chegar a ser gravado, essa consulta por si só não impede um disparo duplicado.",
        },
        evidence:
          "O fluxo explica o que a rotina consegue determinar pelo estado registrado ao reiniciar. O exemplo ilustra o desenho. A substituição do fluxo e o reaproveitamento são observações da época. A implementação e os registros operacionais são privados, por isso esses resultados não podem ser verificados de forma independente pelo portfólio.",
      },
    },
  },
  {
    slug: "manufacturing-operations",
    copy: {
      en: {
        title: "Manufacturing Operations Platform",
        summary:
          "Worked across APIs, relational data models, and the operations dashboard to connect product engineering, costing, and production orders in a modular monolith.",
        introduction:
          "Measurements and pilot samples are part of the engineering work captured in a product’s technical sheet. The platform connects that product information with costing and production orders. When an operator opens an order to review a revision, the application has to resolve the right order before it can show the right revision.",
        problem:
          "Older and newer modules coexist in the same application. Changes to order and revision handling had to preserve established business rules across module boundaries.",
        contribution:
          "I worked hands-on across the APIs, relational data models, and operations dashboard, carrying changes through those layers as the application evolved.",
        outcome:
          "In a synthetic before-and-after check, the revised lookup returned the intended revision over HTTP. A database check confirmed that the revision belonged to the intended order.",
        before: [
          "An operator opens a production order from the dashboard and requests its revision.",
          "In the synthetic example, the lookup uses the order number the operator sees as the internal order ID. It finds a revision linked to a different order.",
        ],
        after: [
          "The operator opens the same order by its visible order number.",
          "The API resolves that number to the intended order and uses the internal ID to load its revision.",
          "The dashboard receives the revision for the order the operator selected.",
        ],
        decisions: [
          {
            title: "Keep changes within the modular monolith",
            explanation:
              "Older and newer modules could coexist while changes were delivered one workflow at a time. Each slice could be checked against the business rules the connected modules already relied on.",
          },
          {
            title: "Separate the order number from the internal ID",
            explanation:
              "The order number identifies the order in the operator’s workflow. The internal ID identifies the database row that revisions reference. Resolving the order number at the API boundary gives the revision query the key its relationship expects.",
          },
        ],
        failure: {
          title: "An order number matches another order’s internal ID",
          steps: [
            "Create two synthetic orders with distinct revisions. Give the first order a visible number equal to the second order’s internal ID.",
            "Request the first order’s revision over HTTP. With the two identifiers treated as interchangeable, the response contains the second order’s revision. Check the revision’s order relationship in the database to confirm the mismatch.",
            "Repeat the request after separating the identifiers in the lookup. Check that the HTTP response contains the first order’s revision and that the database links it to the first order’s internal ID.",
          ],
          boundary:
            "This check establishes which order the revision lookup resolves in the synthetic scenario. Production behavior and business impact are outside its scope.",
        },
        evidence:
          "A standalone reproduction compares the before-and-after HTTP responses with the revision’s order relationship in a relational database. The reproduction uses synthetic records.",
      },
      "pt-br": {
        title: "Plataforma de Operações Industriais",
        summary:
          "Atuei nas APIs, nos modelos relacionais e no painel operacional de um monólito modular que conecta engenharia de produto, custos e ordens de produção.",
        introduction:
          "Medidas e amostras piloto fazem parte do trabalho de engenharia registrado na ficha técnica do produto. A plataforma conecta essas informações à apuração de custos e às ordens de produção. Quando alguém abre uma ordem para consultar uma revisão, o sistema precisa localizar a ordem certa para exibir a revisão correspondente.",
        problem:
          "Módulos mais antigos e mais novos convivem na mesma aplicação. Alterações na consulta de ordens e revisões precisavam preservar as regras de negócio já usadas pelos módulos envolvidos.",
        contribution:
          "Trabalhei diretamente nas APIs, nos modelos relacionais e no painel operacional, implementando mudanças de ponta a ponta nessas camadas conforme a aplicação evoluía.",
        outcome:
          "Na comparação com dados sintéticos, a consulta revisada retornou por HTTP a revisão esperada. A conferência no banco confirmou que ela pertencia à ordem selecionada.",
        before: [
          "Uma pessoa da operação abre uma ordem de produção no painel e solicita a revisão.",
          "No exemplo sintético, a consulta usa o número da ordem exibido no painel como se fosse seu identificador interno. Ela encontra uma revisão vinculada a outra ordem.",
        ],
        after: [
          "A pessoa abre a mesma ordem pelo número exibido no painel.",
          "A API localiza a ordem por esse número e usa o identificador interno para buscar a revisão.",
          "O painel recebe a revisão da ordem selecionada.",
        ],
        decisions: [
          {
            title: "Evoluir os fluxos dentro do monólito modular",
            explanation:
              "A convivência entre módulos antigos e novos permitia entregar as mudanças em etapas, um fluxo por vez. Assim, cada entrega podia ser conferida com as regras de negócio que os módulos envolvidos já usavam.",
          },
          {
            title: "Distinguir o número da ordem do identificador interno",
            explanation:
              "O número identifica a ordem no fluxo da operação. O identificador interno aponta para o registro no banco ao qual as revisões estão vinculadas. Resolver o número na API permite usar na consulta a chave prevista nesse relacionamento.",
          },
        ],
        failure: {
          title: "O número de uma ordem coincide com o identificador interno de outra",
          steps: [
            "Crie duas ordens sintéticas, cada uma com sua própria revisão. Use como número da primeira ordem o identificador interno da segunda.",
            "Solicite por HTTP a revisão da primeira ordem. Com os identificadores tratados como equivalentes, a resposta traz a revisão da segunda. Confira o vínculo da revisão no banco para confirmar a divergência.",
            "Repita a solicitação após distinguir os identificadores na consulta. Confira se a resposta HTTP traz a revisão da primeira ordem e se o banco vincula essa revisão ao identificador interno da primeira ordem.",
          ],
          boundary:
            "A verificação confirma qual ordem a consulta resolve no cenário sintético. Comportamento em produção e impacto no negócio estão fora do escopo.",
        },
        evidence:
          "Uma reprodução isolada com dados sintéticos compara as respostas HTTP de antes e depois com o vínculo entre revisão e ordem em um banco relacional.",
      },
    },
  },
  {
    slug: "legal-document-ai",
    copy: {
      en: {
        title: "AI-Assisted Legal Document Review",
        summary:
          "Helped guide a scheduled document pipeline that gave legal staff structured fields and short summaries for preliminary review.",
        introduction:
          "Legal staff needed a quick way to tell what had changed in newly collected documents. Some facts appeared in predictable fields. Others were buried in several pages of text, where recognizing the words was only the first step.",
        problem:
          "Optical character recognition (OCR) and fixed extraction rules worked for regular fields. A concise update about a change in the body of a document called for a different approach.",
        contribution:
          "As a technical manager, I set and reviewed the architectural direction with the tech lead. I supported code reviews and advised on the use of AI and on production issues. The engineering team implemented and operated the pipeline.",
        outcome:
          "Legal staff used the pipeline in production for preliminary review, reducing the amount of routine manual reading they had to do.",
        before: [
          "Scheduled jobs collected documents for processing.",
          "OCR made scanned text available to deterministic rules, which were useful for extracting fields with a predictable format.",
          "Identifying what mattered in more varied text still required someone to read it.",
        ],
        after: [
          "The scheduled pipeline delivered structured fields and used a language model to summarize changes in less predictable text.",
          "Operations staff wrote their own summaries for selected documents and compared them with the generated updates.",
          "The team adjusted the model instructions and context when the comparisons surfaced omissions. The process later moved to less intensive review with monitoring.",
        ],
        decisions: [
          {
            title: "Use the language model where the text varies",
            explanation:
              "Fixed rules give predictable results for fields with known formats. Extending them to cover every way a document can describe a change would mean maintaining rules for many forms of prose. A language model could handle that variation, with the trade-off that a fluent summary could still omit the detail that mattered.",
          },
          {
            title: "Compare the substance of the summaries",
            explanation:
              "A short update can sound plausible and still miss the point. Comparing it with an independently written summary gave the team a concrete way to spot omissions in the selected documents and decide what to clarify in the model instructions or context.",
          },
        ],
        failure: {
          title: "A summary omits a rescheduled date",
          steps: [
            "Imagine a multi-page document whose main change is a date being moved. A reviewer identifies the revised date in the original and includes it in a short manual summary.",
            "The generated summary mentions the rescheduling in passing or leaves it out. The comparison checks whether the new date comes through clearly enough for someone scanning the update.",
          ],
          boundary:
            "This example tests whether the update preserves the specific change a reviewer would need to act on.",
        },
        evidence:
          "The sample comparisons guided revisions to the summaries. They did not measure how much reading the pipeline saved or establish accuracy across all documents.",
      },
      "pt-br": {
        title: "Análise de Documentos Jurídicos com IA",
        summary:
          "Ajudei a definir a arquitetura de um pipeline agendado que entregava campos estruturados e resumos curtos para a análise preliminar da equipe jurídica.",
        introduction:
          "A equipe jurídica precisava identificar rapidamente o que havia mudado nos documentos coletados. Algumas informações apareciam em campos previsíveis. Outras ficavam no meio de várias páginas, onde reconhecer as palavras era só o começo.",
        problem:
          "O reconhecimento óptico de caracteres (OCR) e as regras fixas de extração funcionavam para campos regulares. Resumir uma alteração no corpo de um documento exigia outra abordagem.",
        contribution:
          "Na gestão técnica, defini as linhas gerais da arquitetura e revisei as decisões com a liderança técnica. Apoiei revisões de código e orientei a equipe sobre o uso de IA e questões de produção. A equipe de engenharia implementou e operou o pipeline.",
        outcome:
          "A equipe jurídica passou a usar o pipeline em produção na análise preliminar, o que reduziu a leitura manual de rotina.",
        before: [
          "Rotinas agendadas coletavam os documentos para processamento.",
          "O OCR disponibilizava o texto digitalizado para regras determinísticas, úteis para extrair campos com formato previsível.",
          "Identificar o que importava em trechos mais variados ainda exigia leitura manual.",
        ],
        after: [
          "O pipeline agendado entregava campos estruturados e usava um modelo de linguagem para resumir alterações em trechos menos previsíveis.",
          "A equipe de operações preparava seus próprios resumos para documentos selecionados e os comparava com os resumos gerados.",
          "Quando a comparação revelava omissões, a equipe ajustava as instruções e o contexto do modelo. Depois, passou a fazer uma revisão menos intensiva, com monitoramento.",
        ],
        decisions: [
          {
            title: "Usar o modelo de linguagem onde o texto varia",
            explanation:
              "Regras fixas dão resultados previsíveis para campos de formato conhecido. Estender essas regras a toda maneira de descrever uma alteração exigiria manter regras para muitas formas de escrever a mesma coisa. O modelo de linguagem lidava com essa variação, mas um resumo bem escrito ainda podia omitir o detalhe mais importante.",
          },
          {
            title: "Comparar o conteúdo dos resumos",
            explanation:
              "Um resumo curto pode parecer plausível mesmo quando deixa escapar o ponto principal. Compará-lo com um resumo escrito de forma independente ajudou a equipe a identificar omissões nos documentos selecionados e a decidir o que esclarecer nas instruções ou no contexto do modelo.",
          },
        ],
        failure: {
          title: "O resumo omite a nova data",
          steps: [
            "Imagine um documento de várias páginas cuja principal alteração é a mudança de uma data. Quem revisa identifica a nova data no original e a inclui em um resumo manual.",
            "O resumo gerado menciona a alteração de passagem ou a omite. A comparação verifica se a nova data está clara para quem precisa ler a atualização rapidamente.",
          ],
          boundary:
            "O exemplo verifica se a atualização preserva a informação específica de que a pessoa precisa para agir.",
        },
        evidence:
          "As comparações por amostragem orientaram os ajustes nos resumos. Elas não mediram a redução da leitura manual nem estabeleceram a precisão em todo o conjunto de documentos.",
      },
    },
  },
  {
    slug: "realtime-operations",
    copy: {
      en: {
        title: "Real-Time Field Dispatch",
        summary:
          "Defined the architecture for field dispatch around persisted request states and real-time location and status updates.",
        introduction:
          "The product gave the requester, the field operator on mobile, and the operations team on a web dashboard different views of the same request. Each needed to know how far the work had progressed. A position on the map could show where someone was while leaving the assignment itself unresolved.",
        problem:
          "Dispatch needed to reach staff already on shift, on duty, and available. The system also needed a record of who accepted the work and how it progressed after acceptance.",
        contribution:
          "I made the main architecture decisions and planned the work with the tech lead. I took part in technical reviews and advised the squad as it implemented the system.",
        outcome:
          "The mobile app reached the app stores. Day-to-day adoption fell short of what the team had intended.",
        before: [
          "When a requester opens a request, their location gives the operator a place to go.",
          "The request stays in an awaiting-acceptance state while eligible operators receive it. Seeing the location gives an operator context for accepting the work.",
        ],
        after: [
          "One operator accepts the request. The workflow records the assignment and distinguishes travel to the location from work that has started.",
          "After work starts, the request can enter an awaiting-completion state. The dashboard receives status and location changes as the work progresses.",
        ],
        decisions: [
          {
            title: "Persist the request state and its assignment",
            explanation:
              "A map update answers where someone is. Dispatch also has to answer who took responsibility and which step the request has reached. The relational model kept the assignment and work state available to the backend independently of the incoming location updates.",
          },
          {
            title: "Use real-time events to keep the dashboard current",
            explanation:
              "The Node.js and TypeScript backend and web dashboard used real-time events to carry location and status changes. Polling would make the time before an update appeared depend on the polling interval. Events let the dashboard react as updates arrived, while the persisted request gave it a state to read independently of the event stream.",
          },
        ],
        failure: {
          title: "A visible pin makes an unassigned request look covered",
          steps: [
            "Suppose an eligible operator can see the requester’s position. Until somebody accepts, operations still sees the request as awaiting acceptance.",
            "The operator accepts and starts traveling. Operations can now see who is assigned and that work has yet to start.",
          ],
          boundary:
            "This example illustrates the states an operations user can distinguish. It does not establish how the system handled simultaneous acceptances, interrupted connections, or background location updates.",
        },
        evidence:
          "The store release and limited adoption describe how far the rollout went. This case provides no measurements of update latency, availability, or field performance.",
      },
      "pt-br": {
        title: "Operações de Campo em Tempo Real",
        summary:
          "Defini a arquitetura da distribuição de chamados em campo com estados persistidos e atualizações de localização e andamento em tempo real.",
        introduction:
          "O produto oferecia visões diferentes do mesmo chamado para quem solicitava o serviço, para quem atendia em campo pelo celular e para quem acompanhava a operação pelo painel web. Cada pessoa precisava saber em que etapa o trabalho estava. Um ponto no mapa podia mostrar a localização mesmo com a atribuição do chamado ainda em aberto.",
        problem:
          "Os chamados precisavam chegar a profissionais em turno, em serviço e disponíveis. O sistema também precisava registrar quem assumiu o chamado e como o atendimento avançou depois do aceite.",
        contribution:
          "Tomei as principais decisões de arquitetura e planejei o trabalho com a liderança técnica. Participei das revisões e orientei a equipe de desenvolvimento durante a implementação.",
        outcome:
          "O aplicativo foi publicado nas lojas. O uso no dia a dia ficou abaixo do que a equipe esperava.",
        before: [
          "Quando alguém abre um chamado, a localização da pessoa solicitante indica onde o atendimento precisa acontecer.",
          "Enquanto os profissionais elegíveis recebem o chamado, ele fica aguardando aceite. Quem vê a localização tem mais contexto para decidir se assume o trabalho.",
        ],
        after: [
          "Um profissional aceita o chamado. O fluxo registra a atribuição e distingue o deslocamento do atendimento já iniciado.",
          "Após o início do atendimento, o chamado pode passar a aguardar conclusão. O painel recebe atualizações de estado e localização ao longo do atendimento.",
        ],
        decisions: [
          {
            title: "Persistir o estado e a atribuição do chamado",
            explanation:
              "Uma atualização no mapa mostra onde alguém está. A operação também precisa saber quem assumiu o chamado e em que etapa ele está. O modelo relacional mantinha a atribuição e o estado do trabalho disponíveis para o backend independentemente das atualizações de localização.",
          },
          {
            title: "Atualizar o painel com eventos em tempo real",
            explanation:
              "O backend em Node.js e TypeScript e o painel web usavam eventos para transmitir mudanças de localização e de estado. Com consultas periódicas, a demora para exibir uma mudança dependeria do intervalo entre consultas. Os eventos permitiam atualizar o painel à medida que chegavam, e o chamado persistido dava ao painel um estado que podia consultar independentemente desse fluxo.",
          },
        ],
        failure: {
          title: "O chamado aparece no mapa antes de alguém assumir",
          steps: [
            "Imagine que um profissional elegível já veja a posição de quem abriu o chamado. Até alguém aceitar, a operação ainda vê o chamado como aguardando aceite.",
            "O profissional aceita e começa a se deslocar. A operação já consegue ver quem assumiu o chamado e que o atendimento ainda está por começar.",
          ],
          boundary:
            "O exemplo mostra os estados que a operação consegue distinguir. Ele não demonstra como o sistema lidava com aceites simultâneos, interrupções de conexão ou atualizações de localização em segundo plano.",
        },
        evidence:
          "A publicação e a adoção limitada mostram até onde a implantação avançou. O caso não apresenta medições de tempo de atualização, disponibilidade ou desempenho em campo.",
      },
    },
  },
  {
    slug: "mvp-scope-leadership",
    copy: {
      en: {
        title: "Technical Leadership and MVP Scope",
        summary:
          "Set technical direction for a member app whose store release exposed a gap between shipping an MVP and agreeing on what counted as delivery.",
        introduction:
          "A member product brought together a community, courses with progress tracking, and commerce. Each area gave the team a different idea of what the first release could do. The harder engineering question was which parts genuinely needed to work together for a member to get value from the first version.",
        problem:
          "Stakeholders kept changing what they expected from the MVP, and no single person owned the final acceptance decision. The team could plan the build, but the target it was building toward kept moving.",
        contribution:
          "I set technical direction, worked with the tech lead on delivery planning, and mediated competing requests as I tried to stabilize the release scope. The squad built the product.",
        outcome:
          "The squad shipped an MVP to the app stores. It was not accepted as the final delivery, and adoption did not follow.",
        before: [
          "Community, course progress, and commerce each brought their own requirements to the first release.",
          "As stakeholders revisited which capabilities were essential, the scope changed without a single decision-maker who could settle what would count as accepted.",
        ],
        after: [
          "The team released a version of the app to the stores.",
          "Publication completed a release step. Acceptance of the delivered scope remained unresolved.",
        ],
        decisions: [
          {
            title: "Start with a single journey and agree on who can accept it",
            explanation:
              "In a similar project, I would agree up front on a decision-maker and one end-to-end journey with written acceptance criteria. For example, a member can open a course, complete a lesson, and return to see the saved progress. I'd defer incentives that depend on other parts of the product until that core journey was accepted.",
          },
          {
            title: "Give release and acceptance separate criteria",
            explanation:
              "I would track approval to release the app and acceptance by the customer as separate milestones. The first would cover readiness to publish. For the second, the agreed decision-maker would review the working journey against the written criteria. This would give release planning a clear way to surface scope changes before the team absorbed them into the build.",
          },
        ],
        failure: {
          title: "Lesson progress becomes a condition for a reward",
          steps: [
            "Imagine the initial scope calls for a member to complete a lesson and see that progress on their next visit. Completion has meaning within the course.",
            "Now suppose completing that lesson also unlocks a reward. The team must define when commerce sees completion, whether repeating the lesson can trigger another reward, and what happens if the completion is corrected.",
          ],
          boundary:
            "This is an example of the integration cost a scope change can introduce. It does not describe a reward feature the team shipped.",
        },
        evidence:
          "The store release and the lack of final acceptance are observed outcomes. They do not establish why adoption failed to follow. The proposed acceptance criteria and sequencing are retrospective changes whose effects were never tested on this project.",
      },
      "pt-br": {
        title: "Liderança Técnica e Escopo do MVP",
        summary:
          "Defini a direção técnica de um aplicativo para membros cuja publicação evidenciou a diferença entre lançar um MVP e chegar a um acordo sobre a entrega.",
        introduction:
          "Um produto para membros reunia comunidade, cursos com acompanhamento do progresso e comércio. Cada área trazia uma visão diferente do que a primeira versão poderia oferecer. A questão de engenharia era definir quais partes precisavam funcionar juntas para que a primeira versão já fosse útil a quem a usasse.",
        problem:
          "As pessoas envolvidas mudavam o que esperavam do MVP, e ninguém tinha a palavra final sobre o aceite. A equipe conseguia planejar a implementação, mas o escopo que orientava esse trabalho continuava mudando.",
        contribution:
          "Defini a direção técnica, planejei a entrega com a liderança técnica e mediei pedidos com prioridades diferentes para tentar estabilizar o escopo. A equipe de desenvolvimento implementou o produto.",
        outcome:
          "A equipe publicou um MVP nas lojas de aplicativos. A versão não foi aceita como entrega final, e a adoção não aconteceu.",
        before: [
          "Comunidade, progresso nos cursos e comércio traziam requisitos próprios para a primeira versão.",
          "À medida que as pessoas envolvidas reviam quais recursos eram essenciais, o escopo mudava sem que alguém pudesse decidir o que seria suficiente para o aceite.",
        ],
        after: [
          "A equipe publicou uma versão do aplicativo nas lojas.",
          "A publicação concluiu uma etapa do lançamento. O aceite do escopo entregue continuou em aberto.",
        ],
        decisions: [
          {
            title: "Começar com uma jornada e definir quem pode aceitá-la",
            explanation:
              "Em um projeto semelhante, eu combinaria desde o início quem decide o aceite e definiria uma jornada de ponta a ponta com critérios por escrito. Por exemplo, a pessoa consegue abrir um curso, concluir uma aula e voltar para consultar o progresso salvo. Eu adiaria os incentivos que dependem de outras áreas do produto até o aceite dessa jornada central.",
          },
          {
            title: "Definir critérios próprios para publicação e aceite",
            explanation:
              "Eu trataria a aprovação para publicar o aplicativo e o aceite pelo cliente como marcos distintos. O primeiro confirmaria que a versão está pronta para publicação. No segundo, a pessoa responsável pelo aceite conferiria a jornada em funcionamento com base nos critérios escritos. Assim, o planejamento deixaria explícitas as mudanças de escopo antes que a equipe as incorporasse à implementação.",
          },
        ],
        failure: {
          title: "Concluir uma aula vira condição para receber uma recompensa",
          steps: [
            "Imagine que o escopo inicial permita a um membro concluir uma aula e ver seu progresso na próxima visita. A conclusão tem significado dentro do curso.",
            "Agora imagine que concluir a aula também libere uma recompensa. A equipe precisa definir quando o módulo de comércio recebe essa informação, se repetir a aula libera outra recompensa e o que acontece se o registro de conclusão for corrigido.",
          ],
          boundary:
            "O exemplo ilustra o custo de integração que uma mudança de escopo pode trazer. Ele não descreve um recurso de recompensas que tenha sido entregue.",
        },
        evidence:
          "A publicação nas lojas e a falta de aceite final são resultados observados. Eles não explicam por que a adoção não aconteceu. Os critérios e a ordem de entrega propostos são reflexões posteriores, cujos efeitos não foram testados neste projeto.",
      },
    },
  },
];

const homepageCaseSlugs = [
  "messaging-platform",
  "feedback-automation",
  "manufacturing-operations",
];

export const homepageProfessionalCases = professionalCases.filter(({ slug }) =>
  homepageCaseSlugs.includes(slug),
);
