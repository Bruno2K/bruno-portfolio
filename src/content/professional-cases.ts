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
  flowLabels?: { title: string; before: string; after: string };
  decisions: readonly [CaseDecision, ...CaseDecision[]];
  retrospective?: readonly [CaseDecision, ...CaseDecision[]];
  failure: { heading?: string; title: string; steps: readonly string[]; boundary: string };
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
          "I led the hands-on rebuild of a live support platform with partial access to legacy code and support from a junior engineer. I chose MariaDB to simplify reporting and rewrote the separate router in Python. Support operators and their administrators used a dashboard to track queues, service levels, abandonment, and handling time.",
        introduction:
          "Support teams were already using the platform when the rebuild began. We had access to only part of the existing code, so I had to understand how conversations moved from the queue to an agent while working from an incomplete view of the system.",
        problem:
          "The legacy database had performance problems, and the Cassandra data model made it difficult to query across queue entries, open sessions, and completed conversations.",
        contribution:
          "I was the primary engineer on the rebuild, with support from a junior engineer. I restructured the Node.js backend, kept Socket.IO for live updates, chose MariaDB for persistence and reporting, and rewrote the Java routing process in Python.",
        outcome:
          "Support operators and their administrators used a dashboard showing queue activity, service levels, abandonment, and handling time. When a support number was replaced, they could still see conversation history the platform had already captured.",
        before: [
          "A tightly coupled Node.js backend handled the support workflow. A separate Java process handled routing.",
          "Reporting had to bring together records that the legacy Cassandra model stored for different stages of a conversation.",
        ],
        after: [
          "The Python router handled queue entry, identified open sessions, and assigned work to agents.",
          "The Node.js backend persisted events, session state, and conversation history independently of the messaging channel. Socket.IO continued to deliver live updates.",
          "MariaDB let the team query queue, session, and conversation records together for the dashboard.",
        ],
        decisions: [
          {
            title: "Use MariaDB for relational reporting",
            explanation:
              "Keeping Cassandra would have required designing additional query paths for the reports. I chose MariaDB after database performance problems in the legacy system. This let us use SQL to relate records from different stages of the same conversation.",
          },
          {
            title: "Replace the Java router and keep its boundary",
            explanation:
              "I rewrote the routing process in Python. Its job was to decide whether a message should enter the queue or join an open session and how work should reach an agent. The Node.js backend retained responsibility for persisting the conversation.",
          },
        ],
        failure: {
          heading: "Support number replacement",
          title: "What operators could still see",
          steps: [
            "The team replaced the blocked number. Operators could still open the conversation history already stored by the platform.",
            "Users had to contact support again using the replacement number.",
          ],
          boundary:
            "The stored history covered messages the platform had received. Later messages sent to the blocked number never reached the platform and could not be recovered.",
        },
        evidence:
          "The dashboard use and number replacement are observations from production. The number replacement describes continuity within the rebuilt platform. The cutover between the legacy and rebuilt systems, including data validation, is outside the documented scope of this case.",
      },
      "pt-br": {
        title: "Plataforma de Mensageria Omnichannel",
        summary:
          "Liderei e implementei a reconstrução de uma plataforma de atendimento em uso, com acesso parcial ao código legado e apoio de um desenvolvedor júnior. Escolhi MariaDB para facilitar os relatórios e reescrevi em Python o roteador separado. Atendentes e administradores usaram um painel para acompanhar filas, nível de serviço, abandono e tempo de atendimento.",
        introduction:
          "As equipes de atendimento já usavam a plataforma quando a reconstrução começou. Tínhamos acesso a apenas parte do código. Precisei entender como as conversas passavam da fila para os atendentes a partir de uma visão incompleta do sistema.",
        problem:
          "O banco legado apresentava problemas de desempenho, e o modelo de dados no Cassandra dificultava cruzar registros da fila, das sessões abertas e dos atendimentos encerrados.",
        contribution:
          "Fui o principal responsável pela implementação, com apoio de um desenvolvedor júnior. Reestruturei o backend em Node.js, mantive Socket.IO para atualizações em tempo real, escolhi MariaDB para persistência e relatórios e reescrevi em Python o processo de roteamento antes em Java.",
        outcome:
          "Atendentes e administradores usaram um painel com indicadores de fila, nível de serviço, abandono e tempo de atendimento. Quando um número de atendimento foi substituído, continuaram a consultar o histórico de conversas já capturado pela plataforma.",
        before: [
          "Um backend em Node.js com forte acoplamento concentrava o fluxo de atendimento. Um processo separado em Java fazia o roteamento.",
          "Os relatórios precisavam reunir registros que o modelo legado no Cassandra armazenava para etapas diferentes de um atendimento.",
        ],
        after: [
          "O roteador em Python cuidava da entrada na fila, identificava sessões abertas e atribuía atendimentos aos agentes.",
          "O backend em Node.js persistia eventos, estado das sessões e histórico de conversas independentemente do canal. Socket.IO continuou a entregar atualizações em tempo real.",
          "O MariaDB permitiu consultar juntos os registros da fila, das sessões e dos atendimentos para alimentar o painel.",
        ],
        decisions: [
          {
            title: "Usar MariaDB para relatórios relacionais",
            explanation:
              "Manter o Cassandra exigiria criar caminhos de consulta adicionais para os relatórios. Escolhi MariaDB depois dos problemas de desempenho no banco legado. Assim, pudemos relacionar em SQL os registros das diferentes etapas de um mesmo atendimento.",
          },
          {
            title: "Substituir o roteador Java e manter o componente separado",
            explanation:
              "Reescrevi o processo de roteamento em Python. Ele decidia se uma mensagem entrava na fila ou seguia para uma sessão aberta e como o atendimento chegava ao agente. A persistência da conversa continuou sob responsabilidade do backend em Node.js.",
          },
        ],
        failure: {
          heading: "Substituição de número de atendimento",
          title: "O que os atendentes ainda podiam consultar",
          steps: [
            "A equipe substituiu o número bloqueado. Os atendentes ainda conseguiam abrir o histórico de conversas já armazenado pela plataforma.",
            "Os usuários precisaram entrar em contato novamente pelo novo número.",
          ],
          boundary:
            "O histórico armazenado incluía as mensagens recebidas pela plataforma. As mensagens posteriores enviadas ao número bloqueado não chegaram à plataforma e não puderam ser recuperadas.",
        },
        evidence:
          "O uso do painel e a troca de número foram observados em produção. A troca de número descreve a continuidade dentro da plataforma já reconstruída. A transição entre o legado e a nova arquitetura, incluindo a validação de dados, está fora do escopo documentado deste estudo.",
      },
    },
  },
  {
    slug: "feedback-automation",
    copy: {
      en: {
        title: "Customer Satisfaction Survey Automation",
        summary:
          "Starting in 2019, I built a Python workflow to pick up survey lists over SFTP, dispatch surveys mainly by SMS, follow up weekly, and deliver NPS reports. Multiple divisions of the same client reused the modules.",
        introduction:
          "Previously, the team received a list and triggered survey links in a manual or semi-manual process. I designed and implemented an automated workflow while moving into engineering management in 2019.",
        problem:
          "Scheduled jobs needed a way to know which files and stages had finished, which work could be resumed, and which files to exclude after validation.",
        contribution:
          "I built the Python scheduler and modules for SFTP intake, file tracking, ingestion, survey dispatch, follow-up, and report delivery. The scheduler cataloged each file key and processing state in the database.",
        outcome:
          "The workflow replaced the team's manual or semi-manual handling of survey lists and link dispatch. Multiple divisions of the same client used the same modules. An interrupted job could resume from the last consistent state recorded for that file.",
        before: [
          "The team received a list and triggered the survey links manually or with partial automation.",
          "Running the workflow again could repeat a send.",
        ],
        after: [
          "The scheduler monitors an inbound SFTP location, records each file's key and state in the database, ingests valid files, and triggers survey sends, mainly by SMS.",
          "A weekly job follows up on surveys without responses.",
          "A periodic job generates a CSV with Net Promoter Score (NPS) analysis and delivers it to a separate outbound SFTP location.",
        ],
        decisions: [
          {
            title: "Persist identity and progress for each file",
            explanation:
              "The scheduler records the file key and progress in the database so a restarted job can look up the last consistent state for that file.",
          },
          {
            title: "Track progress by stage",
            explanation:
              "Stage-level records let a later run skip invalid files and sends already recorded as complete while picking up unfinished work on valid input.",
          },
        ],
        failure: {
          title: "A restarted job sees the same file again",
          steps: [
            "An invalid file stays out of dispatch. For a valid file, the job reads the last consistent state recorded for it and resumes the unfinished stages.",
            "If the job finds a send already recorded as complete, it skips that send.",
          ],
          boundary:
            "If the external send succeeds before the job saves that success locally and the job is interrupted, a retry can still send a duplicate.",
        },
        evidence:
          "Replacement of the semi-manual workflow and module reuse were observed in operation. The restart example illustrates what the recorded state can establish. Source code and operational records are private.",
      },
      "pt-br": {
        title: "Automação de Pesquisas de Satisfação",
        summary:
          "A partir de 2019, construí um fluxo em Python para receber listas por SFTP, enviar pesquisas principalmente por SMS, fazer lembretes semanais e entregar relatórios de NPS. Várias divisões do mesmo cliente reutilizaram os módulos.",
        introduction:
          "Antes, a equipe recebia uma lista e disparava os links de pesquisa em um processo manual ou semimanual. Projetei e implementei um fluxo automatizado durante minha transição para a gestão de engenharia em 2019.",
        problem:
          "As rotinas agendadas precisavam identificar quais arquivos e etapas já tinham sido concluídos, quais tarefas podiam ser retomadas e quais arquivos deveriam ficar fora do envio após a validação.",
        contribution:
          "Construí o agendador em Python e os módulos de recebimento por SFTP, controle de arquivos, leitura dos dados, disparo, lembretes e entrega de relatórios. O agendador catalogava no banco a chave e o estado de processamento de cada arquivo.",
        outcome:
          "O fluxo substituiu o processo manual ou semimanual de receber listas e disparar links. Várias divisões do mesmo cliente usaram os mesmos módulos. Após uma interrupção, a rotina podia retomar o processamento a partir do último estado consistente registrado para o arquivo.",
        before: [
          "A equipe recebia uma lista e disparava os links de pesquisa manualmente ou com automação parcial.",
          "Executar novamente o fluxo podia repetir um disparo.",
        ],
        after: [
          "O agendador monitora um local de entrada via SFTP, registra no banco a chave e o estado de cada arquivo, processa os arquivos válidos e dispara as pesquisas, principalmente por SMS.",
          "Uma rotina semanal envia lembretes para as pesquisas sem resposta.",
          "Uma rotina periódica gera um CSV com a análise de Net Promoter Score (NPS) e o entrega em outro local via SFTP, dedicado à saída.",
        ],
        decisions: [
          {
            title: "Persistir a identidade e o progresso de cada arquivo",
            explanation:
              "O agendador registra no banco a chave do arquivo e seu progresso. Após reiniciar, a rotina consegue consultar o último estado consistente salvo para aquele arquivo.",
          },
          {
            title: "Registrar o progresso por etapa",
            explanation:
              "Os registros por etapa permitem que uma execução posterior pule arquivos inválidos e disparos já registrados como concluídos e retome as etapas pendentes dos arquivos válidos.",
          },
        ],
        failure: {
          title: "Após reiniciar, a rotina encontra o mesmo arquivo",
          steps: [
            "Um arquivo inválido fica fora do disparo. Para um arquivo válido, a rotina consulta o último estado consistente registrado e retoma as etapas pendentes.",
            "Se encontrar um disparo registrado como concluído, a rotina pula esse disparo.",
          ],
          boundary:
            "Se o envio externo for bem-sucedido e a rotina for interrompida antes de salvar esse sucesso localmente, uma nova tentativa ainda pode duplicar o disparo.",
        },
        evidence:
          "A substituição do fluxo semimanual e o reaproveitamento dos módulos foram observados em operação. O exemplo de retomada ilustra o que se pode determinar a partir do estado registrado. O código e os registros operacionais são privados.",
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
          "I worked across APIs, relational models, and the operations dashboard in a platform where technical sheets captured measurements and pilot samples, costing used product information, and production orders carried that work into operations.",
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
          heading: "Standalone synthetic example",
          title: "An order number matches another order’s internal ID",
          steps: [
            "Input. Request the revision for visible order number 1042. The fictional records are order 1042 with internal ID 77 and revision A, and order 2090 with internal ID 1042 and revision B.",
            "Incorrect response. Looking up internal ID 1042 returns revision B, which belongs to order number 2090.",
            "Expected response and relationship. Resolve visible number 1042 to internal ID 77 first. Return revision A and verify that its order reference points to ID 77.",
          ],
          boundary:
            "The identifiers and response are illustrative. The check covers the revision lookup and its database relationship. Production behavior and business impact are outside its scope.",
        },
        evidence:
          "A standalone check with synthetic records compared the HTTP responses before and after the lookup change and confirmed the revision’s order relationship in the database. The example above gives the input and expected result without access to the system.",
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
          "Atuei nas APIs, nos modelos relacionais e no painel operacional de uma plataforma em que a ficha técnica registrava medidas e amostras piloto, a apuração de custos usava dados do produto e as ordens levavam esse trabalho à produção.",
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
          heading: "Exemplo sintético autocontido",
          title: "O número de uma ordem coincide com o identificador interno de outra",
          steps: [
            "Entrada. Solicite a revisão da ordem de número visível 1042. Os registros fictícios são a ordem 1042, com ID interno 77 e revisão A, e a ordem 2090, com ID interno 1042 e revisão B.",
            "Resposta incorreta. Buscar pelo ID interno 1042 retorna a revisão B, que pertence à ordem de número 2090.",
            "Resposta e vínculo esperados. Primeiro localize o ID interno 77 pelo número visível 1042. Retorne a revisão A e confira se ela aponta para a ordem de ID 77.",
          ],
          boundary:
            "Os identificadores e a resposta são ilustrativos. A verificação cobre a consulta da revisão e seu vínculo com a ordem no banco. Comportamento em produção e impacto no negócio estão fora do escopo.",
        },
        evidence:
          "Uma verificação isolada com dados sintéticos comparou as respostas HTTP antes e depois da alteração e conferiu o vínculo entre revisão e ordem no banco. O exemplo acima traz a entrada e o resultado esperado sem exigir acesso ao sistema.",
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
          "I set the architectural direction with the tech lead, reviewed code, and advised on model use and production issues. The engineering team implemented and operated the pipeline. Operations staff ran the comparison reviews.",
        outcome:
          "Legal staff used the structured fields and summaries in production for preliminary review. The team moved from intensive sample comparison to lighter review with monitoring.",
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
          heading: "Synthetic example",
          title: "A generated summary omits the new date",
          steps: [
            "A fictional notice moves an appointment from Tuesday to Thursday. The reviewer’s independent summary includes Thursday.",
            "The model says only that the appointment moved. The reviewer flags the omission, checks the source, and adds Thursday to the update. This gives the team a concrete check for the next prompt or context revision.",
          ],
          boundary:
            "This fictional example illustrates the comparison and correction mechanism. The case records no specific production omission.",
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
          "Defini a direção da arquitetura com a liderança técnica, revisei código e orientei a equipe sobre o uso do modelo e questões de produção. A engenharia implementou e operou o pipeline. A equipe de operações conduziu as comparações.",
        outcome:
          "A equipe jurídica usou os campos estruturados e os resumos em produção para a análise preliminar. A equipe passou da comparação intensiva por amostragem para uma revisão mais leve, com monitoramento.",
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
          heading: "Exemplo sintético",
          title: "O resumo gerado omite a nova data",
          steps: [
            "Um aviso fictício transfere um compromisso de terça para quinta-feira. Quem revisa inclui quinta-feira no resumo escrito de forma independente.",
            "O modelo diz apenas que a data mudou. Quem revisa sinaliza a omissão, confere o original e inclui quinta-feira na atualização. Isso dá à equipe uma verificação concreta para o próximo ajuste nas instruções ou no contexto.",
          ],
          boundary:
            "O exemplo fictício ilustra como a equipe comparava e corrigia resumos. O caso não registra uma omissão específica em produção.",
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
          "I decided how request state and live updates would fit together, planned with the tech lead, and reviewed technical work. The squad implemented the field app and dashboard workflows.",
        outcome:
          "The team published the mobile app to the stores. Day-to-day adoption remained below expectations.",
        flowLabels: {
          title: "Request lifecycle",
          before: "Opening and routing",
          after: "Assignment and follow-through",
        },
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
          "The release and limited adoption are historical observations. The workflow shows the states the dashboard could represent. There are no published measurements of update latency, availability, or field performance.",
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
          "Decidi como o estado do chamado e as atualizações em tempo real se integrariam, planejei com a liderança técnica e participei das revisões. A equipe implementou os fluxos do aplicativo de campo e do painel.",
        outcome:
          "A equipe publicou o aplicativo nas lojas. O uso no dia a dia ficou abaixo do esperado.",
        flowLabels: {
          title: "Ciclo do chamado",
          before: "Abertura e encaminhamento",
          after: "Atribuição e acompanhamento",
        },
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
          "A publicação e a adoção limitada são observações históricas. O fluxo mostra os estados que o painel podia representar. Não há medições públicas de tempo de atualização, disponibilidade ou desempenho em campo.",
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
          "The squad published an MVP to the app stores. The release never received final acceptance, and adoption did not follow.",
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
            title: "Keep the team working toward a store release",
            explanation:
              "I chose to replan with the tech lead and mediate competing requests as the release scope shifted. The squad continued toward a publishable MVP while the decision about who could accept the delivery remained open.",
          },
        ],
        retrospective: [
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
          "A equipe publicou um MVP nas lojas de aplicativos. A versão não recebeu aceite final, e a adoção não aconteceu.",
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
            title: "Manter o trabalho voltado à publicação nas lojas",
            explanation:
              "Optei por replanejar a entrega com a liderança técnica e mediar pedidos concorrentes à medida que o escopo mudava. A equipe seguiu em direção a um MVP publicável enquanto a decisão sobre quem podia aceitar a entrega seguia em aberto.",
          },
        ],
        retrospective: [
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
