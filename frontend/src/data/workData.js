export const WORK_COPY = {
  en: {
    langLabel: 'EN',
    eyebrow: 'PORTFOLIO · AI SYSTEMS · SECURITY ENGINEERING',
    heroTitle: 'Aeolus Wu (吴迪) — AI Systems, Full-Stack Engineering & Security Research',
    heroSubtitle:
      'Building zero-disk multimodal pipelines, production Model Context Protocol (MCP) servers, Rust multi-agent orchestrators, and adversarial ML defenses. Selected open-source work & technical consulting (Contra / GitHub).',
    badges: [
      'Peking University · CS & Cognitive Science',
      'Metabit · Distributed Multi-Agent Systems',
      'Tencent · Basic Security Research',
      'Black Hat 2024 Arsenal (LIBIHT)',
      'ICPC Regional Gold · NOI Silver',
    ],
    ctaPrimary: 'Launch Static Lecture Demo →',
    ctaResume: 'Full Resume',
    ctaGithub: 'GitHub',
    ctaEmail: 'Contact via Email',
    navQuick: [
      { id: 'case-1', label: '01 · Multimodal Pipeline & MCP Server' },
      { id: 'case-2', label: '02 · Multi-Tenant AI Sandboxes' },
      { id: 'case-3', label: '03 · LLM Proxy, Telemetry & Multi-Agent' },
      { id: 'security', label: '04 · AI Security & Red Teaming' },
      { id: 'consulting', label: '05 · Fixed-Scope Sprints' },
    ],
    labels: {
      challenge: 'Engineering Challenge',
      architecture: 'System & Algorithmic Design',
      outcomes: 'Production Metrics',
      mcpContract: 'Converged 7-Tool MCP Contract (stdio & Streamable HTTP)',
      demoMediaTitle: '16:9 Silent Product Walkthrough (Sanitized Loop)',
      archDiagramTitle: 'End-to-End Streaming & MCP Architecture (Static Vector Diagram)',
      sandboxDiagramTitle: 'Multi-Tenant Sandbox Isolation, Zero-Trust Egress & Telemetry Architecture',
      openInteractiveDemo: 'Open Live Static Lecture Demo',
      openLiveApp: 'Live Cloud App (pku.aeoluswu.info)',
      readWriteup: 'Technical Deep Dive',
      viewRepo: 'GitHub Repository',
      trackRecordTitle: 'Security Engineering & Offensive Research Track Record',
    },
    case1: {
      id: 'case-1',
      tag: 'FLAGSHIP CASE 01 · MULTIMODAL AI INFRASTRUCTURE & MCP SERVER',
      title: 'Streaming Multimodal Video-to-Notes Pipeline & Production MCP Server',
      subtitle:
        'PKU All in One (pku-course-sync) — Open-Source MIT BYOK AI Learning Workbench & MCP Server for Peking University Blackboard LMS',
      metrics: [
        { value: '32 → 9', label: 'LLM Calls / Lecture (~90% cost cut, <$0.07/lecture live, 45.6s E2E)' },
        { value: '32 MiB', label: 'Bounded Stream RAM Cap (Zero-Disk HLS/Range)' },
        { value: '18 → 7', label: 'Orthogonal MCP Tools (Two-Step Submit Gate)' },
        { value: 'd ≤ 0.55', label: 'Sobel + Viterbi DP Slide Alignment Gate' },
      ],
      traction: {
        label: 'LIVE PRODUCTION TRACTION · PKU.AEOLUSWU.INFO',
        items: [
          '117 Registered Users',
          '106 30d MAU · 59 WAU',
          '31 Peak DAU',
          '58% Core-Feature Engagement',
          '127+ Lectures Refined',
          '<$0.07 Avg LLM Cost / Lecture',
          'Early Paid Conversion',
        ],
      },
      challenge:
        'University lecture recordings run 1–2 GB per session over encrypted HLS or range-served MP4, paired with 100+ page slide decks and cluttered dual-stream classroom chalkboards. Generic note tools force multi-GB local downloads, misalign slides via naive text RAG, and lock notes inside closed web tabs disconnected from coding agents.',
      pillars: [
        {
          title: 'Zero-Disk In-Memory Media Streaming',
          body: 'Implemented file-like memory stream wrappers feeding PyAV in a single decode pass: _HlsMemoryStream with a bounded ThreadPoolExecutor prefetch window max(workers*2, 4) releasing segment buffers immediately after consumption, and _HttpRangeMemoryStream with a 4 MiB × 8 LRU cache (32 MiB cap; rejects >64 MiB non-Range streams to prevent OOM). Long videos (>60s) set skip_frame="NONKEY", splitting mono ASR chunks in RAM with 30-min ephemeral audio cleanup in finally and sha256(course_id :: recording_signature) SharedLectureCache deduplication.',
        },
        {
          title: 'Deterministic Sobel + Viterbi Slide & Board Alignment',
          body: 'Replaced fragile BM25/text slide matching with pypdfium2 (0.5x) + cv2.INTER_AREA anti-aliased 256×144 Sobel gradient signatures and Viterbi DP (forward 0.004, backward 0.02, deck-switch 0.15, conservative rejection _ACCEPT_DISTANCE = 0.55; plus np.fromfile + cv2.imdecode for Windows CJK paths). Blackboard OCR (_analyze_board_bgr) filters dead PiP streams via seam gradients and uses Top-Hat/Black-Hat polarity asymmetry on a 6×12 grid to crop chalkboard panels while stopping before adjacent projector screens (MAX_BOARD_OCR_FRAMES = 6).',
        },
        {
          title: 'Two-Stage Verifiable Synthesis & Fact Grounding',
          body: 'Program-computed source_span timestamps remove LLM timestamp hallucination. Macro planning groups lectures into 180–600s teaching units synthesized in parallel with .notes-parts checkpoints and slide-grounded fact verification—cutting calls from 32 to 9 (45.6s total, ~90% cost drop, 0 duplicate headings) and catching ASR slips (e.g., correcting DES S-box 8-bit mishearing to 6-bit→4-bit against Slide 57).',
        },
        {
          title: '7-Tool Orthogonal MCP Server & Credential Isolation',
          body: 'Shipped dual-mode Tauri 2 + FastAPI + BYOK (OpenAI-compatible LLM/VLM + OpenAI/DashScope/faster-whisper ASR) alongside a converged 7-tool MCP server (stdio & Streamable HTTP). Enforces progressive disclosure (read_lecture(lecture="") index first) and a mandatory confirm_submit=False two-step safety gate before writes, backed by 0700 per-user isolation, PBKDF2-HMAC-SHA256 (310,000 iterations) + AES-256-GCM, and split-secret browser sessions.',
        },
      ],
      mcpTools: [
        { name: 'list_courses', desc: 'List synced courses, refined lecture counts & assignment overview' },
        { name: 'read_lecture', desc: 'Progressive disclosure: index first (lecture=""), then full notes, board OCR & logic map' },
        { name: 'search_course_knowledge', desc: 'Cross-lecture full-text search across notes, slides, assignments & transcripts' },
        { name: 'read_course_material', desc: 'Paginated text extraction across PDF, ZIP, DOCX, PPTX & course handouts' },
        { name: 'get_assignments_and_grades', desc: 'Fetch synced deadlines, live Blackboard LMS grades/receipts, or online quiz schemas' },
        { name: 'submit_course_work', desc: 'Pre-check naming/drafts (confirm_submit=False) -> explicit confirmation write gate' },
        { name: 'organize_course_content', desc: 'Trigger single/batch transcription, AI exam refinement, or watermarked PDF export' },
      ],
      stack: ['Python 3.11', 'FastAPI', 'PyAV', 'OpenCV / pypdfium2', 'Tauri 2 (Rust)', 'MCP (stdio / Streamable HTTP)', 'AES-256-GCM'],
      links: {
        demo: '/showcase/lecture-note',
        liveApp: 'https://pku.aeoluswu.info',
        repo: 'https://github.com/Suiseiseki-2016/PKU-All-in-One',
        post: '/posts/pku-all-in-one',
      },
      demoMedia: {
        src: '/media/pku-all-in-one-demo.gif',
        type: 'gif',
        dropInPath: 'frontend/public/media/pku-all-in-one-demo.gif',
      },
    },
    case2: {
      id: 'case-2',
      tag: 'FLAGSHIP CASE 02 · MULTI-TENANT AI SANDBOX INFRASTRUCTURE',
      title: 'Multi-Tenant AI Coding Sandbox Fleet & Zero-Trust Egress Gateway',
      subtitle:
        'Competition Sandbox Platform (Jinghua Cup) — 36 Isolated Browser IDE + Coding Agent Containers Without Nested KVM',
      metrics: [
        { value: '36 Sandboxes', label: 'Unprivileged Incus + ZFS CoW Fleet (No /dev/kvm)' },
        { value: '4.4 → 8.0 GiB', label: 'cgroup v2 Elastic Burst (0 OOM, 62s Early Reclaim)' },
        { value: '8 GiB Cap', label: 'Tuned ZFS ARC Limit (Reclaimed ~30 GiB Burst Headroom)' },
        { value: '50+ Blocked', label: 'External LLM & Tunnel Domains Blocked; Host-Only MCP' },
      ],
      challenge:
        'Running dozens of autonomous AI coding agents concurrently on shared cloud VMs without hardware nested virtualization (/dev/kvm) risks container lateral movement, cloud instance metadata (IMDS) SSRF, unauthorized LLM exfiltration, OOM crashes during heavy builds, and API key leakage inside workspaces.',
      points: [
        'Isolated Unprivileged Container Fleet: Built on Incus unprivileged system containers (security.idmap.isolated=true) and ZFS copy-on-write golden snapshots, provisioning 36 isolated browser VS Code workspaces pre-wired with four coding agents (Claude Code, Codex, omp, and dsh).',
        'ZFS ARC Tuning & cgroup v2 Elastic Memory Guard: Capped ZFS ARC at 8 GiB so filesystem cache cannot starve host memory, and built cgroup-burst-guard to grant 60-minute 4.4 → 8.0 GiB memory bursts above 4.05 GiB when host headroom stays ≥ 12 GiB—stress-tested to 6.21 GiB peak with zero OOM and 62-second automatic reclamation on idle.',
        'Zero-Trust Egress ACL & SSRF Isolation: Enforced strict egress policies blocking inter-container lateral traffic, cloud instance metadata endpoints (IMDS), private subnets, and 50+ external LLM API and tunneling domains while allowing read-only package/docs mirrors.',
        'Host-Managed Zero-Key WebSearch MCP: Stored third-party search credentials exclusively on the host (0600 permissions) behind a read-only WebSearch MCP gateway with automatic provider fallback (parallel → bing_rss), preventing secret leakage inside contestant containers.',
      ],
      stack: ['Incus (Unprivileged)', 'ZFS CoW / ARC Tuning', 'Linux cgroup v2', 'Python / systemd', 'Caddy / ACL Proxy', 'MCP (WebSearch)', 'code-server'],
      links: {
        repo: 'https://github.com/Suiseiseki-2016/cgroup-burst-guard',
        post: '/posts/running-36-ai-coding-sandboxes-without-kvm',
        resume: '/resume',
      },
    },
    case3: {
      id: 'case-3',
      tag: 'FLAGSHIP CASE 03 · LLM GATEWAY, TELEMETRY & DISTRIBUTED AGENTS',
      title: 'LLM Multi-Protocol Streaming Normalizer, 50+ GiB Telemetry & Multi-Agent Systems',
      subtitle:
        'Production LLM Compatibility Proxy + Bounded-Memory Trajectory Archival + Metabit Distributed Multi-Agent Engineering',
      metrics: [
        { value: '702k+ Events', label: 'Indexed in 45.25 GB zlib SQLite on an 8 GiB RAM VM' },
        { value: '51.6 → 13.85 GiB', label: 'Idempotent SHA-256 Trajectory Archive (3.73:1 gzip, 0 OOM)' },
        { value: '36 / 36 Verified', label: 'Blue/Green Gateway & PG/Redis Whitelist Coherence' },
        { value: 'Multi-Node', label: 'Distributed Multi-Agent RPC Auth & Lifecycle (Metabit)' },
      ],
      challenge:
        'Production coding-agent stacks fail across subtle SSE protocol mismatches (broken Anthropic streaming indices, colliding OpenAI parallel tool-call indices), SQL/Redis cache divergence under strict token budgets, and multi-gigabyte audit telemetry on memory-constrained nodes.',
      points: [
        'Zero-Inbound Userspace Bridge & Strict Gateway: Deployed userspace Tailscale (--tun=userspace-networking --shields-up) coupled with a Caddy path whitelist allowing only /v1/* and pricing endpoints without exposing public inbound ports.',
        'Multi-Protocol SSE Stream Normalization: Engineered AnthropicSSENormalizer (fixing streaming SSE event indices to eliminate Claude Code mid-stream drops) and ChatCompletionsSSENormalizer (rewriting upstream parallel tool-call index: 0 collisions that break JSON argument stitching across coding agents).',
        'Blue/Green Ops & 50+ GiB Trajectory Telemetry: Operated Blue/Green LLM gateway instances, audited PostgreSQL + Redis TTL cache coherence across 36 whitelisted API tokens, and maintained 702,828+ zlib-compressed dialogue events (45.25 GB SQLite) with idempotent SHA-256-verified archival (139,407 records, 51.61 GiB → 13.85 GiB, 0 OOM on an 8 GiB VM).',
        'Distributed Multi-Agent Systems (Metabit): Architected cross-machine agent communication protocols, multi-node permission & credential RPC interfaces, unified background task lifecycle management, and progressive on-demand Skill exposure.',
      ],
      stack: ['Python / FastAPI', 'SSE Stream Normalizers', 'Userspace Tailscale', 'PostgreSQL / Redis', 'SQLite (zlib)', 'Distributed RPC Auth'],
      links: {
        repo: 'https://github.com/Suiseiseki-2016/llm-sse-normalizer',
        post: '/posts/fixing-streaming-sse-protocol-bugs-for-coding-agents',
        resume: '/resume',
      },
    },
    security: {
      id: 'security',
      tag: 'MODULE 04 · AI SECURITY & RED TEAMING',
      title: 'Adversarial VLM Exploitation & Large-Scale Infrastructure Threat Modeling',
      cards: [
        {
          badge: 'VLM ADVERSARIAL ML · PGD',
          title: 'Shadow in the Pixels: Targeted PGD Attack on Qwen2.5-VL',
          summary:
            'Demonstrated white-box targeted adversarial attacks against Qwen2.5-VL-3B-Instruct on a single 16 GB RTX 5060Ti (bfloat16). Computed l∞-bounded projected gradient descent (PGD) pixel perturbations invisible to human inspection that deterministically hijack semantic model output, paired with actionable mitigations (adversarial training, JPEG/crop input sanitization, multi-model consensus).',
          tags: ['PyTorch', 'Qwen2.5-VL-3B', 'bfloat16 Gradients', 'PGD l∞'],
          links: [
            { label: 'Write-up', to: '/posts/shadow-in-the-pixels', internal: true },
            { label: 'qwenvl_hacker Repo', to: 'https://github.com/Suiseiseki-2016/qwenvl_hacker', internal: false },
          ],
        },
        {
          badge: 'INFRASTRUCTURE FORENSICS · HPC',
          title: '10 PB HPC Breach Deconstruction: Trust Boundaries & Exfiltration Physics',
          summary:
            'Technical feasibility audit of the claimed 10 PB NSCC-TJ breach from public HPC documentation: mapped RHEL 7.2 login nodes, SSL VPN + SSH entry surfaces, 56 Gb/s InfiniBand ConnectX FDR, and shared Lustre /THL8 storage lacking compute-storage isolation. Modeled egress physics (16.5d @ 56 Gb/s full rate vs ~56d @ 5% stealth rate masked inside MPI/checkpoint traffic) and 10 XMR ransom anomalies.',
          tags: ['HPC Architecture', 'Lustre /THL8', 'Exfiltration Modeling', 'Threat Intel'],
          links: [{ label: 'Read Analysis', to: '/posts/nscc-tj-breach-analysis', internal: true }],
        },
      ],
      credentials: [
        'Black Hat 2024 Arsenal (2nd Author) — LIBIHT: Cross-platform Intel LBR/BTS hardware branch-trace library',
        'Tencent Basic Security Researcher (2024.07–2026.03) — LLM NDR traffic triage, 3 Chinese patents (2024080026CN, 2024080041CN, 2024080225CN), Claude Agent SDK vuln reproduction pipeline, live Red/Blue AI target compromise',
        'Competitive Security & Algorithms — 2026 AliCloud CTF Finals #8, 2024 JingQi CTF #6, 2023 ICPC Regional Hefei Gold, NOI Silver (2021, 2022), APIO Gold (2022)',
      ],
    },
    consulting: {
      id: 'consulting',
      tag: 'SELECTED CONSULTING · ASYNC-FIRST FIXED-SCOPE SPRINTS',
      title: 'Bounded Engineering Sprints (Contra / Direct)',
      subtitle:
        'Available for narrow, high-leverage AI systems and security sprints delivered asynchronously with reproducible unit tests and clean PRs — scoped around fixed deliverables, not full-time recruiting.',
      sprints: [
        {
          badge: '$400–$800 · 3–5 DAYS',
          title: 'Production MCP Server & Tool-Safety Hardening',
          summary:
            'Converge bloated MCP tool schemas into clean orthogonal contracts (stdio & Streamable HTTP), add progressive disclosure, enforce two-step write confirmation gates, and isolate tenant credentials.',
          deliverables: ['Clean MCP server / PR', 'Auth & write-gate tests', 'Client setup docs (Claude / Cursor / Codex)'],
        },
        {
          badge: '$400–$800 · 2–4 DAYS',
          title: 'LLM Proxy, SSE Streaming & Tool-Call Debugging',
          summary:
            'Eliminate mid-stream coding-agent failures across multi-provider gateways: Anthropic block-index gaps, OpenAI parallel tool-call index collisions, 4 KiB SSE buffering stalls, and per-tenant rate fairness.',
          deliverables: ['Streaming normalizer patch', 'Reproducible socket test suite', 'Latency & error-handling report'],
        },
        {
          badge: '$500–$900 · 3–5 DAYS',
          title: 'AI Sandbox Isolation & Multimodal Cost Audit',
          summary:
            'Harden multi-tenant coding sandboxes (Incus/Docker, cgroup v2 elastic limits, ZFS ARC, egress/IMDS-SSRF isolation) or slash video/document LLM spend with zero-disk streaming and deterministic alignment.',
          deliverables: ['Architecture & threat audit', 'Hardening scripts / guardrails', 'Before/after benchmark metrics'],
        },
      ],
      note: 'Async-first workflow · Written scope & acceptance criteria before kickoff · GitHub PR + runnable test verification.',
      ctaEmail: 'Email to Scope a Sprint →',
      ctaResume: 'View Full Resume',
      ctaGithub: 'GitHub',
    },
  },
  zh: {
    langLabel: '中文',
    eyebrow: '工程作品集 · AI 系统 · 系统与安全研究',
    heroTitle: '吴迪 (Aeolus Wu) — AI 系统、全栈产品工程与安全研究员',
    heroSubtitle:
      '专注于零落盘多模态流式管道、生产级 Model Context Protocol (MCP) 服务端、Rust 多智能体编排与大模型对抗安全。个人代表工程展示、开源项目与选择性独立技术咨询（Contra / HN）。',
    badges: [
      '北京大学 · 信息与计算科学 & 心理双学位',
      '乾象投资 (Metabit) · 分布式多 Agent 系统',
      '腾讯 · 基础安全研究员',
      'Black Hat 2024 Arsenal (LIBIHT)',
      'ICPC 区域赛金牌 · NOI 银牌',
    ],
    ctaPrimary: '打开免登录交互笔记 Demo →',
    ctaResume: '完整简历',
    ctaGithub: 'GitHub',
    ctaEmail: '邮件联系',
    navQuick: [
      { id: 'case-1', label: '01 · 多模态流式管道与 MCP' },
      { id: 'case-2', label: '02 · 多租户 AI 编程沙箱平台' },
      { id: 'case-3', label: '03 · LLM 协议代理、轨迹遥测与多 Agent' },
      { id: 'security', label: '04 · AI 安全与红队攻防' },
      { id: 'consulting', label: '05 · 专项技术咨询' },
    ],
    labels: {
      challenge: '核心工程痛点',
      architecture: '系统架构与算法实现',
      outcomes: '量化工程指标',
      mcpContract: '收敛设计的 7 个正交 MCP 工具（stdio & Streamable HTTP）',
      demoMediaTitle: '16:9 无声交互演示（脱敏循环 GIF）',
      archDiagramTitle: '端到端流式处理与 MCP 安全架构图（纯静态矢量）',
      sandboxDiagramTitle: '多租户沙箱隔离、零信任出口与网关遥测架构图（脱敏静态矢量）',
      openInteractiveDemo: '进入免登录静态课程笔记 Demo',
      openLiveApp: '在线云端工作台 (pku.aeoluswu.info)',
      readWriteup: '阅读工程长文',
      viewRepo: 'GitHub 开源仓库',
      trackRecordTitle: '安全工程实践与攻防研究背书',
    },
    case1: {
      id: 'case-1',
      tag: '核心案例 01 · 多模态流式管道与生产级 MCP 服务',
      title: '零落盘多模态视频笔记管道与生产级 MCP Server',
      subtitle:
        'PKU All in One (pku-course-sync) — 面向北京大学 Blackboard 教学网的 MIT 开源 BYOK 学习工作台与 MCP 服务',
      metrics: [
        { value: '32 → 9', label: '单讲 LLM 调用（成本降 ~90%，实测单讲 ~¥0.5，45.6s 完成）' },
        { value: '32 MiB', label: '有界流式内存封顶（零落盘 HLS / Range 拆轨）' },
        { value: '18 → 7', label: '正交 MCP 工具收敛（双步 confirm_submit 安全门控）' },
        { value: 'd ≤ 0.55', label: 'Sobel 边缘 + Viterbi DP 课件页码对齐门限' },
      ],
      traction: {
        label: '校内实网运营数据 · PKU.AEOLUSWU.INFO',
        items: [
          '117 注册用户',
          '106 月活 (MAU) · 59 周活 (WAU)',
          '峰值 31 DAU',
          '58% 核心功能深度使用',
          '127+ 讲精细整理',
          '单讲 LLM 成本约 ¥0.5',
          '已跑通真实付费转化',
        ],
      },
      challenge:
        '一节两小时高校课堂录像达 1–2 GB，混合加密 HLS、百页 PDF 课件与机位各异的黑板推导。传统工具需要先把视频下载落盘，用脆弱的文本 RAG 瞎猜 PPT 页码，且笔记被封闭在网页内无法接入个人 AI 编程工作流。',
      pillars: [
        {
          title: '零落盘纯内存流式解码与并发缓存',
          body: '针对 PyAV 实现两类内存 file-like 流包装器：_HlsMemoryStream 通过有界预取滑动窗口 max(workers*2, 4) 拉取并解密 .ts 分片，消费完毕立即释放内存；_HttpRangeMemoryStream 采用 4 MiB × 8 块 LRU 缓存（32 MiB 封顶，拒绝 >64 MiB 非 Range 无界流防 OOM）。长视频开启 skip_frame="NONKEY"，单遍拆出单声道 ASR 分段（30 分钟短效签名并在 finally 销毁），配合 sha256(course_id :: recording_signature) 实现同课共享底座缓存。',
        },
        {
          title: 'Sobel 边缘 + Viterbi DP 课件对齐与黑板极性裁剪',
          body: '以 pypdfium2 (0.5x) + cv2.INTER_AREA 抗混叠降采样至 256×144 提取 Sobel 梯度签名，配合 Viterbi DP（前翻 0.004、回翻 0.02、跨文件 0.15）和保守拒绝阈 _ACCEPT_DISTANCE = 0.55 宁缺毋滥对齐页码（并通过 np.fromfile + cv2.imdecode 修复 Windows 中文路径）。板书识别通过拼接缝检测过滤死画面 PiP，利用 Top-Hat / Black-Hat 正负极性不对称性在 6×12 网格裁剪连续板面，遇到邻近投影白幕自动停止（每讲上限 6 帧）。',
        },
        {
          title: '两阶段可核验笔记生成与事实纠偏',
          body: '所有时间戳 source_span 由程序按源转写计算而非模型估算。按 180–600s 完整教学模块切分后并发精写并断点缓存（.notes-parts），写作阶段接入对应页码课件正文做事实纠偏——单讲调用从 32 次降至 9 次（总耗时 45.6s，成本降 ~90%），成功将 ASR 误听的 DES S 盒「8 位输入」对照第 57 页纠正为「6 位输入→4 位输出」。',
        },
        {
          title: '7 个正交 MCP 工具与凭据分片安全设计',
          body: 'Tauri 2 + FastAPI + BYOK（支持 DeepSeek/OpenAI/百炼/Ollama 与本地 faster-whisper），并将 MCP 工具从 18 个收敛至 7 个正交接口（同时支持本地 stdio 与云端 Streamable HTTP）。强制渐进式披露（先调 read_lecture(lecture="") 看目录）与写操作 confirm_submit=False 双步确认门控；多租户目录 0700 隔离，采用 PBKDF2-HMAC-SHA256（31 万次）+ AES-256-GCM 与服务端/HttpOnly Cookie 分片派生保护凭据。',
        },
      ],
      mcpTools: [
        { name: 'list_courses', desc: '列出已同步课程、精炼讲次进度与作业概况' },
        { name: 'read_lecture', desc: '渐进读取：lecture="" 先看章节目录，再取精炼讲义、口述考点与板书 OCR' },
        { name: 'search_course_knowledge', desc: '跨讲义、课件、作业与转写文本的全文检索' },
        { name: 'read_course_material', desc: '按页码区间提取 PDF / ZIP / DOCX / PPTX 等课程材料' },
        { name: 'get_assignments_and_grades', desc: '查询作业 DDL、实时拉取 Blackboard 成绩与回执或解析在线测验' },
        { name: 'submit_course_work', desc: 'confirm_submit=False 先做命名与截止时间预检，确认后再正式提交' },
        { name: 'organize_course_content', desc: '触发单讲/批量转写整理、AI 考前精炼或本地带水印 PDF 导出' },
      ],
      stack: ['Python 3.11', 'FastAPI', 'PyAV', 'OpenCV / pypdfium2', 'Tauri 2 (Rust)', 'MCP (stdio / Streamable HTTP)', 'AES-256-GCM'],
      links: {
        demo: '/showcase/lecture-note',
        liveApp: 'https://pku.aeoluswu.info',
        repo: 'https://github.com/Suiseiseki-2016/PKU-All-in-One',
        post: '/posts/pku-all-in-one',
      },
      demoMedia: {
        src: '/media/pku-all-in-one-demo.gif',
        type: 'gif',
        dropInPath: 'frontend/public/media/pku-all-in-one-demo.gif',
      },
    },
    case2: {
      id: 'case-2',
      tag: '核心案例 02 · 多租户 AI 编程沙箱基础设施',
      title: '多租户 AI 编程沙箱集群与零信任出口/MCP 网关',
      subtitle: '京华杯智能体比赛沙箱底座 — 无 /dev/kvm 条件下单机 36 路隔离 Web IDE + 四端 AI Agent 环境',
      metrics: [
        { value: '36 路隔离', label: '单机非特权 Incus + ZFS CoW 沙箱（无 /dev/kvm）' },
        { value: '4.4 → 8.0 GiB', label: 'cgroup v2 弹性内存突发（零 OOM，空闲 62s 自动回收）' },
        { value: '8 GiB 封顶', label: 'ZFS ARC 限额调优（释放 ~30 GiB 突发安全余量）' },
        { value: '50+ 域名拦截', label: '严禁横向互访与外部大模型直连；宿主机零密钥 MCP' },
      ],
      challenge:
        '在无硬件嵌套虚拟化（/dev/kvm）的云主机上并发运行几十个自主编程智能体，极易遭遇容器横向渗透、云元数据 SSRF、选手绕过网关外泄流量、编译高峰期 OOM 杀进程以及第三方 API Key 泄漏等生产问题。',
      points: [
        '非特权沙箱与秒级快照克隆：基于 Incus 非特权容器（独立 UID 段映射 security.idmap.isolated=true）与 ZFS CoW 黄金只读快照，单机秒级交付 36 套相互隔离的 browser VS Code + Claude Code / Codex / omp / dsh 环境。',
        'ZFS ARC 调优与 cgroup v2 弹性突发守护：锁定 zfs_arc_max=8 GiB 防止文件系统缓存吃光内存；自研 cgroup-burst-guard 守护进程在容器非可回收内存越过 4.05 GiB 且宿主机余量 ≥ 12 GiB 时动态放宽至 8 GiB（60 分钟租期），实测压测至 6.21 GiB 全程零 OOM 并在空闲 62 秒后自动回收回基线。',
        '零信任出口 ACL 与 SSRF 封堵：默认封锁容器间横向流量、云实例元数据接口（IMDS）、私网段及 50+ 外部大模型与内网穿透域名，仅放行白名单受控代理与只读镜像源。',
        '宿主机零密钥 WebSearch MCP 网关：API Key 仅以 0600 权限保存在宿主机侧，容器内零密钥接触；内置 parallel → bing_rss 自动降级与只读 /v1/fetch 代理，统一以 MCP 形态接入四款编程 Agent。',
      ],
      stack: ['Incus (Unprivileged)', 'ZFS CoW / ARC 调优', 'Linux cgroup v2', 'Python / systemd', 'Caddy / ACL 代理', 'MCP (WebSearch)', 'code-server'],
      links: {
        repo: 'https://github.com/Suiseiseki-2016/cgroup-burst-guard',
        post: '/posts/running-36-ai-coding-sandboxes-without-kvm',
        resume: '/resume',
      },
    },
    case3: {
      id: 'case-3',
      tag: '核心案例 03 · LLM 协议代理、轨迹遥测与分布式多 Agent',
      title: 'LLM 多协议流式兼容代理、50+ GiB 轨迹遥测与分布式多 Agent',
      subtitle: 'SSE 流式协议规范化兼容层 + 8 GiB 节点幂等归档体系 + 乾象投资 (Metabit) 分布式 Agent 架构',
      metrics: [
        { value: '702k+ 事件', label: '8 GiB 内存节点稳定索引 45.25 GB zlib 压缩 SQLite' },
        { value: '51.6 → 13.85 GiB', label: 'SHA-256 幂等轨迹归档（gzip 压缩比 3.73:1，零 OOM）' },
        { value: '36 / 36 全通过', label: '蓝绿网关切换与 PostgreSQL / Redis 模型白名单一致性校验' },
        { value: 'Multi-Node', label: '跨机 RPC 凭证鉴权与后台任务全生命周期管理（Metabit）' },
      ],
      challenge:
        '多客户端混用 Anthropic / OpenAI / Responses 协议时频繁因上游流式索引异常崩溃；同时在高并发配额场景下容易出现 SQL/Redis 缓存分裂，且 8 GiB 低配节点需在机械盘上持久化超过 50 GiB 的完整对话轨迹。',
      points: [
        '零公网入站 Userspace 加密桥接：通过 Tailscale userspace-networking（--shields-up）与宿主机网关打通点对点转发，Caddy 严格放行 /v1/* 与计费接口，无须暴露上游公网入站端口。',
        'SSE 多协议流式规范化兼容层：自研 AnthropicSSENormalizer 修复流式事件索引错位（根治 Claude Code 中途断流报错），以及 ChatCompletionsSSENormalizer 修正上游并行 Tool Calling 复用 index: 0 导致的 JSON 拼接崩溃，并统一转换 /v1/responses 工具与角色格式。',
        '蓝绿网关运维与 50+ GiB 轨迹归档：运维蓝绿双活网关，定位修复 PG 与 Redis 进程内缓存延迟（完成 36 账号模型白名单全量同构复验）；在 8 GiB VM 上稳定支撑 702,828+ 条轨迹索引并完成幂等 SHA-256 归档（139,407 条记录，51.61 GiB 压缩至 13.85 GiB，全程零 OOM）。',
        '分布式多 Agent 生产落地（乾象投资 Metabit）：设计多 Agent 协同网络通信协议、多机权限与凭证管理 RPC 接口、后台任务（Background Task）统一调度与资源回收机制，以及 Skill 逐层按需暴露缓存优化。',
      ],
      stack: ['Python / FastAPI', 'SSE 流式协议兼容层', 'Userspace Tailscale', 'PostgreSQL / Redis', 'SQLite (zlib)', '分布式 RPC 鉴权'],
      links: {
        repo: 'https://github.com/Suiseiseki-2016/llm-sse-normalizer',
        post: '/posts/fixing-streaming-sse-protocol-bugs-for-coding-agents',
        resume: '/resume',
      },
    },
    security: {
      id: 'security',
      tag: '模块 04 · AI 安全与红队攻防研究',
      title: '多模态模型定向对抗攻击与超算基础设施攻击链解构',
      cards: [
        {
          badge: 'VLM 对抗安全 · PGD',
          title: 'Shadow in the Pixels：Qwen2.5-VL 定向对抗攻击面',
          summary:
            '在单张 16 GB RTX 5060Ti（bfloat16）本地环境下复现针对 Qwen2.5-VL-3B-Instruct 的白盒投影梯度下降（PGD）定向攻击：在人眼不可察觉的 l∞ 像素扰动预算下劫持多模态输出语义，并系统探讨对抗训练、JPEG/随机裁剪预处理清洗与多模型集成校验等工程防御边界。',
          tags: ['PyTorch', 'Qwen2.5-VL-3B', 'bfloat16 梯度反传', 'PGD l∞'],
          links: [
            { label: '阅读实验报告', to: '/posts/shadow-in-the-pixels', internal: true },
            { label: 'qwenvl_hacker 仓库', to: 'https://github.com/Suiseiseki-2016/qwenvl_hacker', internal: false },
          ],
        },
        {
          badge: '基础设施安全 · 攻击链解构',
          title: '10 PB，10 门罗币：超算中心数据外泄链条与带宽可行性建模',
          summary:
            '基于公开 HPC 技术架构解构超算集群安全边界：还原 RHEL 7.2 登录节点、SSL VPN + SSH 双层入口、56 Gb/s InfiniBand 互联与“计算存储未分离”的共享 Lustre /THL8 风险面，结合 10 PB 外泄时间窗量化建模（满速 9–16.5 天 vs 5% 隐蔽流量 ~56 天混入 MPI/Checkpoint 噪音）剖析 10 XMR 低索价背后的威胁情报疑点。',
          tags: ['HPC 架构', 'Lustre /THL8', '外泄带宽建模', '威胁分析'],
          links: [{ label: '阅读技术解构', to: '/posts/nscc-tj-breach-analysis', internal: true }],
        },
      ],
      credentials: [
        'Black Hat 2024 Arsenal 第二作者 — LIBIHT：跨平台 Intel LBR / BTS 硬件分支追踪库',
        '腾讯基础安全研究员（2024.07–2026.03）— 大模型 NDR 告警自动研判、3 项已申请中国发明专利（2024080026CN / 2024080041CN / 2024080225CN）、Claude Agent SDK 自动化漏洞复现 Pipeline、护网独立攻克 AI 靶标',
        '高阶攻防与算法竞赛 — 2026 阿里云 CTF 决赛第 8 名、2024 京麒 CTF 决赛第 6 名、2023 ICPC 合肥金牌、2021/2022 NOI 银牌、2022 APIO 国际金牌',
      ],
    },
    consulting: {
      id: 'consulting',
      tag: '选择性技术咨询 · 异步优先固定范围短周期交付',
      title: '固定范围专项工程交付（Contra / 直接对接）',
      subtitle:
        '承接边界清晰、高杠杆的 AI 系统排障、MCP 安全硬化与沙箱工程短周期冲刺，仅接受异步可复现单测 + GitHub PR 交付，不求职全职岗位。',
      sprints: [
        {
          badge: '$400–$800 · 3–5 天',
          title: '生产级 MCP Server 架构收敛与安全硬化',
          summary:
            '将臃肿失控的 MCP 工具集收敛为正交契约（stdio & Streamable HTTP），加入渐进式披露、写操作双步确认门控与多租户凭据隔离。',
          deliverables: ['Clean MCP 服务端 / PR', '鉴权与写入门控测试', 'Claude / Cursor / Codex 接入文档'],
        },
        {
          badge: '$400–$800 · 2–4 天',
          title: 'LLM 网关、SSE 流式传输与 Tool-Call 协议排障',
          summary:
            '根治多模型聚合网关下编码 Agent 中途报错：Anthropic block 索引缺口、OpenAI 并行 tool-call index: 0 碰撞、4 KiB SSE 缓冲卡顿与单租户公平限流。',
          deliverables: ['流式规范化兼容补丁', '可复现 Socket 测试套件', '延迟与异常边界分析报告'],
        },
        {
          badge: '$500–$900 · 3–5 天',
          title: 'AI 沙箱隔离加固与多模态链路降本审计',
          summary:
            '多租户编程沙箱加固（Incus/Docker、cgroup v2 弹性限额、ZFS ARC 调优、出口/IMDS-SSRF 隔离），或通过零落盘流式管道与确定性对齐大幅压降视频/文档 LLM 账单。',
          deliverables: ['系统架构与威胁面审计', '加固脚本 / 防护守护组件', '前后对照基准压测指标'],
        },
      ],
      note: '异步优先协作 · 开工前书面锁定范围与验收口径 · GitHub PR + 可运行单元测试交付。',
      ctaEmail: '发邮件沟通交付范围 →',
      ctaResume: '查看完整简历',
      ctaGithub: 'GitHub',
    },
  },
}
