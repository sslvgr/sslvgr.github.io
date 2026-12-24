// Единственный источник текста резюме. Из него build.mjs собирает сайт, страницы резюме и PDF.
// t(ru, en) держит оба языка рядом, чтобы они не расходились.
const t = (ru, en) => ({ ru, en });

export const cv = {
  name: t("Игорь Суслов", "Igor Suslov"),
  title: t("Senior Backend Engineer · .NET", "Senior Backend Engineer · .NET"),
  location: t("Алматы, Казахстан", "Almaty, Kazakhstan"),
  links: [
    ["sslvgr@gmail.com", "mailto:sslvgr@gmail.com"],
    ["sslvgr.github.io", "https://sslvgr.github.io/"],
    ["linkedin.com/in/sslvgr", "https://www.linkedin.com/in/sslvgr/"],
    ["github.com/sslvgr", "https://github.com/sslvgr"],
    ["t.me/sslvgr", "https://t.me/sslvgr"],
  ],

  tagline: t(
    "Проектирую ядро маркетплейса и инженерную среду, в которой его разрабатывают вместе с ИИ-агентами.",
    "Designing the core of a marketplace and the engineering environment for building it with AI agents.",
  ),

  about: t(
    "Backend-инженер, в разработке с 2019 года. Специализируюсь на системах, где важны деньги, заказы и согласованность данных. Сейчас проектирую ядро маркетплейса и выстраиваю инженерную среду для разработки с ИИ-агентами.",
    "Backend engineer, building software since 2019. I specialize in systems where money, orders and data consistency matter. Currently designing the core of a marketplace and the engineering environment for building it with AI agents.",
  ),

  jobs: [
    {
      company: t("TEEZ", "TEEZ"),
      role: t("Backend Developer, ведущий по B2C-домену", "Backend Developer, technical owner of the B2C domain"),
      dates: t("июнь 2024 — сейчас", "Jun 2024 — present"),
      from: "2024-06",
      place: t("Алматы", "Almaty"),
      intro: t(
        "Один из первых инженеров компании. Проектирую и развиваю покупательскую часть маркетплейса: от корзины до отзыва.",
        "One of the company's first engineers. I design and develop the customer side of the marketplace, from cart to review.",
      ),
      points: [
        [
          t("Архитектура.", "Architecture."),
          t(
            "Заказы, платежи, остатки и доставка: границы доменов и согласованность данных между ними.",
            "Orders, payments, stock and delivery: domain boundaries and data consistency across them.",
          ),
        ],
        [
          t("Разработка с ИИ-агентами.", "Engineering with AI agents."),
          t(
            "Выстроил среду, в которой код пишут агенты, а его корректность проверяют детерминированные инструменты: архитектурные правила, статический анализ, интеграционные и мутационные тесты.",
            "Built a deterministic verification harness for agent-written code: architecture rules, static analysis, integration and mutation testing.",
          ),
        ],
        [
          t("Интеграции.", "Integrations."),
          t(
            "Событийный обмен со складом и кабинетом продавца на Kafka.",
            "Event-driven integration with the warehouse system and seller portal over Kafka.",
          ),
        ],
        [
          t("API.", "APIs."),
          t(
            "Контракты для мобильных и веб-клиентов с обратной совместимостью.",
            "Backward-compatible contracts for mobile and web clients.",
          ),
        ],
      ],
      stack: "C#, .NET 10, ASP.NET Core, EF Core, PostgreSQL, Kafka, Redis, Kubernetes, OpenTelemetry, Grafana",
    },
    {
      company: t("Тенгизшевройл", "Tengizchevroil"),
      role: t("Senior .NET Developer, до апреля 2023 — Middle", "Senior .NET Developer, Mid-level until April 2023"),
      dates: t("окт. 2022 — июнь 2024", "Oct 2022 — Jun 2024"),
      from: "2022-10",
      to: "2024-06",
      place: t("Атырау, удалённо", "Atyrau, remote"),
      intro: t(
        "Внутренние системы крупной нефтедобывающей компании: HR-портал, платформа для службы безопасности, складской учёт. Проектировал микросервисы в Azure, корпоративную аутентификацию и разграничение доступа к данным, настраивал развёртывание в нескольких средах.",
        "Internal systems for a major oil producer: an HR portal, a security operations platform and warehouse management. Designed microservices on Azure, enterprise authentication and data access isolation, and set up deployment pipelines for multiple environments.",
      ),
      stack: "C#, .NET, Azure (AKS, App Service, AD), RabbitMQ, MassTransit, SignalR, PostgreSQL",
    },
    {
      company: t("Dev.Pro", "Dev.Pro"),
      role: t("Software Developer, контракт", "Software Developer, contract"),
      dates: t("апр. — авг. 2022", "Apr — Aug 2022"),
      from: "2022-04",
      to: "2022-08",
      place: t("США, удалённо", "USA, remote"),
      intro: t(
        "Участвовал в переводе системы расчёта зарплаты на современный .NET и в интеграциях со сторонними сервисами.",
        "Helped move a legacy payroll system to modern .NET and worked on third-party integrations.",
      ),
      stack: "C#, .NET, SQL Server",
    },
    {
      company: t("Geexclub.kz", "Geexclub.kz"),
      role: t("Full Stack Developer", "Full Stack Developer"),
      dates: t("окт. 2019 — апр. 2022", "Oct 2019 — Apr 2022"),
      from: "2019-10",
      to: "2022-04",
      place: t("Алматы", "Almaty"),
      intro: t(
        "Система управления интернет-кафе в реальном времени: серверная часть и веб-интерфейс.",
        "A real-time internet café management system: backend and web interface.",
      ),
      stack: "C#, ASP.NET Core, SignalR, SQL Server, Angular, WPF",
    },
    {
      company: t("QIWI Казахстан", "QIWI Kazakhstan"),
      role: t("Junior Software Developer", "Junior Software Developer"),
      dates: t("февр. — окт. 2019", "Feb — Oct 2019"),
      from: "2019-02",
      to: "2019-10",
      place: t("Алматы", "Almaty"),
      intro: t(
        "Библиотеки обмена данными с платёжной системой и подключение новых платёжных клиентов.",
        "Integration libraries for the payment platform and onboarding of new payment clients.",
      ),
      stack: "C#, .NET Framework",
    },
  ],

  skills: [
    [t("Платформа", "Platform"), t("C#, .NET, ASP.NET Core, EF Core", "C#, .NET, ASP.NET Core, EF Core")],
    [t("Данные и обмен", "Data and messaging"), t("PostgreSQL, Redis, Kafka, RabbitMQ", "PostgreSQL, Redis, Kafka, RabbitMQ")],
    [t("Инфраструктура", "Infrastructure"), t("Docker, Kubernetes, GitLab CI, OpenTelemetry, Grafana", "Docker, Kubernetes, GitLab CI, OpenTelemetry, Grafana")],
    [
      t("Качество", "Quality"),
      t(
        "Архитектурные и интеграционные тесты, Testcontainers, Stryker.NET, анализаторы Roslyn",
        "Architecture and integration tests, Testcontainers, Stryker.NET, Roslyn analyzers",
      ),
    ],
  ],

  education: [
    [t("Университет КИМЭП", "KIMEP University"), t("бакалавр, бизнес и бухгалтерский учёт, 2009", "BSc in Business and Accounting, 2009")],
    [t("STEP IT Academy", "STEP IT Academy"), t("разработка программного обеспечения, 2018", "Software Development, 2018")],
  ],

  languages: t("Русский — родной, английский — рабочий уровень", "Russian — native, English — professional working proficiency"),

  labels: {
    experience: t("Опыт", "Experience"),
    skills: t("Навыки", "Skills"),
    education: t("Образование", "Education"),
    languages: t("Языки", "Languages"),
    download: t("Скачать PDF", "Download PDF"),
    other: t("English", "Русский"),
    resume: t("Резюме", "Resume"),
    email: t("Почта", "Email"),
    career: t("Весь путь", "Whole career"),
    theme: t("Сменить тему", "Switch theme"),
    year: t("г", "yr"),
    month: t("мес", "mo"),
  },
};
