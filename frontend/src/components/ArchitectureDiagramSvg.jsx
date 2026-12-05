function ArchitectureDiagramSvg({ caption }) {
  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-xs font-mono uppercase tracking-wider text-emerald-800 font-semibold">
          {caption}
        </span>
        <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
          Zero-Disk · Memory-Bounded · Orthogonal 7-Tool MCP
        </span>
      </div>
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 1040 340"
          className="w-full min-w-[740px] h-auto select-none"
          role="img"
          aria-label="PKU All in One Peking University Blackboard LMS AI Learning Workbench and MCP Server Architecture"
        >
          <defs>
            <marker
              id="arch-arrow"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <marker
              id="arch-arrow-green"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#2e7761" />
            </marker>
          </defs>

          {/* Background subtle zone containers */}
          <rect x="10" y="14" width="215" height="312" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="24" y="36" fill="#475569" fontSize="11" fontFamily="monospace" fontWeight="700">
            1. INGESTION (ZERO-DISK)
          </text>

          <rect x="245" y="14" width="275" height="312" rx="12" fill="#f4f7f3" stroke="#b8ddca" strokeWidth="1.2" />
          <text x="259" y="36" fill="#205647" fontSize="11" fontFamily="monospace" fontWeight="700">
            2. MULTIMODAL ALIGNMENT
          </text>

          <rect x="540" y="14" width="230" height="312" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="554" y="36" fill="#475569" fontSize="11" fontFamily="monospace" fontWeight="700">
            3. VERIFIABLE SYNTHESIS
          </text>

          <rect x="790" y="14" width="240" height="312" rx="12" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.2" />
          <text x="804" y="36" fill="#166534" fontSize="11" fontFamily="monospace" fontWeight="700">
            4. SURFACES &amp; MCP GATE
          </text>

          {/* Column 1 nodes */}
          <rect x="26" y="58" width="183" height="68" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="38" y="80" fill="#0f172a" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Peking University LMS
          </text>
          <text x="38" y="98" fill="#475569" fontSize="10.5" fontFamily="monospace">
            Blackboard + IAAA Auth
          </text>
          <text x="38" y="114" fill="#64748b" fontSize="10" fontFamily="monospace">
            AES-HLS / Range MP4 / PDF
          </text>

          <rect x="26" y="152" width="183" height="92" rx="8" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" />
          <text x="38" y="175" fill="#6ee7b7" fontSize="11.5" fontWeight="700" fontFamily="monospace">
            In-Memory PyAV Stream
          </text>
          <text x="38" y="194" fill="#e2e8f0" fontSize="10.5" fontFamily="monospace">
            _HlsMemoryStream window
          </text>
          <text x="38" y="210" fill="#e2e8f0" fontSize="10.5" fontFamily="monospace">
            4 MiB x 8 LRU (32 MiB cap)
          </text>
          <text x="38" y="228" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            skip_frame=&quot;NONKEY&quot; (&gt;60s)
          </text>

          <rect x="26" y="264" width="183" height="46" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="38" y="284" fill="#334155" fontSize="10.5" fontWeight="600" fontFamily="monospace">
            SharedLectureCache
          </text>
          <text x="38" y="300" fill="#64748b" fontSize="9.5" fontFamily="monospace">
            sha256(course::rec_sig)
          </text>

          {/* Column 2 nodes */}
          <rect x="262" y="58" width="241" height="68" rx="8" fill="#ffffff" stroke="#2e7761" strokeWidth="1.5" />
          <text x="275" y="80" fill="#203531" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Ephemeral Mono ASR Track
          </text>
          <text x="275" y="98" fill="#475569" fontSize="10.5" fontFamily="monospace">
            OpenAI / DashScope / whisper
          </text>
          <text x="275" y="114" fill="#0f766e" fontSize="10" fontFamily="monospace">
            30m TTL · cleanup in finally
          </text>

          <rect x="262" y="146" width="241" height="80" rx="8" fill="#ffffff" stroke="#2e7761" strokeWidth="1.5" />
          <text x="275" y="168" fill="#203531" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Slide Alignment (Deterministic)
          </text>
          <text x="275" y="186" fill="#475569" fontSize="10.5" fontFamily="monospace">
            pypdfium2 0.5x -&gt; 256x144 Sobel
          </text>
          <text x="275" y="202" fill="#475569" fontSize="10.5" fontFamily="monospace">
            Viterbi DP (0.004 / 0.02 / 0.15)
          </text>
          <text x="275" y="217" fill="#0f766e" fontSize="10" fontFamily="monospace">
            Reject threshold d &lt;= 0.55
          </text>

          <rect x="262" y="242" width="241" height="70" rx="8" fill="#ffffff" stroke="#2e7761" strokeWidth="1.5" />
          <text x="275" y="264" fill="#203531" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Chalkboard OCR &amp; Crop
          </text>
          <text x="275" y="282" fill="#475569" fontSize="10.5" fontFamily="monospace">
            PiP seam filter + 6x12 grid
          </text>
          <text x="275" y="298" fill="#0f766e" fontSize="10" fontFamily="monospace">
            Top-Hat / Black-Hat polarity
          </text>

          {/* Column 3 nodes */}
          <rect x="556" y="72" width="198" height="96" rx="8" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
          <text x="569" y="95" fill="#0f172a" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            2-Stage Knowledge Flow
          </text>
          <text x="569" y="114" fill="#475569" fontSize="10.5" fontFamily="monospace">
            180-600s macro units
          </text>
          <text x="569" y="130" fill="#475569" fontSize="10.5" fontFamily="monospace">
            Parallel .notes-parts
          </text>
          <text x="569" y="148" fill="#0f766e" fontSize="10.5" fontWeight="700" fontFamily="monospace">
            32 -&gt; 9 LLM calls (45.6s)
          </text>

          <rect x="556" y="194" width="198" height="104" rx="8" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
          <text x="569" y="216" fill="#78350f" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Grounding &amp; Quality Gate
          </text>
          <text x="569" y="235" fill="#451a03" fontSize="10.5" fontFamily="monospace">
            Code-computed source_span
          </text>
          <text x="569" y="251" fill="#451a03" fontSize="10.5" fontFamily="monospace">
            Slide-text fact correction
          </text>
          <text x="569" y="267" fill="#92400e" fontSize="10" fontFamily="monospace">
            e.g. DES S-box 8b -&gt; 6b/4b
          </text>
          <text x="569" y="284" fill="#92400e" fontSize="10" fontFamily="monospace">
            record_issues() audit
          </text>

          {/* Column 4 nodes */}
          <rect x="806" y="58" width="208" height="72" rx="8" fill="#ffffff" stroke="#16a34a" strokeWidth="1.5" />
          <text x="819" y="80" fill="#0f172a" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Tauri 2 + FastAPI BYOK
          </text>
          <text x="819" y="98" fill="#475569" fontSize="10.5" fontFamily="monospace">
            Local Workspace / Notion
          </text>
          <text x="819" y="114" fill="#15803d" fontSize="10" fontFamily="monospace">
            0700 + PBKDF2 + AES-GCM
          </text>

          <rect x="806" y="148" width="208" height="58" rx="8" fill="#ffffff" stroke="#16a34a" strokeWidth="1.5" />
          <text x="819" y="170" fill="#0f172a" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Interactive Note Reader
          </text>
          <text x="819" y="188" fill="#475569" fontSize="10.5" fontFamily="monospace">
            Timeline + Proofs + Invert
          </text>

          <rect x="806" y="224" width="208" height="88" rx="8" fill="#064e3b" stroke="#047857" strokeWidth="1.5" />
          <text x="819" y="246" fill="#a7f3d0" fontSize="12" fontWeight="700" fontFamily="monospace">
            7-Tool MCP Server
          </text>
          <text x="819" y="264" fill="#ecfdf5" fontSize="10.5" fontFamily="monospace">
            stdio &amp; Streamable HTTP
          </text>
          <text x="819" y="280" fill="#6ee7b7" fontSize="10" fontFamily="monospace">
            Progressive disclosure
          </text>
          <text x="819" y="296" fill="#fde68a" fontSize="10" fontFamily="monospace">
            confirm_submit=False gate
          </text>

          {/* Arrows */}
          <line x1="117" y1="126" x2="117" y2="147" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arch-arrow)" />
          <path d="M 209 180 L 235 180 L 235 92 L 257 92" fill="none" stroke="#2e7761" strokeWidth="1.6" markerEnd="url(#arch-arrow-green)" />
          <line x1="209" y1="196" x2="257" y2="186" stroke="#2e7761" strokeWidth="1.6" markerEnd="url(#arch-arrow-green)" />
          <path d="M 209 212 L 235 212 L 235 276 L 257 276" fill="none" stroke="#2e7761" strokeWidth="1.6" markerEnd="url(#arch-arrow-green)" />

          <path d="M 503 92 L 526 92 L 526 112 L 551 112" fill="none" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arch-arrow)" />
          <path d="M 503 186 L 526 186 L 526 124 L 551 124" fill="none" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arch-arrow)" />
          <path d="M 503 276 L 526 276 L 526 244 L 551 244" fill="none" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arch-arrow)" />

          <line x1="655" y1="168" x2="655" y2="189" stroke="#d97706" strokeWidth="1.6" markerEnd="url(#arch-arrow)" />

          <path d="M 754 115 L 778 115 L 778 94 L 801 94" fill="none" stroke="#2e7761" strokeWidth="1.6" markerEnd="url(#arch-arrow-green)" />
          <path d="M 754 140 L 778 140 L 778 177 L 801 177" fill="none" stroke="#2e7761" strokeWidth="1.6" markerEnd="url(#arch-arrow-green)" />
          <path d="M 754 246 L 778 246 L 778 268 L 801 268" fill="none" stroke="#2e7761" strokeWidth="1.6" markerEnd="url(#arch-arrow-green)" />
        </svg>
      </div>
    </figure>
  )
}

export default ArchitectureDiagramSvg
