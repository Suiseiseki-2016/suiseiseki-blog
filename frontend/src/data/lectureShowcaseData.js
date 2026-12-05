export const SHOWCASE_DATA = {
  en: {
    banner: {
      badge: '100% Static Sanitized Demo · Zero Login · Zero Backend Calls',
      pkuLabel: 'Peking University students: use live workspace',
      pkuHref: 'https://pku.aeoluswu.info',
      ossLabel: 'External developers: MIT Local BYOK Repo',
      ossHref: 'https://github.com/Suiseiseki-2016/PKU-All-in-One',
      backWork: '← Back to Portfolio (/work)',
    },
    courseMeta: {
      courseCode: 'CS-ALGO-2026 (Sanitized Synthetic Example)',
      courseName: 'Algorithm Design & Analysis',
      lectureTitle: 'Lecture 07: Dynamic Programming, Viterbi Optimal Path & Master Theorem',
      duration: '62 min · 4 Teaching Modules · 36 Slides Indexed',
      pipelineBadge: 'Zero-Disk PyAV Stream + Sobel/Viterbi DP + 2-Stage Grounded Notes',
    },
    timelineTitle: 'Lecture Timeline & Slide Sync',
    jumpMcpLabel: 'Jump to 7-Tool MCP Inspector ↓',
    oralHighlights: {
      title: 'Oral Exam Priorities & Instructor Cues (Synthesized)',
      copyBtn: 'Copy AI Study Prompt',
      copiedBtn: 'Copied!',
      promptText:
        'Based on Lecture 07 (Dynamic Programming, Viterbi Optimal Path, and Master Theorem) and aligned slides P.12-P.31, quiz me with 3 derivation questions focusing on: (1) why greedy choice fails when transition cost T(i->j) is non-uniform, (2) proving O(T*S^2) DP state complexity, and (3) checking the regularity condition a*f(n/b) <= c*f(n) in Case 3 of the Master Theorem.',
      bullets: [
        'Exam Focus 1 [14:20–31:45]: Expect a recurrence-formulation question where local greedy slide matching fails—derive dp[t][j] cleanly with backpointers.',
        'Exam Focus 2 [31:45–48:10]: Do not skip the Master Theorem Case 3 regularity check a·f(n/b) ≤ c·f(n); gap functions like n·log(n) vs n^1 require careful verification.',
        'Homework Tip [48:10–62:30]: Submit Problem Set 03 as a clean PDF named according to the assignment checklist; always verify dry-run preflight before final submission.',
      ],
    },
    logicChainTitle: 'Core Logic Chain (Click node to jump)',
    logicChain: [
      {
        step: '1. Substructure',
        targetId: 'sec-1',
        title: 'Optimal Substructure & Overlapping Subproblems',
        detail: 'Why naive recursion explodes to O(S^T) while memoization collapses states onto a DAG.',
      },
      {
        step: '2. Viterbi DP',
        targetId: 'sec-2',
        title: 'Minimum-Cost Path over Sequence Trellis',
        detail: 'Combine per-frame Sobel distance E(t,j) with asymmetric transition penalties T(i->j).',
      },
      {
        step: '3. Divide & Conquer',
        targetId: 'sec-3',
        title: 'Master Theorem & Recursion-Tree Balance',
        detail: 'Compare leaf work n^(log_b a) against root combine cost f(n) across all 3 regimes.',
      },
      {
        step: '4. Grounding Gate',
        targetId: 'sec-4',
        title: 'Conservative Rejection & Slide Verification',
        detail: 'Use d <= 0.55 acceptance gating so ambiguous frames stay unlinked instead of hallucinating.',
      },
    ],
    sections: [
      {
        id: 'sec-1',
        timeRange: '00:00 – 14:20',
        slideRef: 'Slide P.12',
        sobelDistance: '0.19',
        title: '1. Optimal Substructure & State-Space DAG Formulation',
        summary:
          'Dynamic programming applies when a global optimum decomposes into optimal solutions of overlapping subproblems arranged as a directed acyclic graph (DAG).',
        paragraphs: [
          'Unlike independent divide-and-conquer branches, sequence optimization revisits identical suffix or prefix states exponentially many times under brute force. Indexing states by (time step t, discrete state j) turns an exponential search tree into a layered DAG of size T × S.',
          'Crucially, the Markov transition cost depends only on the immediate predecessor state i and current state j, keeping state transitions history-independent once dp[t-1][i] is finalized.',
        ],
        proofCard: {
          title: 'State-Space Reduction: Brute Force vs Memoized Trellis',
          intuition:
            'Two paths that reach the same state j at time t share the exact same future transitions; only the cheaper prefix needs to survive.',
          steps: [
            {
              text: 'Brute force enumerates all S^T sequences across T frames and S candidate slide states:',
              tex: '\\text{Cost}_{\\text{naive}} = \\Omega(S^T)',
            },
            {
              text: 'Collapsing prefixes into equivalence classes dp[t][j] reduces computation to S predecessor checks per cell:',
              tex: '\\text{Cost}_{\\text{DP}} = \\Theta(T \\cdot S^2), \\quad \\text{Space} = \\Theta(T \\cdot S)',
            },
          ],
        },
      },
      {
        id: 'sec-2',
        timeRange: '14:20 – 31:45',
        slideRef: 'Slide P.18',
        sobelDistance: '0.21',
        title: '2. Viterbi Optimal Path & Asymmetric Transition Penalties',
        summary:
          'Aligning noisy lecture keyframes against PDF slides is an instance of shortest-path DP over a trellis with asymmetric forward/backward transition costs.',
        paragraphs: [
          'Each confident keyframe emits a normalized edge-correlation distance E(t, j) = 1 - cos_sobel(frame_t, slide_j). Taking argmin_j E(t, j) independently per frame flickers wildly whenever a speaker briefly blocks part of the projector screen.',
          'Viterbi DP enforces temporal coherence: normal forward page flips incur near-zero penalty (0.004), backward recaps cost 0.02, and switching decks costs 0.15—suppressing single-frame noise without blocking real backward reviews.',
        ],
        proofCard: {
          title: 'Bellman Recurrence & Backpointer Reconstruction',
          intuition:
            'Because edge costs are additive and stage indices strictly increase, the minimum-cost path to (t, j) must extend an optimal path to some (t-1, i).',
          steps: [
            {
              text: 'Define the minimum cumulative cost ending at state j at step t:',
              tex: 'dp[t][j] = E(t, j) + \\min_{i \\in [1..S]} \\big(dp[t-1][i] + T(i \\to j)\\big)',
            },
            {
              text: 'Store argmin i in parent[t][j] and backtrack from argmin_j dp[T][j] in O(T) time:',
              tex: 's_t^* = \\text{parent}[t+1][s_{t+1}^*], \\quad t = T-1, \\dots, 1',
            },
          ],
        },
        boardBlock: {
          variant: 'viterbi',
          caption: 'Cropped Chalkboard Panel #1 · Extracted via 6×12 Top-Hat Polarity Grid',
          vlmLatex: 'dp[t][j] = E(t,j) + \\min_i \\big(dp[t-1][i] + T(i \\to j)\\big)',
          vlmTranscript:
            'VLM Chalkboard OCR: Bellman recurrence written on center-left green panel; projector screen edge cleanly excluded at column 9.',
          slideTitle: 'Slide P.18 — Sequence Alignment via Viterbi Trellis',
          slideBullets: [
            'Emission cost: 1 - normalized Sobel correlation on 256×144 canvas',
            'Transition matrix: forward=0.004, stay=0.0, back=0.02, deck_jump=0.15',
            'Backtracking recovers global optimal slide sequence in O(T)',
          ],
        },
      },
      {
        id: 'sec-3',
        timeRange: '31:45 – 48:10',
        slideRef: 'Slide P.24',
        sobelDistance: '0.24',
        title: '3. Divide-and-Conquer Recurrences & the Master Theorem',
        summary:
          'Asymptotic bounds for T(n) = a·T(n/b) + f(n) hinge on comparing the branching leaf count n^(log_b a) against root-level work f(n).',
        paragraphs: [
          'Summing work across log_b(n) recursion levels produces a geometric series whose dominant term sits either at the leaves (Case 1), uniformly across every level (Case 2), or at the root (Case 3).',
          'A classic pitfall occurs in Case 3 when f(n) grows polynomially faster than n^(log_b a) yet fails the regularity condition a·f(n/b) ≤ c·f(n) for some constant c < 1.',
        ],
        proofCard: {
          title: 'Three Regimes of the Master Theorem',
          intuition:
            'Think of a tug-of-war between leaf proliferation a^(log_b n) = n^(log_b a) and per-node combine cost f(n).',
          steps: [
            {
              text: 'Critical exponent comparing subproblem proliferation against branching factor:',
              tex: 'c_{\\text{crit}} = \\log_b a',
            },
            {
              text: 'Case 2 (balanced work across levels) accumulates an extra logarithmic factor:',
              tex: 'f(n) = \\Theta\\big(n^{c_{\\text{crit}}} \\log^k n\\big) \\implies T(n) = \\Theta\\big(n^{c_{\\text{crit}}} \\log^{k+1} n\\big)',
            },
          ],
        },
        boardBlock: {
          variant: 'master',
          caption: 'Cropped Chalkboard Panel #2 · Recursion Tree & 3 Asymptotic Cases',
          vlmLatex: 'T(n) = a\\,T(n/b) + f(n), \\quad c_{\\text{crit}} = \\log_b a',
          vlmTranscript:
            'VLM Chalkboard OCR: Level-by-level sum a^i f(n/b^i) balanced against leaf count n^(log_b a); regularity constraint boxed bottom-right.',
          slideTitle: 'Slide P.24 — Master Method & Regularity Condition',
          slideBullets: [
            'Case 1: Leaf-dominated when f(n) = O(n^(log_b a - ε))',
            'Case 2: Balanced tree adds log factor -> Θ(n^(log_b a) log^(k+1) n)',
            'Case 3: Root-dominated iff a·f(n/b) ≤ c·f(n) for c < 1',
          ],
        },
      },
      {
        id: 'sec-4',
        timeRange: '48:10 – 62:30',
        slideRef: 'Slide P.31',
        sobelDistance: '0.28',
        title: '4. Conservative Acceptance Gating & Verifiable Grounding',
        summary:
          'When an algorithm outputs citations (such as aligned slide numbers), abstaining on uncertain frames beats fabricating confident mismatches.',
        paragraphs: [
          'Before running Viterbi DP, frames whose minimum Sobel distance exceeds _ACCEPT_DISTANCE = 0.55 (e.g., chalkboard close-ups, terminal windows, or transition fades) are marked None and kept unlinked.',
          'Each generated summary paragraph stores deterministic source_span video timestamps computed in code—never estimated by the LLM—allowing one-click audit back to the source moment.',
        ],
        proofCard: {
          title: 'Precision-First Citation Guarantee',
          intuition:
            'Filtering non-slide frames before DP stops noisy desktop frames from forcing false transitions across adjacent slides.',
          steps: [
            {
              text: 'Only frame indices with a confident candidate slide enter the Viterbi pass:',
              tex: '\\mathcal{C} = \\{ t \\mid \\min_j (1 - \\cos_{\\text{sobel}}(f_t, s_j)) \\le 0.55 \\}',
            },
          ],
        },
      },
    ],
    boardControls: {
      original: 'Original',
      enhance: 'Enhance',
      invert: 'Invert (White)',
      vlmLabel: 'VLM Extracted LaTeX + Context',
      slideLabel: 'Sobel + Viterbi Aligned Slide',
    },
    mcpPanel: {
      title: 'MCP Server Tool-Call Inspector (Static Replay · 7 Orthogonal Tools)',
      subtitle:
        'See how Claude / Cursor / Codex query synced courses progressively without blowing context limits or mutating submissions without explicit confirmation.',
      requestLabel: 'Tool Call Arguments (JSON)',
      responseLabel: 'MCP Server Response (Sanitized Static Replay)',
      scenarios: [
        {
          id: 'progressive',
          tab: '1. Progressive Disclosure (read_lecture)',
          tool: 'read_lecture',
          summary: 'Step 1 calls lecture="" for a lightweight chapter index; Step 2 fetches only Lecture 07 refined notes & board OCR.',
          request: {
            tool: 'read_lecture',
            arguments: {
              course: 'CS-ALGO-2026',
              lecture: '',
              prefer_refined: true,
              include_extras: true,
            },
          },
          response: {
            course: 'Algorithm Design & Analysis (Sanitized)',
            mode: 'chapter_index',
            lectures: [
              { id: 'lec06', title: 'Greedy Exchange Arguments', refined: true, duration_min: 58 },
              { id: 'lec07', title: 'Dynamic Programming, Viterbi & Master Theorem', refined: true, duration_min: 62 },
            ],
            hint: 'Call read_lecture(course="CS-ALGO-2026", lecture="lec07") for full grounded notes.',
          },
        },
        {
          id: 'search',
          tab: '2. Cross-Course Search & Slide Check',
          tool: 'search_course_knowledge',
          summary: 'Retrieves exact timestamp anchors and aligned PDF slide page ranges before opening raw slides.',
          request: {
            tool: 'search_course_knowledge',
            arguments: {
              query: 'Master Theorem regularity condition',
              course: 'CS-ALGO-2026',
            },
          },
          response: {
            matches: [
              {
                source: 'lec07/refined_notes.md',
                source_span: '31:45–48:10',
                aligned_slide: 'Slides_Lec07.pdf#page=24',
                sobel_distance: 0.24,
                snippet: 'Case 3 holds iff a*f(n/b) <= c*f(n) for some c < 1 and sufficiently large n.',
              },
            ],
          },
        },
        {
          id: 'safety-gate',
          tab: '3. Two-Step Submit Gate (confirm_submit=False)',
          tool: 'submit_course_work',
          summary: 'Mandatory dry-run pre-check validates filename & deadline first; final submission is blocked unless confirm_submit=True.',
          request: {
            tool: 'submit_course_work',
            arguments: {
              course: 'CS-ALGO-2026',
              target_id: 'ps03_dp_viterbi',
              work_type: 'assignment',
              file_paths: ['./submissions/PS03_Algorithm_Design.pdf'],
              confirm_submit: false,
            },
          },
          response: {
            status: 'DRY_RUN_PRECHECK_ONLY',
            submitted: false,
            checks: {
              file_exists: true,
              extension_allowed: true,
              naming_rule: 'PASS (matches PDF checklist)',
              deadline_warning: 'Due in 38 hours',
            },
            next_action: 'Show this checklist to the user and invoke with confirm_submit=true only after explicit confirmation.',
          },
        },
      ],
    },
  },
  zh: {
    banner: {
      badge: '100% 纯静态脱敏演示 · 免登录秒开 · 零后端请求',
      pkuLabel: '校内同学请前往线上工作台',
      pkuHref: 'https://pku.aeoluswu.info',
      ossLabel: '外部开发者请前往 MIT 开源仓库体验本地 BYOK 版',
      ossHref: 'https://github.com/Suiseiseki-2016/PKU-All-in-One',
      backWork: '← 返回工程作品集 (/work)',
    },
    courseMeta: {
      courseCode: 'CS-ALGO-2026（公开基础课脱敏合成示例）',
      courseName: '算法设计与分析（Algorithm Design & Analysis）',
      lectureTitle: 'Lecture 07：动态规划、Viterbi 最优路径与分治主定理',
      duration: '约 62 分钟 · 4 个教学模块 · 已索引 36 页课件',
      pipelineBadge: '零落盘 PyAV 流式管线 + Sobel/Viterbi DP 对齐 + 两阶段有依据精炼',
    },
    timelineTitle: '课堂时间轴与课件对齐索引',
    jumpMcpLabel: '跳转至 7 工具 MCP 对话检查器 ↓',
    oralHighlights: {
      title: '本讲核心重点与老师口述提示（脱敏合成示例）',
      copyBtn: '复制 AI 追问 Prompt',
      copiedBtn: '已复制!',
      promptText:
        '请基于《算法设计与分析》Lecture 07（动态规划、Viterbi 最优路径与主定理）以及对齐课件 P.12–P.31，出 3 道推导自测题，重点考察：(1) 转移代价 T(i->j) 非均匀时为什么逐帧贪心会失效；(2) 证明 O(T·S^2) 状态复杂度；(3) 主定理第三种情形中正则条件 a·f(n/b) ≤ c·f(n) 的检验。',
      bullets: [
        '口述重点 1 [14:20–31:45]：期末大题常考「局部贪心为什么错」——要求写出带前驱指针 backpointer 的完整 dp[t][j] 转移方程。',
        '口述重点 2 [31:45–48:10]：套用主定理 Case 3 时绝对不能漏掉正则条件 a·f(n/b) ≤ c·f(n) 检验，注意递归树各层代价对比。',
        '作业提醒 [48:10–62:30]：第三次习题（Problem Set 03）建议导出版面清晰的 PDF，提交前务必核对命名规范与截止时间预检。',
      ],
    },
    logicChainTitle: '推导逻辑链（点击节点跳转对应正文）',
    logicChain: [
      {
        step: '1. 最优子结构',
        targetId: 'sec-1',
        title: '最优子结构与状态空间 DAG',
        detail: '理解为何暴力枚举呈 O(S^T) 指数爆炸，而状态合并将路径问题规约为分层 DAG。',
      },
      {
        step: '2. Viterbi 规划',
        targetId: 'sec-2',
        title: '网格上的最小代价序列对齐',
        detail: '把帧间 Sobel 距离 E(t,j) 与非对称翻页转移代价 T(i->j) 联合优化。',
      },
      {
        step: '3. 分治主定理',
        targetId: 'sec-3',
        title: '递归树平衡与三种渐进情形',
        detail: '比较叶子规模 n^(log_b a) 与合并代价 f(n) 决定时间复杂度主导项。',
      },
      {
        step: '4. 门限与可溯源',
        targetId: 'sec-4',
        title: '保守拒绝门槛与事实纠偏',
        detail: '以 d ≤ 0.55 过滤过渡模糊帧与非课件画面，宁缺毋滥避免张冠李戴。',
      },
    ],
    sections: [
      {
        id: 'sec-1',
        timeRange: '00:00 – 14:20',
        slideRef: '课件 P.12',
        sobelDistance: '0.19',
        title: '1. 最优子结构与分层 DAG 状态规约',
        summary:
          '当全局最优路径可以拆解为重叠子问题的最优前缀，且未来转移只依赖当前状态时，动态规划将指数级搜索树压平为多项式复杂度。',
        paragraphs: [
          '与子问题相互独立的分治不同，序列决策问题在暴力递归下会反复求解相同的后缀状态。以 (时间步 t, 离散状态 j) 为状态坐标，整个决策空间构成一张深度为 T、每层宽度为 S 的有向无环图（DAG）。',
          '只要转移代价只取决于上一时刻状态 i 与当前状态 j（无后效性），抵达 (t, j) 的所有历史路径中只需保留累计代价最小的那一条。',
        ],
        proofCard: {
          title: '状态空间复杂度对比：暴力枚举 vs 记忆化规划',
          intuition:
            '两条路径在时刻 t 汇合到同一状态 j 后，后续可选路径集合完全一致，劣质前缀可直接剪枝淘汰。',
          steps: [
            {
              text: '暴力穷举 T 个时间步、每步 S 个候选页码的所有路径：',
              tex: '\\text{Cost}_{\\text{naive}} = \\Omega(S^T)',
            },
            {
              text: '维护 dp[t][j] 并枚举前驱状态 i，时间复杂度降为线性乘以状态数平方：',
              tex: '\\text{Cost}_{\\text{DP}} = \\Theta(T \\cdot S^2), \\quad \\text{Space} = \\Theta(T \\cdot S)',
            },
          ],
        },
      },
      {
        id: 'sec-2',
        timeRange: '14:20 – 31:45',
        slideRef: '课件 P.18',
        sobelDistance: '0.21',
        title: '2. Viterbi 最优路径与非对称状态转移代价',
        summary:
          '把有遮挡、过曝的课堂关键帧精准对齐到百页 PDF 课件，本质上是带有非对称前后翻页惩罚的 Viterbi 最短路径问题。',
        paragraphs: [
          '每一帧对各页课件计算的 Sobel 边缘相关距离 E(t, j) = 1 - cos_sobel(frame_t, slide_j) 构成发射代价。如果只按单帧最小距离贪心匹配，老师走过投影幕布的瞬间就会导致页码剧烈跳变。',
          '引入 Viterbi 时序转移矩阵：正常向后翻页仅附加 0.004 极低代价，回翻温习附加 0.02，跨 PDF 文件切换附加 0.15，在抑制单帧噪声的同时保留真实的回看跳转。',
        ],
        proofCard: {
          title: 'Bellman 最优性方程与 O(T) 路径回溯',
          intuition:
            '由于路径代价满足可加性且时间步单调递增，到达 (t, j) 的最优路径必定是某条到达 (t-1, i) 的最优路径再接一步转移。',
          steps: [
            {
              text: '第 t 步停留在状态 j 的最小累计代价递推式：',
              tex: 'dp[t][j] = E(t, j) + \\min_{i \\in [1..S]} \\big(dp[t-1][i] + T(i \\to j)\\big)',
            },
            {
              text: '记录前驱指针 parent[t][j]，终点取最小后 O(T) 反向回溯全局最优页码序列：',
              tex: 's_t^* = \\text{parent}[t+1][s_{t+1}^*], \\quad t = T-1, \\dots, 1',
            },
          ],
        },
        boardBlock: {
          variant: 'viterbi',
          caption: '黑板局部裁剪 #1 · 6×12 Top-Hat 极性网格定位（自动避让右侧白幕）',
          vlmLatex: 'dp[t][j] = E(t,j) + \\min_i \\big(dp[t-1][i] + T(i \\to j)\\big)',
          vlmTranscript:
            'VLM 板书识别：黑板中左侧给出 Bellman 递推与三维网格转移图，算法在邻近投影仪幕布边界处自动截断裁剪。',
          slideTitle: '对应课件 P.18 — Viterbi Trellis 序列对齐模型',
          slideBullets: [
            '发射代价：256×144 抗混叠 Sobel 梯度归一化相关距离',
            '转移惩罚：forward=0.004 / stay=0.0 / back=0.02 / deck_switch=0.15',
            '回溯阶段以 O(T) 复杂度恢复全局一致页码索引',
          ],
        },
      },
      {
        id: 'sec-3',
        timeRange: '31:45 – 48:10',
        slideRef: '课件 P.24',
        sobelDistance: '0.24',
        title: '3. 分治递归式与主定理（Master Theorem）',
        summary:
          '递归式 T(n) = a·T(n/b) + f(n) 的渐进上界取决于叶子节点增殖规模 n^(log_b a) 与根节点合并开销 f(n) 之间的主导权争夺。',
        paragraphs: [
          '沿高度为 log_b(n) 的递归树逐层累加工作量，本质上是一个等比级数求和：代价可能压在叶子层（Case 1）、均匀分布在每一层（Case 2），或完全由根节点主导（Case 3）。',
          '考试高频失分点在于 Case 3：不仅要求 f(n) 多项式级大于 n^(log_b a)，还必须验证正则条件 a·f(n/b) ≤ c·f(n)（常数 c < 1）。',
        ],
        proofCard: {
          title: '主定理三大情形与临界指数',
          intuition:
            '把分支增殖速度 n^(log_b a) 看作「叶子拉力」，把合并函数 f(n) 看作「树根拉力」，谁占主导或旗鼓相当决定最终阶数。',
          steps: [
            {
              text: '定义临界比较指数 c_crit：',
              tex: 'c_{\\text{crit}} = \\log_b a',
            },
            {
              text: 'Case 2（各层工作量均衡）按深度 log_b n 累加，多出一个对数因子：',
              tex: 'f(n) = \\Theta\\big(n^{c_{\\text{crit}}} \\log^k n\\big) \\implies T(n) = \\Theta\\big(n^{c_{\\text{crit}}} \\log^{k+1} n\\big)',
            },
          ],
        },
        boardBlock: {
          variant: 'master',
          caption: '黑板局部裁剪 #2 · 主定理递归树与三种情形归纳框',
          vlmLatex: 'T(n) = a\\,T(n/b) + f(n), \\quad c_{\\text{crit}} = \\log_b a',
          vlmTranscript:
            'VLM 板书识别：左侧绘制三层递归树展开与叶子数量计算，右侧方框汇总三大 Case 及 Case 3 正则条件。',
          slideTitle: '对应课件 P.24 — 主定理与正则性检验',
          slideBullets: [
            'Case 1（叶子主导）：f(n) = O(n^(log_b a - ε)) => Θ(n^(log_b a))',
            'Case 2（各层均衡）：累加 log n 层 => Θ(n^(log_b a) log^(k+1) n)',
            'Case 3（树根主导）：需同时满足正则条件 a·f(n/b) ≤ c·f(n)',
          ],
        },
      },
      {
        id: 'sec-4',
        timeRange: '48:10 – 62:30',
        slideRef: '课件 P.31',
        sobelDistance: '0.28',
        title: '4. 保守门限滤波与可核验讲义溯源机制',
        summary:
          '工程上，一个留白的空引用远胜过一个自信满满的错误页码；所有时间戳与引用锚点必须由确定性程序而非模型估算产生。',
        paragraphs: [
          '在进入 Viterbi 序列规划前，任何最小 Sobel 距离高于 _ACCEPT_DISTANCE = 0.55 的关键帧（如纯黑板特写、代码演示或黑屏过渡）会被直接标记为 None，防止噪声帧强行拉偏相邻页码。',
          '最终生成的每段讲义都会附带由程序计算的真实 source_span 时间戳与对齐页码，便于学习者一键回溯原片与原始 PDF。',
        ],
        proofCard: {
          title: '高精度引用过滤准则',
          intuition:
            '先剔除不属于投影幻灯片的帧，再做全局路径规划，才能兼顾高准确率与时序连续性。',
          steps: [
            {
              text: '仅保留置信距离达标的关键帧集合 C 送入 Viterbi 求解器：',
              tex: '\\mathcal{C} = \\{ t \\mid \\min_j (1 - \\cos_{\\text{sobel}}(f_t, s_j)) \\le 0.55 \\}',
            },
          ],
        },
      },
    ],
    boardControls: {
      original: '原图',
      enhance: '画质增强',
      invert: '反色白底（护眼/打印）',
      vlmLabel: 'VLM 还原板书公式与语境',
      slideLabel: 'Sobel + Viterbi 对齐课件',
    },
    mcpPanel: {
      title: 'MCP Server 调用对话检查器（静态回放 · 7 个正交工具契约）',
      subtitle:
        '展示 Claude / Cursor / Codex 等 AI 客户端如何通过渐进式披露按需读取整学期课程，并在提交作业前经过双步安全门控。',
      requestLabel: '工具调用入参 (JSON)',
      responseLabel: 'MCP 服务端返回 (脱敏静态回放)',
      scenarios: [
        {
          id: 'progressive',
          tab: '1. 渐进式披露 (read_lecture)',
          tool: 'read_lecture',
          summary: '第一步传 lecture="" 只取轻量目录避免塞爆上下文；确认目标后再精读 Lecture 07 讲义与板书。',
          request: {
            tool: 'read_lecture',
            arguments: {
              course: 'CS-ALGO-2026',
              lecture: '',
              prefer_refined: true,
              include_extras: true,
            },
          },
          response: {
            course: '算法设计与分析（脱敏公开示例）',
            mode: 'chapter_index',
            lectures: [
              { id: 'lec06', title: '贪心算法与交换论证', refined: true, duration_min: 58 },
              { id: 'lec07', title: '动态规划、Viterbi 最优路径与主定理', refined: true, duration_min: 62 },
            ],
            hint: '请调用 read_lecture(course="CS-ALGO-2026", lecture="lec07") 获取完整精炼讲义。',
          },
        },
        {
          id: 'search',
          tab: '2. 跨讲检索与课件交叉核验',
          tool: 'search_course_knowledge',
          summary: '跨精炼讲义与原始 PDF 页码检索考点，直接返回确定性时间戳与对齐页码。',
          request: {
            tool: 'search_course_knowledge',
            arguments: {
              query: '主定理 正则条件',
              course: 'CS-ALGO-2026',
            },
          },
          response: {
            matches: [
              {
                source: 'lec07/refined_notes.md',
                source_span: '31:45–48:10',
                aligned_slide: 'Slides_Lec07.pdf#page=24',
                sobel_distance: 0.24,
                snippet: 'Case 3 成立需同时检验正则条件 a*f(n/b) <= c*f(n)（常数 c < 1）。',
              },
            ],
          },
        },
        {
          id: 'safety-gate',
          tab: '3. 写操作双步安全门控 (confirm_submit=False)',
          tool: 'submit_course_work',
          summary: '默认 confirm_submit=False 仅执行命名、格式与截止时间预检，必须由同学本人明确确认后才允许提交。',
          request: {
            tool: 'submit_course_work',
            arguments: {
              course: 'CS-ALGO-2026',
              target_id: 'ps03_dp_viterbi',
              work_type: 'assignment',
              file_paths: ['./submissions/PS03_Algorithm_Design.pdf'],
              confirm_submit: false,
            },
          },
          response: {
            status: 'DRY_RUN_PRECHECK_ONLY',
            submitted: false,
            checks: {
              file_exists: true,
              extension_allowed: true,
              naming_rule: 'PASS（符合 PDF 命名清单）',
              deadline_warning: '距截止还剩 38 小时',
            },
            next_action: '请先向用户展示上述核对清单，获得明确确认后再传 confirm_submit=true 提交。',
          },
        },
      ],
    },
  },
}
