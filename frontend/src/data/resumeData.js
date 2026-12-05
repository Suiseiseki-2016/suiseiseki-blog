export const RESUME_DATA = {
  en: {
    name: 'Aeolus Wu (吴迪)',
    tagline:
      'Peking University · B.S. in Information & Computing Science (Double Degree in Psychology & Cognitive Science)',
    printLabel: 'Print / Save PDF',
    links: {
      portfolio: 'Engineering Portfolio (/work)',
      demo: 'Static Lecture Demo',
      blog: 'Technical Blog',
    },
    sectionTitles: {
      education: 'Education',
      experience: 'Industry Experience',
      projects: 'Selected Research & Open-Source Engineering',
      honors: 'Honors & Competitive Programming',
      patents: 'Patents (Filed)',
      skills: 'Technical Skills',
    },
    education: [
      {
        school: 'Peking University',
        period: '2023.09 – Present',
        degree:
          'B.S. in Information & Computing Science · Double Degree in Psychology & Cognitive Science',
        bullets: [
          'Teaching Assistant across four core CS courses: Python Programming & Data Science (Spring 2025), Programming Practice & Algorithm Design and Analysis (Spring 2026), and Introduction to Computing (B) (Fall 2026).',
          'Student Cohort Lead (2023–Present) and Peer Mentor / Counselor (Fall 2026).',
        ],
      },
    ],
    experience: [
      {
        role: 'Metabit (乾象投资) — Systems Engineer Intern',
        period: '2026.06 – Present',
        items: [
          {
            label: 'Distributed Multi-Agent Architecture & Communication:',
            detail:
              'Designed and implemented cross-platform networking protocols and orchestration mechanisms to coordinate distributed multi-agent clusters at scale.',
          },
          {
            label: 'Multi-Node Auth & Credential RPC:',
            detail:
              'Architected unified RPC interfaces for cross-machine permission control and secure credential routing across distributed worker nodes.',
          },
          {
            label: 'Background Task Lifecycle Management:',
            detail:
              'Implemented unified scheduling, state tracking, and resource reclamation for asynchronous background tasks.',
          },
          {
            label: 'Context/Cache Optimization & Platform UI:',
            detail:
              'Cut scheduling latency and token context overhead via progressive on-demand Skill exposure and caching; contributed full-stack features to the companion web platform.',
          },
        ],
      },
      {
        role: 'Tencent — Basic Security Research Intern',
        period: '2024.07 – 2026.03',
        items: [
          {
            label: 'LLM-Powered NDR Alert Triage:',
            detail:
              'Built an automated Network Detection & Response (NDR) alert triage engine parsing full-traffic context with domain knowledge bases to eliminate false positives and generate targeted defensive hardening playbooks.',
          },
          {
            label: 'Enterprise Cyber Range & Teaching (Spark Program):',
            detail:
              'Built micro-enterprise cyber ranges, executed end-to-end exploit validation, and mentored students on offensive/defensive lab tracks as Teaching Assistant.',
          },
          {
            label: 'Red-Team Cyber Defense Exercise:',
            detail:
              'Participated in authorized national cyber defense drills, independently compromising an enterprise AI model service target (iFlytek Spark range target).',
          },
          {
            label: 'Full-Stack Threat Intelligence Platform:',
            detail:
              'Engineered and deployed a FastAPI + Next.js + MongoDB threat intelligence workbench with automated multi-source AI agent pipelines for collection, synthesis, and trend tracking.',
          },
          {
            label: 'Automated Vulnerability Reproduction Pipeline:',
            detail:
              'Built a Claude Agent SDK MonoAgent pipeline encapsulating exploit verification steps into reusable Skills for autonomous reasoning and proof-of-concept validation.',
          },
        ],
      },
    ],
    projects: [
      {
        title: 'PKU All in One — Peking University Blackboard LMS AI Learning Workbench & MCP Server',
        badge: '2026 · MIT Open Source · Live Production (106 MAU)',
        description:
          'Deployed live to 117 Peking University users (106 30-day MAU, 59 WAU, 31 peak DAU, 58% core-feature engagement, 127+ refined lectures, <$0.07 avg LLM cost/lecture, early paid conversion). Architected a zero-disk in-memory HLS/Range streaming media pipeline (PyAV, 32 MiB bounded cap), deterministic 256×144 Sobel + Viterbi DP slide alignment, polarity-asymmetric chalkboard OCR, two-stage grounded synthesis (32 → 9 LLM calls, ~90% cost cut), Tauri 2 + FastAPI BYOK workbench, and a converged 7-tool MCP server enforcing a confirm_submit safety gate.',
        links: [
          { label: 'Case Study (/work)', to: '/work#case-1', internal: true },
          { label: 'Live Static Demo', to: '/showcase/lecture-note', internal: true },
          { label: 'GitHub', to: 'https://github.com/Suiseiseki-2016/PKU-All-in-One', internal: false },
        ],
      },
      {
        title: 'LIBIHT — Cross-Platform Intel Hardware Trace Library',
        badge: 'Black Hat 2024 Arsenal · 2nd Author',
        description:
          'Led core library module development leveraging Intel LBR (Last Branch Record) and BTS (Branch Trace Store) to trace target process control-flow branches for low-overhead binary analysis and debugging.',
        links: [],
      },
      {
        title: 'NUS 2025 Summer Research Attachment — Visiting Researcher',
        badge: '2025.06 – 2025.09',
        description:
          'Researched LLM-assisted code generation architectures and automated code-generation difficulty estimation at the National University of Singapore.',
        links: [],
      },
      {
        title: 'Multi-Tenant AI Coding Sandbox & LLM Gateway Telemetry Platform',
        badge: '2026 · Jinghua Cup AI Agent Competition Infrastructure',
        description:
          'Engineered and operated a 36-container unprivileged Incus + ZFS CoW browser-IDE sandbox fleet without /dev/kvm, featuring zfs_arc_max=8 GiB tuning, a live-verified cgroup v2 elastic memory burst daemon (4.4 → 8.0 GiB, 0 OOM, 62s auto-reclaim), strict egress/IMDS-SSRF isolation with host-side zero-key WebSearch MCP, Anthropic/OpenAI SSE tool-call normalization proxies, and a 702k+-event / 51.6 GiB SHA-256-verified trajectory archival pipeline on an 8 GiB VM.',
        links: [
          { label: 'Architecture & Metrics (/work)', to: '/work#case-2', internal: true },
          { label: 'cgroup-burst-guard (MIT)', to: 'https://github.com/Suiseiseki-2016/cgroup-burst-guard', internal: false },
          { label: 'llm-sse-normalizer (MIT)', to: 'https://github.com/Suiseiseki-2016/llm-sse-normalizer', internal: false },
        ],
      },
    ],
    honors: [
      '2025–2026 Peking University Merit Student & Academic Excellence Scholarship',
      '2026 Alibaba Cloud CTF Finals — 8th Place',
      '2024 QiangWang Cup Cybersecurity Finals — Second Prize',
      '2024 JingQi CTF Finals — 6th Place',
      '2023 ICPC Asia Regional Contest (Hefei) — Gold Medal',
      '2021 & 2022 NOI (National Olympiad in Informatics) — Silver Medal',
      '2020, 2021 & 2022 NOI Winter Camp — Gold Medal',
      '2022 APIO (Asia-Pacific Informatics Olympiad) — International Gold Medal',
      '2021 ICPC Challenge — 6th Place Worldwide',
    ],
    patents: [
      '2024080026CN — Automated Security Allowlist Generation Using Large Language Models',
      '2024080041CN — Automated NDR Network Traffic Alert Triage Using Large Language Models',
      '2024080225CN — Data Cleaning Method Combining Large Language Models and Clustering',
    ],
    skills: [
      'Systems & Languages: C, C++, Python, TypeScript, Rust, Go, and PHP; end-to-end full-stack engineering with FastAPI, React / Next.js, Tauri 2, SQLite, PostgreSQL, and MongoDB.',
      'AI Infrastructure & Security: Multi-tenant Incus / ZFS / cgroup v2 sandbox isolation, LLM gateway & SSE stream normalization, distributed multi-agent RPC auth, MCP servers, zero-disk multimodal pipelines (PyAV / OpenCV), and VLM/LLM red teaming.',
    ],
  },
  zh: {
    name: '吴迪 (Aeolus Wu)',
    tagline: '北京大学 · 信息与计算科学（双学位心理与认知科学）',
    printLabel: '打印 / 导出 PDF',
    links: {
      portfolio: '工程作品集 (/work)',
      demo: '免登录交互 Demo',
      blog: '技术博客',
    },
    sectionTitles: {
      education: '教育背景',
      experience: '实习经验',
      projects: '项目与科研经历',
      honors: '荣誉证书',
      patents: '专利成果',
      skills: '技能特长',
    },
    education: [
      {
        school: '北京大学',
        period: '2023.09 ~ 至今',
        degree: '信息与计算科学（双学位心理与认知科学）（本科）',
        bullets: [
          '2023 至今，担任班级团支部书记。',
          '2024～2025 春季学期，担任北京大学 Python 程序设计与数据科学课程助教。',
          '2025～2026 春季学期，担任北京大学程序设计实习、算法设计与分析课程助教。',
          '2026～2027 秋季学期，担任北京大学计算概论（B）课程助教。',
          '2026～2027 秋季学期，担任朋辈一对一咨询师。',
        ],
      },
      {
        school: '安徽师范大学附属中学',
        period: '2020.09 ~ 2023.06',
        degree: '高中',
        bullets: [],
      },
    ],
    experience: [
      {
        role: '乾象投资（Metabit）— Engineer',
        period: '2026.06 ~ 至今',
        items: [
          {
            label: '多 Agent 分布式架构与通信：',
            detail:
              '设计并实现多 Agent 协同系统的网络架构与通信机制，通过网络协议调度大规模分布式 Agent 集群，实现 Agent 多平台化。',
          },
          {
            label: '多机权限与凭证管理：',
            detail:
              '设计并实现面向多机环境的权限与凭证管理 RPC 接口，保障分布式节点间的统一鉴权与凭证安全流转。',
          },
          {
            label: '后台任务生命周期管理：',
            detail:
              '实现后台任务（Background Task）的统一生命周期管理，覆盖任务调度、状态追踪与资源回收。',
          },
          {
            label: '性能优化与前端平台开发：',
            detail:
              '负责系统性能与缓存优化（包括 Skill 逐层按需暴露机制等），降低上下文与调度开销、提升响应速度；同时参与配套前端平台的开发与功能迭代。',
          },
        ],
      },
      {
        role: '腾讯 — 基础安全研究员',
        period: '2024.07 ~ 2026.03',
        items: [
          {
            label: 'NDR 告警自动研判：',
            detail:
              '设计并实现基于大模型的 NDR（网络检测与响应）告警自动研判系统。通过深度解析全流量上下文，结合专家知识库实现告警误报自动识别，缩短高置信度告警的处置周期。针对确认威胁，自动生成针对性防御策略与加固建议。',
          },
          {
            label: '星火计划：',
            detail:
              '参与腾讯星火计划，负责微型企业网络靶场的搭建与漏洞全链路测试。作为助教，协助设计攻防教学实验，负责靶场环境稳定性维护及学员技术指导。',
          },
          {
            label: '护网工作：',
            detail: '协助护网工作，独立拿下讯飞星火 AI 靶标。',
          },
          {
            label: '情报平台工程：',
            detail:
              '开发并部署自动化情报收集平台（Full-Stack）。基于 FastAPI 与 Next.js 构建响应式架构，集成 MongoDB 实现情报存储。引入 AI 自动化 Agent 流水线，实现多源数据自动搜索、智能归纳与趋势分析。',
          },
          {
            label: '自动化漏洞复现 Pipeline：',
            detail:
              '构建基于 Claude Agent SDK 的自动化漏洞复现 Pipeline。通过 MonoAgent 架构实现任务拆解与逻辑解耦，将漏洞验证步骤封装为可复用的"Skills"，构建具备自我推理能力的攻击验证闭环。',
          },
        ],
      },
    ],
    projects: [
      {
        title: 'PKU All in One — 北京大学教学网多模态学习工作台与 MCP Server',
        badge: '2026 · MIT 开源 · 实网运营 (106 MAU)',
        description:
          '校内实网运营覆盖 117 名北京大学注册用户（近 30 天 MAU 106、WAU 59、峰值 DAU 31、核心功能深度使用占比 58%，累计完成 127+ 讲精细整理，单讲 LLM 成本约 ¥0.5，已跑通真实付费转化）。构建零落盘内存流式 HLS/Range 管道（PyAV，32 MiB 封顶）、Sobel 边缘 + Viterbi DP 课件页码对齐、黑板极性裁剪与增强、两阶段可核验笔记精炼（32→9 次调用、成本降 ~90%）、Tauri 2 + FastAPI BYOK 工作台及 7 工具正交 MCP 服务端。',
        links: [
          { label: '工程详情 (/work)', to: '/work#case-1', internal: true },
          { label: '免登录 Demo', to: '/showcase/lecture-note', internal: true },
          { label: 'GitHub', to: 'https://github.com/Suiseiseki-2016/PKU-All-in-One', internal: false },
        ],
      },
      {
        title: 'LIBIHT — Cross-Platform Intel Hardware Trace Library',
        badge: 'Blackhat 2024',
        description:
          '基于 Intel 芯片中的 LBR (Last Branch Record) 与 BTS (Branch Trace Store) 跟踪目标进程跳转行为，帮助用户更好地理解目标进程和更好地调试。主导其中 library 模块的开发，作为 Blackhat 2024 Arsenal 第二作者。',
        links: [],
      },
      {
        title: 'NUS 2025 暑期研究 — 访问学者',
        badge: '2025.06 ~ 2025.09',
        description: '研究借助模型的代码生成框架、代码生成难度评估等问题。',
        links: [],
      },
      {
        title: '京华杯智能体比赛多租户沙箱平台与 LLM 网关遥测运维',
        badge: '2026 · 实验室平台搭建与赛程运维',
        description:
          '参与搭建并运维单机 36 路非特权 Incus + ZFS CoW 隔离 Web VS Code 比赛沙箱（无 /dev/kvm 依赖），落地 zfs_arc_max=8 GiB 调优、cgroup v2 弹性内存 burst 守护（4.4 → 8.0 GiB 压测零 OOM 且空闲 62s 回收）、零信任出口 ACL 与宿主机零密钥 WebSearch MCP 网关；并负责多协议流式 SSE 规范化兼容代理（修复 Claude Code 断流与并行 Tool Calling JSON 崩溃）、蓝绿网关 PG/Redis 一致性排障，以及 8 GiB 低配节点上的 702,828+ 条事件索引与 51.61 GiB → 13.85 GiB SHA-256 幂等轨迹归档。',
        links: [
          { label: '架构与工程指标 (/work)', to: '/work#case-2', internal: true },
          { label: 'cgroup-burst-guard (MIT)', to: 'https://github.com/Suiseiseki-2016/cgroup-burst-guard', internal: false },
          { label: 'llm-sse-normalizer (MIT)', to: 'https://github.com/Suiseiseki-2016/llm-sse-normalizer', internal: false },
        ],
      },
    ],
    honors: [
      '2025–2026 学年北京大学三好学生、北京大学三等奖学金',
      '2026 年阿里云 CTF 决赛第 8 名',
      '2024 年强网杯挑战赛线下决赛二等奖',
      '2024 年京麒 CTF 决赛第 6 名',
      '2023 年 ICPC 区域赛合肥站金牌',
      '2021、2022 年 NOI 银牌',
      '2020、2021、2022 NOIWC 金牌',
      '2022 年 APIO 国际金牌',
      'ICPC Challenge 2021 全球第 6 名',
    ],
    patents: [
      '2024080026CN 应用大模型创建白名单',
      '2024080041CN 一种基于大模型和 NDR 流量告警数据的自动研判',
      '2024080225CN 一种基于大模型和聚类的数据清洗技术',
    ],
    skills: [
      '熟练使用 C、C++、Python 和 TypeScript 进行开发，具备 Rust、Go、PHP 等语言及前后端全栈开发经验。',
      '熟悉 Incus / ZFS / cgroup v2 多租户容器沙箱隔离、LLM 网关与流式 SSE 协议兼容代理、分布式多 Agent 通信与 RPC 鉴权，具备大模型安全与 AI Agent 基础设施落地经验。',
    ],
  },
}
