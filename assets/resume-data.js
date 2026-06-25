window.RESUME_DATA = {
  name: "Arthur Pan",
  role: "Software Development Engineer",
  headline: "AI 应用、全栈平台与高可靠后端系统方向的软件开发工程师。",
  summary:
    "Arthur Pan 是一名软件开发工程师，专注 AI 应用、后端系统、全栈平台和教育科技。经历覆盖 Python/Django 数据管道、React/Node.js 平台开发、多智能体 AI Tutor、RAG 检索增强、LLM 评估、高并发 ID 生成和支付预订系统。具备科研与工程双背景，参与 ACL 2026、IEEE Big Data 和 Behavior Research Methods 相关论文工作。",
  contactNote: "目前位于 Pittsburgh, US，可通过邮箱或电话联系。",
  contacts: [
    { label: "Email", value: "arthurp@andrew.cmu.edu", href: "mailto:arthurp@andrew.cmu.edu" },
    { label: "Phone", value: "+1 (412) 589-8948", href: "tel:+14125898948" },
    { label: "Location", value: "Pittsburgh, US", href: "https://www.google.com/maps/search/Pittsburgh,+US" }
  ],
  stats: [
    { value: "98%", label: "pytest coverage on core services" },
    { value: "81%", label: "retrieval hit-rate improvement" },
    { value: "87.3%", label: "F1 on Dialogue Act dataset" }
  ],
  focusTags: [
    "AI Engineering",
    "Full-stack Development",
    "Backend Systems",
    "RAG / LLM",
    "Education Technology"
  ],
  education: [
    {
      school: "Carnegie Mellon University",
      degree: "M.S. in Artificial Intelligence and Innovation",
      period: "Aug. 2026 - Jul. 2028"
    },
    {
      school: "University of Edinburgh",
      degree: "B.E. in Electronics and Computer Science (First Class Honours)",
      period: "Sep. 2021 - Jul. 2025"
    }
  ],
  experience: [
    {
      org: "GBase General Technology",
      role: "Software Development Engineer Intern",
      period: "Feb. 2026 - May 2026",
      details: [
        "Built 13 RESTful APIs and data pipelines with Python, Django and PostgreSQL to ingest, store and manage customer-support queries.",
        "Implemented JWT authentication through custom Django middleware, with Redis and Celery for session caching, token blacklisting and TTL expiration.",
        "Refactored the customer-support service into a layered Controller-Service-Repository architecture with Adapter pattern support for heterogeneous data sources.",
        "Instrumented Prometheus + Grafana health monitoring and maintained 98% pytest coverage across auth, adapters, LLM services and API endpoints."
      ]
    },
    {
      org: "Sserly Software",
      role: "Software Development Engineer Intern",
      period: "Oct. 2025 - Jan. 2026",
      details: [
        "Core engineer on TutorMesh, a React, TypeScript and Node.js web platform for tutor search, booking, messaging and Stripe payments.",
        "Hardened booking and payment reliability with Stripe idempotency keys, optimistic locking for time-slot reservation and webhook retry reconciliation.",
        "Implemented a high-concurrency ID generator with segment prefetching from MySQL and local caching to reduce database round trips.",
        "Guaranteed atomic segment allocation with Node.js event-loop concurrency control and async mutexes across multiple business units."
      ]
    },
    {
      org: "Stanford University - IDEAL Lab",
      role: "Software Development & Research Assistant",
      period: "Sep. 2024 - Apr. 2025",
      details: [
        "Developed a multi-agent Socratic AI tutoring platform with Java and Spring AI, coordinating a supervisor and five specialized sub-agents.",
        "Designed a dual-model scheduling layer with Resilience4j circuit breaking, routing between fine-tuned Qwen2.5 and commercial APIs with timeout failover.",
        "Integrated Chroma vector store for course-material retrieval and per-student memory recall, improving retrieval hit-rate by 81% through an LLM-as-judge pipeline.",
        "Built MCP tool orchestration for file, email and reporting workflows, plus Spring Security RBAC and Docker Compose deployment."
      ]
    },
    {
      org: "Stanford University - EduNLP Lab",
      role: "Software Development & Research Assistant",
      period: "Dec. 2024 - Aug. 2025",
      details: [
        "Built EduCoder, an open-source educational transcript annotation system in Next.js and TypeScript, accepted to ACL 2026.",
        "Implemented conflict-free multi-annotator editing and inter-annotator agreement tracking, reducing annotation turnaround by 60%.",
        "Productionized a sentence-transformer model as a FastAPI service for student utterance uptake prediction, achieving 87.3% F1 on the Dialogue Act dataset."
      ]
    }
  ],
  projects: [
    {
      name: "GraphRAG Knowledge Assistant",
      type: "AI & Machine Learning",
      description: "Neo4j graph construction, hybrid retrieval, entity linking, re-ranking and LLM synthesis."
    },
    {
      name: "Multi-Agent Code Review Bot",
      type: "AI & Developer Tools",
      description: "LangGraph tool calling, AST parsing, static analysis, GitHub webhooks and structured output."
    },
    {
      name: "Mini-GPT Pretraining from Scratch",
      type: "Deep Learning",
      description: "Byte-pair encoding, multi-head attention, RoPE, KV-cache and mixed-precision training."
    },
    {
      name: "Distributed KV Storage System",
      type: "Systems",
      description: "Raft, RocksDB, B-Tree, hash engine, async apply, ReadIndex and FollowerRead."
    },
    {
      name: "Relational DBMS (Bustub)",
      type: "Database Systems",
      description: "Buffer pool, extendible hash, B+Tree, Volcano execution and multi-version concurrency control."
    }
  ],
  publications: [
    "G. Pan, et al. A Cost-Benefit Analysis of On-Premise LLM Deployment: Breaking Even with Commercial LLM Services. IEEE Big Data.",
    "S. Ashraf, J. Malamut, ..., G. Pan, et al. EduCoder: An Open-Source Annotation System for Education Transcript Data. ACL 2026.",
    "B. W. Domingue, M. Braginsky, ..., G. Pan, et al. An Introduction to the Item Response Warehouse (IRW): A Resource for Enhancing Data Usage in Psychometrics. Behavior Research Methods, 2025.",
    "Y. Gao, ..., G. Pan, et al. Survey of GenAI Intelligence Powered Human-Data Interfaces in Big Data Systems. IEEE Big Data."
  ],
  skills: [
    { group: "Languages", items: ["Python", "JavaScript/TypeScript", "Java", "C/C++", "SQL", "HTML/CSS"] },
    { group: "Frameworks", items: ["Spring Boot", "Django", "Flask", "Express.js", "Next.js", "React", "Angular"] },
    { group: "Data & Cloud", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Docker", "Kubernetes", "Git", "AWS"] },
    { group: "AI / ML", items: ["LangChain", "Spring AI", "Transformer", "BERT", "GPT", "Gemini", "CNN", "ViT", "RAG", "Diffusion"] }
  ]
};
