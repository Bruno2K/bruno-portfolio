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
];
