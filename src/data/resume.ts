export type Language = 'zh' | 'en';
export type SkillCategoryId = 'all' | 'backend' | 'fullstack' | 'data' | 'ai';

export interface SkillGroup {
  id: Exclude<SkillCategoryId, 'all'>;
  title: string;
  subtitle: string;
  summary: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  recognition?: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectDetail {
  title: string;
  description: string;
}

export interface SubProject {
  id: string;
  name: string;
  positioning: string;
  techStack: string[];
  highlights: ProjectDetail[];
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  period: string;
  category: string;
  tagline: string;
  overview: string;
  image: string;
  imageAlt: string;
  url?: string;
  metrics: ProjectMetric[];
  techStack: string[];
  details: ProjectDetail[];
  subProjects?: SubProject[];
}

export interface ResumeContent {
  meta: {
    pageTitle: string;
  };
  nav: {
    brand: string;
    about: string;
    experience: string;
    skills: string;
    projects: string;
    education: string;
    contact: string;
    themeLight: string;
    themeDark: string;
    switchLang: string;
    menuToggle: string;
  };
  hero: {
    greeting: string;
    headline: string;
    subheadline: string;
    location: string;
    experienceYears: string;
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
    highlights: {
      value: string;
      label: string;
    }[];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    paragraphs: string[];
    strengths: {
      title: string;
      description: string;
    }[];
    experienceTitle: string;
    experiences: ExperienceItem[];
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: {
      id: SkillCategoryId;
      label: string;
    }[];
    groups: SkillGroup[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    visitSite: string;
    viewDetails: string;
    collapseDetails: string;
    keyContributions: string;
    subProjectsTitle: string;
    items: ProjectItem[];
  };
  education: {
    eyebrow: string;
    title: string;
    school: string;
    degree: string;
    major: string;
    period: string;
    languageTitle: string;
    languageLevel: string;
    languageDesc: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    emailAction: string;
    copyEmail: string;
    copiedEmail: string;
    githubLabel: string;
    githubAction: string;
    footerNote: string;
  };
  aiSummary: {
    triggerLabel: string;
    triggerDoneLabel: string;
    modalTitle: string;
    loadingSteps: string[];
    verdictLabel: string;
    verdict: string;
    highlightsTitle: string;
    highlights: {
      title: string;
      description: string;
    }[];
    lockedNote: string;
    closeBtn: string;
  };
}

export const CONTACT_INFO = {
  name: 'Xiaoming Wang',
  email: 'wangxiaoming@example.com',
  githubUrl: 'https://github.com/example-user',
  githubHandle: 'github.com/example-user',
};

export const RESUME_DATA: Record<Language, ResumeContent> = {
  zh: {
    meta: {
      pageTitle: '王小明 · 后端开发工程师 | 示例简历',
    },
    nav: {
      brand: '王小明',
      about: '简介',
      experience: '经历',
      skills: '技能',
      projects: '项目',
      education: '教育',
      contact: '联系',
      themeLight: '切换到浅色模式',
      themeDark: '切换到暗黑模式',
      switchLang: 'Switch to English',
      menuToggle: '展开导航菜单',
    },
    hero: {
      greeting: '你好，我是王小明。',
      headline: '专注于高可用后端服务与数据平台的后端开发工程师',
      subheadline:
        '拥有 4 年研发经验，熟悉 Java / Go 后端开发、关系型数据库与缓存架构，乐于用清晰的工程实践解决复杂的业务问题。',
      location: '期望城市 · 上海',
      experienceYears: '4 年开发经验 · Java / Go 后端',
      primaryCta: '浏览示例项目',
      secondaryCta: '联系我',
      scrollHint: '向下滑动，了解更多',
      highlights: [
        { value: '4年+', label: '后端研发经验' },
        { value: '99.9%', label: '核心服务可用性' },
        { value: '10+', label: '交付模块与项目' },
      ],
    },
    about: {
      eyebrow: '个人简介',
      title: '以清晰的架构和可靠的代码，支撑业务的每一次增长。',
      lead: '我习惯先把问题拆解清楚，再动手实现——从接口设计、数据建模到性能优化，力求让每个模块都易于理解和维护。',
      paragraphs: [
        '具备从需求分析、接口设计、编码实现到 Docker 部署上线的完整交付能力。日常研发中关注代码可读性、测试覆盖与线上可观测性，并持续使用 AI 编程工具提升开发效率。',
        '目前在一家互联网公司担任后端开发工程师，负责订单与会员相关核心服务的迭代和稳定性建设，参与过从单体应用到微服务架构的拆分实践。',
      ],
      strengths: [
        {
          title: '扎实的后端基础',
          description:
            '熟悉 Java / Go 语言特性与常用框架，理解数据库索引、事务与缓存设计，能够独立完成服务端模块开发与接口设计。',
        },
        {
          title: '注重工程质量',
          description:
            '坚持小步提交与代码评审，重视单元测试、日志规范与监控告警，让问题尽可能在测试环境暴露。',
        },
        {
          title: '持续学习与协作',
          description:
            '保持对新技术的好奇心，乐于分享，能够与产品、前端和测试同学高效协作推进项目落地。',
        },
      ],
      experienceTitle: '工作经历',
      experiences: [
        {
          id: 'demo-company-a',
          company: '示例科技有限公司',
          role: '后端开发工程师',
          period: '2022.07 – 至今',
          location: '电商业务线',
          highlights: [
            '负责订单中心与会员服务的接口设计与迭代，支撑日均百万级订单查询与写入。',
            '参与缓存与数据库索引优化，将核心接口平均响应时间降低约 40%。',
            '搭建基于 Prometheus + Grafana 的服务监控看板，完善关键链路告警。',
          ],
          recognition: '年度考核获得「优秀员工」称号。',
        },
        {
          id: 'demo-company-b',
          company: '示例网络科技有限公司',
          role: '后端开发工程师',
          period: '2021.07 – 2022.06',
          location: '企业服务项目组',
          highlights: [
            '参与后台管理系统接口开发与联调，负责权限模块与数据导出功能。',
            '编写接口文档与单元测试，协助完成版本发布与线上问题排查。',
          ],
        },
      ],
    },
    skills: {
      eyebrow: '专业技能',
      title: '覆盖后端开发、数据存储与工程实践的技术栈。',
      subtitle: '点击下方分类标签，按领域快速浏览示例技能内容。',
      categories: [
        { id: 'all', label: '全部领域' },
        { id: 'backend', label: '后端与架构' },
        { id: 'ai', label: 'AI 应用与工具' },
        { id: 'data', label: '数据与运维' },
        { id: 'fullstack', label: '前端与全栈' },
      ],
      groups: [
        {
          id: 'backend',
          title: '后端开发与架构',
          subtitle: '高可用服务',
          summary:
            '熟悉 Java / Go 后端开发，理解常用设计模式与并发编程；熟悉 Spring Boot、Gin 等框架，具备接口设计、服务拆分与性能优化经验。',
          items: ['Java', 'Go', 'Spring Boot', 'Gin', 'MySQL', 'Redis', '消息队列', '微服务架构'],
        },
        {
          id: 'ai',
          title: 'AI 应用与工具',
          subtitle: '提升研发效率',
          summary:
            '了解大模型应用开发的基本流程，能够使用 LangChain 与 OpenAI API 搭建简单的问答与摘要应用，并熟练使用 AI 编程助手辅助日常开发。',
          items: ['LangChain', 'RAG 基础', 'Prompt Engineering', 'AI 编程助手'],
        },
        {
          id: 'data',
          title: '数据库与云原生',
          subtitle: '存储与部署',
          summary:
            '熟悉 MySQL 索引与事务、Redis 缓存设计与 Elasticsearch 查询；了解 Docker、Kubernetes 基础操作与常见 Linux 运维命令。',
          items: ['MySQL', 'Redis', 'Elasticsearch', 'MongoDB', 'Docker', 'Kubernetes', 'Linux'],
        },
        {
          id: 'fullstack',
          title: '前端与全栈',
          subtitle: '完整交付能力',
          summary:
            '了解 React / Vue 与 TypeScript，能够完成管理后台的页面开发与接口联调，具备独立交付小型全栈项目的能力。',
          items: ['TypeScript', 'React', 'Vue.js', 'Node.js', 'Ant Design'],
        },
      ],
    },
    projects: {
      eyebrow: '项目经历',
      title: '示例项目与实践。',
      subtitle: '以下均为用于演示页面布局的虚构项目，不对应任何真实业务。',
      visitSite: '访问示例站点',
      viewDetails: '展开项目细节',
      collapseDetails: '收起项目细节',
      keyContributions: '核心工作与贡献',
      subProjectsTitle: '相关子项目',
      items: [
        {
          id: 'demo-order-platform',
          name: '示例电商订单平台',
          role: '后端开发',
          period: '2023.03 – 至今',
          category: '订单与交易',
          tagline: '支撑核心交易链路的订单服务示例',
          overview:
            '一个用于演示的订单服务：提供下单、查询、状态流转与对账能力，通过缓存与异步消息提升峰值吞吐，并以监控告警保障核心链路稳定。',
          image: `${import.meta.env.BASE_URL}images/project-pipeline.jpg`,
          imageAlt: '订单服务数据流示意图',
          url: 'https://example.com',
          metrics: [
            { value: '100万+ / 日', label: '订单查询量' },
            { value: '-40%', label: '核心接口耗时' },
            { value: '99.9%', label: '服务可用性' },
          ],
          techStack: ['Java', 'Spring Boot', 'MySQL', 'Redis', 'Kafka', 'Docker'],
          details: [
            {
              title: '订单核心接口设计',
              description:
                '围绕下单、查询与状态流转设计 RESTful 接口，使用幂等键与分布式锁保证重复请求安全，并通过统一响应结构降低联调成本。',
            },
            {
              title: '缓存与索引优化',
              description:
                '针对高频查询引入 Redis 缓存与多级失效策略，结合 MySQL 索引优化与慢查询分析，将核心接口平均响应时间降低约 40%。',
            },
            {
              title: '异步解耦与可观测性',
              description:
                '使用 Kafka 将通知、积分等非核心逻辑异步化，接入 Prometheus 指标与结构化日志，建立关键链路的监控与告警。',
            },
          ],
          subProjects: [
            {
              id: 'demo-export-service',
              name: '订单数据导出服务',
              positioning: '配置驱动的异步导出示例服务',
              techStack: ['Go', 'Gin', 'MySQL', 'Redis'],
              highlights: [
                {
                  title: '异步任务与进度查询',
                  description:
                    '导出任务提交后写入队列异步执行，前端可轮询进度；任务状态与结果文件统一落库，便于重试与审计。',
                },
                {
                  title: '流式读取与分批处理',
                  description:
                    '基于游标分页与流式写入控制内存占用，结合并发 Worker 提升导出效率。',
                },
              ],
            },
          ],
        },
        {
          id: 'demo-knowledge-assistant',
          name: '示例团队知识助手',
          role: '全栈开发',
          period: '2024.05 – 2024.10',
          category: 'AI 应用示例',
          tagline: '基于 RAG 的团队文档问答示例',
          overview:
            '一个用于演示的团队知识库问答应用：支持文档上传与解析，通过向量检索完成问答，并提供简单的后台管理界面。',
          image: `${import.meta.env.BASE_URL}images/project-assistant.jpg`,
          imageAlt: '知识检索与问答流程示意图',
          metrics: [
            { value: 'RAG', label: '检索增强问答' },
            { value: '500+', label: '示例文档规模' },
            { value: 'React + Node.js', label: '前后端技术栈' },
          ],
          techStack: ['Node.js', 'Express', 'React', 'TypeScript', 'PostgreSQL', 'pgvector'],
          details: [
            {
              title: '文档解析与切片入库',
              description:
                '支持 Markdown / PDF 文本解析，按段落切片并生成向量写入 pgvector，保留来源信息用于回答引用。',
            },
            {
              title: '检索增强问答链路',
              description:
                '先通过向量检索召回相关片段，再拼接上下文调用大模型生成回答，并展示引用来源，降低内容胡编乱造的概率。',
            },
            {
              title: '管理后台与权限',
              description:
                '实现文档上传、列表与删除等管理功能，并基于角色区分管理员与普通成员的操作权限。',
            },
          ],
        },
      ],
    },
    education: {
      eyebrow: '教育与语言',
      title: '学术背景与专业素养。',
      school: '示例大学',
      degree: '全日制本科',
      major: '计算机科学与技术',
      period: '2017 – 2021',
      languageTitle: '英语能力',
      languageLevel: '大学英语六级（CET-6）',
      languageDesc: '能够阅读英文技术文档，支持日常英文交流与技术讨论。',
    },
    contact: {
      eyebrow: '联系我',
      title: '期待与你交流技术问题与合作机会。',
      subtitle: '以下联系方式均为示例信息，欢迎替换为你自己的邮箱与 GitHub 主页。',
      emailLabel: '电子邮箱',
      emailAction: '发送邮件',
      copyEmail: '复制邮箱',
      copiedEmail: '已复制邮箱',
      githubLabel: 'GitHub 主页',
      githubAction: '访问 GitHub',
      footerNote: '使用 React & TypeScript 构建 · 示例简历模板',
    },
    aiSummary: {
      triggerLabel: '不想细看？让 AI 帮你总结这份示例简历',
      triggerDoneLabel: '查看 AI 简历亮点总结',
      modalTitle: 'AI 简历亮点速览',
      loadingSteps: [
        '正在读取示例工作经历与项目...',
        '正在提炼后端与工程实践亮点...',
        '正在生成结构化摘要...',
      ],
      verdictLabel: '核心画像',
      verdict:
        '4 年经验的 Java / Go 后端工程师示例，熟悉订单服务、缓存优化与基础 AI 应用开发，意向城市上海。',
      highlightsTitle: '四大核心亮点',
      highlights: [
        {
          title: '后端服务开发与优化',
          description:
            '负责订单与会员服务接口迭代，通过缓存、索引与异步化改造降低核心接口耗时，支撑日均百万级订单查询。',
        },
        {
          title: '工程质量与可观测性',
          description:
            '重视单元测试、结构化日志与监控告警，参与搭建 Prometheus + Grafana 监控看板，提升线上问题定位效率。',
        },
        {
          title: '基础 AI 应用实践',
          description:
            '使用 RAG 与向量检索搭建团队文档问答示例，理解从文档解析、召回到大模型生成的完整链路。',
        },
        {
          title: '持续学习与团队协作',
          description:
            '善于拆解问题与沟通协作，能够与产品、前端和测试同学高效推进项目落地，保持对新技术的学习热情。',
        },
      ],
      lockedNote: '示例内容总结已完成，结果可直接查阅。',
      closeBtn: '我知道了',
    },
  },
  en: {
    meta: {
      pageTitle: 'Xiaoming Wang · Backend Engineer | Sample Resume',
    },
    nav: {
      brand: 'Xiaoming Wang',
      about: 'About',
      experience: 'Experience',
      skills: 'Skills',
      projects: 'Projects',
      education: 'Education',
      contact: 'Contact',
      themeLight: 'Switch to light mode',
      themeDark: 'Switch to dark mode',
      switchLang: '切换为中文',
      menuToggle: 'Toggle navigation menu',
    },
    hero: {
      greeting: "Hi, I'm Xiaoming Wang.",
      headline: 'Backend engineer focused on reliable services and practical data systems.',
      subheadline:
        'With 4 years of engineering experience across Java / Go backends, relational databases, and caching, I solve business complexity with clear architecture and maintainable code.',
      location: 'Target City · Shanghai',
      experienceYears: '4 Years Experience · Java & Go Backend',
      primaryCta: 'Explore Projects',
      secondaryCta: 'Get in Touch',
      scrollHint: 'Scroll to explore',
      highlights: [
        { value: '4+ yrs', label: 'Backend Engineering' },
        { value: '99.9%', label: 'Core Service Availability' },
        { value: '10+', label: 'Modules Delivered' },
      ],
    },
    about: {
      eyebrow: 'About Me',
      title: 'Clear architecture and dependable code, built for steady growth.',
      lead: 'I break problems down before writing code—from API design and data modeling to performance tuning, keeping every module easy to understand and maintain.',
      paragraphs: [
        'I own the full delivery cycle from requirements and API design to implementation and Docker deployment. I care about readable code, test coverage, and production observability, and I use AI coding assistants to improve day-to-day efficiency.',
        'Currently a backend engineer at an internet company, I maintain core order and membership services and have taken part in splitting a monolith into microservices.',
      ],
      strengths: [
        {
          title: 'Solid Backend Fundamentals',
          description:
            'Comfortable with Java and Go, common frameworks, database indexes and transactions, and cache design—able to own server-side modules and APIs end to end.',
        },
        {
          title: 'Engineering Quality First',
          description:
            'Small commits, code reviews, unit tests, structured logging, and alerting, so problems surface early in the delivery cycle.',
        },
        {
          title: 'Continuous Learning & Collaboration',
          description:
            'Curious about new tools, happy to share, and effective at working with product, frontend, and QA teammates.',
        },
      ],
      experienceTitle: 'Work Experience',
      experiences: [
        {
          id: 'demo-company-a',
          company: 'Example Technology Co., Ltd.',
          role: 'Backend Engineer',
          period: 'Jul 2022 – Present',
          location: 'E-commerce Business Unit',
          highlights: [
            'Owned the order center and membership service APIs, supporting millions of daily order queries and writes.',
            'Optimized caching and database indexes, cutting average core API response time by roughly 40%.',
            'Built Prometheus and Grafana dashboards and alerts for critical service paths.',
          ],
          recognition: 'Received the "Outstanding Employee" award in the annual review.',
        },
        {
          id: 'demo-company-b',
          company: 'Example Network Technology Co., Ltd.',
          role: 'Backend Engineer',
          period: 'Jul 2021 – Jun 2022',
          location: 'Enterprise Services Team',
          highlights: [
            'Developed and integrated admin-system APIs, including permission and data export modules.',
            'Wrote API documentation and unit tests, and supported releases and production troubleshooting.',
          ],
        },
      ],
    },
    skills: {
      eyebrow: 'Technical Skills',
      title: 'A practical stack across backend engineering, data, and tooling.',
      subtitle: 'Filter by domain to explore the sample skill set.',
      categories: [
        { id: 'all', label: 'All Domains' },
        { id: 'backend', label: 'Backend & Architecture' },
        { id: 'ai', label: 'AI Applications' },
        { id: 'data', label: 'Data & Ops' },
        { id: 'fullstack', label: 'Frontend & Full-Stack' },
      ],
      groups: [
        {
          id: 'backend',
          title: 'Backend & Architecture',
          subtitle: 'High-Availability Services',
          summary:
            'Comfortable with Java and Go backend development, common design patterns, and concurrency; experienced with Spring Boot and Gin across API design, service decomposition, and performance tuning.',
          items: ['Java', 'Go', 'Spring Boot', 'Gin', 'MySQL', 'Redis', 'Message Queues', 'Microservices'],
        },
        {
          id: 'ai',
          title: 'AI Applications & Tooling',
          subtitle: 'Engineering Productivity',
          summary:
            'Understands the basics of LLM application development; able to build simple Q&A and summarization apps with LangChain and the OpenAI API, and uses AI coding assistants in daily development.',
          items: ['LangChain', 'RAG Basics', 'Prompt Engineering', 'AI Coding Assistants'],
        },
        {
          id: 'data',
          title: 'Data Stores & Cloud Native',
          subtitle: 'Storage & Deployment',
          summary:
            'Experienced with MySQL indexes and transactions, Redis cache design, and Elasticsearch queries; familiar with Docker, Kubernetes fundamentals, and common Linux operations.',
          items: ['MySQL', 'Redis', 'Elasticsearch', 'MongoDB', 'Docker', 'Kubernetes', 'Linux'],
        },
        {
          id: 'fullstack',
          title: 'Frontend & Full-Stack',
          subtitle: 'End-to-End Delivery',
          summary:
            'Familiar with React, Vue, and TypeScript; able to build admin console pages and integrate APIs, with the ability to deliver small full-stack projects independently.',
          items: ['TypeScript', 'React', 'Vue.js', 'Node.js', 'Ant Design'],
        },
      ],
    },
    projects: {
      eyebrow: 'Selected Projects',
      title: 'Sample projects & practice.',
      subtitle: 'The projects below are fictional examples used to demonstrate the page layout.',
      visitSite: 'Visit Demo Site',
      viewDetails: 'Show project details',
      collapseDetails: 'Hide project details',
      keyContributions: 'Key Work & Contributions',
      subProjectsTitle: 'Related Sub-Projects',
      items: [
        {
          id: 'demo-order-platform',
          name: 'Sample E-commerce Order Platform',
          role: 'Backend Engineer',
          period: 'Mar 2023 – Present',
          category: 'Orders & Transactions',
          tagline: 'A sample order service behind the core transaction flow',
          overview:
            'A fictional order service demo offering checkout, query, status transitions, and reconciliation. Caching and asynchronous messaging improve peak throughput, supported by monitoring and alerting.',
          image: `${import.meta.env.BASE_URL}images/project-pipeline.jpg`,
          imageAlt: 'Abstract illustration of order-service data pipelines',
          url: 'https://example.com',
          metrics: [
            { value: '1M+ / day', label: 'Order Queries' },
            { value: '-40%', label: 'Core API Latency' },
            { value: '99.9%', label: 'Service Availability' },
          ],
          techStack: ['Java', 'Spring Boot', 'MySQL', 'Redis', 'Kafka', 'Docker'],
          details: [
            {
              title: 'Order API Design',
              description:
                'Designed RESTful APIs for checkout, query, and status transitions, using idempotency keys and distributed locks to make retries safe and a unified response envelope to simplify integration.',
            },
            {
              title: 'Cache & Index Tuning',
              description:
                'Added Redis caching with tiered invalidation and tuned MySQL indexes with slow-query analysis, cutting average core API latency by about 40%.',
            },
            {
              title: 'Async Decoupling & Observability',
              description:
                'Moved notifications and loyalty updates to Kafka, and added Prometheus metrics, structured logs, and alerts for critical paths.',
            },
          ],
          subProjects: [
            {
              id: 'demo-export-service',
              name: 'Order Data Export Service',
              positioning: 'A config-driven asynchronous export demo',
              techStack: ['Go', 'Gin', 'MySQL', 'Redis'],
              highlights: [
                {
                  title: 'Async Tasks & Progress Queries',
                  description:
                    'Export jobs run asynchronously after submission and expose progress for polling; task status and result files are persisted for retries and auditing.',
                },
                {
                  title: 'Streaming Reads & Batched Writes',
                  description:
                    'Streams rows with cursor pagination to keep memory usage low, while concurrent workers improve export throughput.',
                },
              ],
            },
          ],
        },
        {
          id: 'demo-knowledge-assistant',
          name: 'Sample Team Knowledge Assistant',
          role: 'Full-Stack Developer',
          period: 'May 2024 – Oct 2024',
          category: 'AI Application Demo',
          tagline: 'A RAG-based document Q&A demo for team knowledge',
          overview:
            'A fictional team knowledge base app with document upload and parsing, vector-retrieval Q&A, and a simple admin console for content management.',
          image: `${import.meta.env.BASE_URL}images/project-assistant.jpg`,
          imageAlt: 'Abstract illustration of knowledge retrieval and Q&A flow',
          metrics: [
            { value: 'RAG', label: 'Retrieval-Augmented Q&A' },
            { value: '500+', label: 'Sample Documents' },
            { value: 'React + Node.js', label: 'Stack' },
          ],
          techStack: ['Node.js', 'Express', 'React', 'TypeScript', 'PostgreSQL', 'pgvector'],
          details: [
            {
              title: 'Document Parsing & Chunk Ingestion',
              description:
                'Parses Markdown and PDF text, splits it into chunks, stores embeddings in pgvector, and keeps source metadata for citations in answers.',
            },
            {
              title: 'Retrieval-Augmented Q&A Pipeline',
              description:
                'Recalls relevant chunks with vector search, builds context, and calls the LLM to generate answers with source references to reduce hallucination.',
            },
            {
              title: 'Admin Console & Permissions',
              description:
                'Delivers document upload, listing, and deletion, with role-based permissions for admins and regular members.',
            },
          ],
        },
      ],
    },
    education: {
      eyebrow: 'Education & Language',
      title: 'Academic foundation & communication.',
      school: 'Example University',
      degree: "Bachelor's Degree",
      major: 'Computer Science',
      period: '2017 – 2021',
      languageTitle: 'Language Proficiency',
      languageLevel: 'English CET-6',
      languageDesc: 'Able to read English technical documentation and communicate in daily technical discussions.',
    },
    contact: {
      eyebrow: 'Get in Touch',
      title: "Let's talk about engineering challenges and opportunities.",
      subtitle: 'The contact details below are sample data—replace them with your own email and GitHub profile.',
      emailLabel: 'Email',
      emailAction: 'Send Email',
      copyEmail: 'Copy address',
      copiedEmail: 'Copied to clipboard',
      githubLabel: 'GitHub',
      githubAction: 'View Profile',
      footerNote: 'Sample resume template built with React & TypeScript',
    },
    aiSummary: {
      triggerLabel: 'Short on time? Let AI summarize this sample resume',
      triggerDoneLabel: 'View AI Resume Summary',
      modalTitle: 'AI Executive Summary',
      loadingSteps: [
        'Reading sample work history and projects...',
        'Extracting backend and engineering-practice highlights...',
        'Composing a structured summary...',
      ],
      verdictLabel: 'Candidate Snapshot',
      verdict:
        'A sample backend engineer with 4 years of Java / Go experience across order services, caching optimization, and basic AI application development. Targeting Shanghai.',
      highlightsTitle: 'Four Key Strengths',
      highlights: [
        {
          title: 'Backend Development & Optimization',
          description:
            'Owned order and membership service APIs and improved core latency through caching, indexing, and asynchronous processing while supporting millions of daily queries.',
        },
        {
          title: 'Engineering Quality & Observability',
          description:
            'Values unit tests, structured logging, and monitoring; helped build Prometheus + Grafana dashboards and alerts to speed up production troubleshooting.',
        },
        {
          title: 'Hands-On AI Application Practice',
          description:
            'Built a RAG-based document Q&A demo with vector retrieval, understanding the full path from parsing to retrieval to generation.',
        },
        {
          title: 'Continuous Learning & Collaboration',
          description:
            'Breaks problems down clearly and works effectively with product, frontend, and QA teammates, with a steady appetite for new technology.',
        },
      ],
      lockedNote: 'Sample summary generated and cached for this session.',
      closeBtn: 'Got it',
    },
  },
};
