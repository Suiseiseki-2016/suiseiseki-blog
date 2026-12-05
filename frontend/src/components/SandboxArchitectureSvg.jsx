function SandboxArchitectureSvg({ caption }) {
  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm my-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-xs font-mono uppercase tracking-wider text-emerald-800 font-semibold">
          {caption}
        </span>
        <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
          Incus + ZFS CoW · cgroup v2 Burst · Zero-Trust ACL · SSE Normalizer
        </span>
      </div>
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 1040 320"
          className="w-full min-w-[740px] h-auto select-none"
          role="img"
          aria-label="Multi-Tenant AI Coding Sandbox Infrastructure, Zero-Trust Egress ACL, and LLM Telemetry Architecture"
        >
          <defs>
            <marker
              id="sbx-arrow"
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
              id="sbx-arrow-green"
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

          {/* 4 Zone containers */}
          <rect x="10" y="14" width="235" height="292" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="22" y="36" fill="#475569" fontSize="10.5" fontFamily="monospace" fontWeight="700">
            1. UNPRIVILEGED SANDBOX FLEET
          </text>

          <rect x="265" y="14" width="235" height="292" rx="12" fill="#fff7ed" stroke="#fed7aa" strokeWidth="1.2" />
          <text x="277" y="36" fill="#9a3412" fontSize="10.5" fontFamily="monospace" fontWeight="700">
            2. ZERO-TRUST EGRESS BOUNDARY
          </text>

          <rect x="520" y="14" width="240" height="292" rx="12" fill="#f4f7f3" stroke="#b8ddca" strokeWidth="1.2" />
          <text x="532" y="36" fill="#205647" fontSize="10.5" fontFamily="monospace" fontWeight="700">
            3. PROTOCOL &amp; TUNNEL BRIDGE
          </text>

          <rect x="780" y="14" width="250" height="292" rx="12" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.2" />
          <text x="792" y="36" fill="#166534" fontSize="10.5" fontFamily="monospace" fontWeight="700">
            4. GATEWAY &amp; TELEMETRY
          </text>

          {/* Zone 1 nodes */}
          <rect x="24" y="56" width="207" height="106" rx="8" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
          <text x="36" y="79" fill="#0f172a" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            36 Isolated Incus Containers
          </text>
          <text x="36" y="99" fill="#475569" fontSize="10.5" fontFamily="monospace">
            No /dev/kvm · Isolated UIDs
          </text>
          <text x="36" y="117" fill="#475569" fontSize="10.5" fontFamily="monospace">
            ZFS CoW Golden Snapshots
          </text>
          <text x="36" y="135" fill="#205647" fontSize="10.5" fontFamily="monospace">
            code-server + 4 AI Agents
          </text>
          <text x="36" y="151" fill="#64748b" fontSize="9.5" fontFamily="monospace">
            Claude / Codex / omp / dsh
          </text>

          <rect x="24" y="182" width="207" height="106" rx="8" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" />
          <text x="36" y="205" fill="#6ee7b7" fontSize="11.5" fontWeight="700" fontFamily="monospace">
            cgroup v2 Elastic Guard
          </text>
          <text x="36" y="225" fill="#e2e8f0" fontSize="10.5" fontFamily="monospace">
            4.4 -&gt; 8.0 GiB burst (60m)
          </text>
          <text x="36" y="243" fill="#e2e8f0" fontSize="10.5" fontFamily="monospace">
            62s idle early reclaim
          </text>
          <text x="36" y="261" fill="#fde68a" fontSize="10.5" fontFamily="monospace">
            ZFS ARC capped @ 8 GiB
          </text>
          <text x="36" y="278" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
            Zero OOM under burst stress
          </text>

          {/* Zone 2 nodes */}
          <rect x="279" y="56" width="207" height="106" rx="8" fill="#ffffff" stroke="#ea580c" strokeWidth="1.5" />
          <text x="291" y="79" fill="#7c2d12" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Strict Network ACL
          </text>
          <text x="291" y="99" fill="#475569" fontSize="10" fontFamily="monospace">
            Blocks lateral container IO
          </text>
          <text x="291" y="117" fill="#475569" fontSize="10" fontFamily="monospace">
            Blocks cloud IMDS SSRF
          </text>
          <text x="291" y="135" fill="#9a3412" fontSize="10" fontFamily="monospace">
            Blocks 50+ external LLMs
          </text>
          <text x="291" y="151" fill="#64748b" fontSize="9.5" fontFamily="monospace">
            Read-only pkg/docs allowlist
          </text>

          <rect x="279" y="182" width="207" height="106" rx="8" fill="#ffffff" stroke="#d97706" strokeWidth="1.5" />
          <text x="291" y="205" fill="#78350f" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Host WebSearch MCP
          </text>
          <text x="291" y="225" fill="#475569" fontSize="10.5" fontFamily="monospace">
            API keys host-only (0600)
          </text>
          <text x="291" y="243" fill="#475569" fontSize="10.5" fontFamily="monospace">
            Zero secrets inside sandbox
          </text>
          <text x="291" y="261" fill="#92400e" fontSize="10" fontFamily="monospace">
            parallel -&gt; bing_rss fallback
          </text>
          <text x="291" y="278" fill="#64748b" fontSize="9.5" fontFamily="monospace">
            Read-only /v1/fetch proxy
          </text>

          {/* Zone 3 nodes */}
          <rect x="534" y="56" width="212" height="106" rx="8" fill="#ffffff" stroke="#2e7761" strokeWidth="1.5" />
          <text x="546" y="79" fill="#203531" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Userspace Tailscale Bridge
          </text>
          <text x="546" y="99" fill="#475569" fontSize="10.5" fontFamily="monospace">
            Zero public inbound ports
          </text>
          <text x="546" y="117" fill="#475569" fontSize="10.5" fontFamily="monospace">
            --shields-up SOCKS5 egress
          </text>
          <text x="546" y="135" fill="#205647" fontSize="10.5" fontFamily="monospace">
            Caddy strict path whitelist
          </text>
          <text x="546" y="151" fill="#64748b" fontSize="9.5" fontFamily="monospace">
            /v1/* + /api/pricing only
          </text>

          <rect x="534" y="182" width="212" height="106" rx="8" fill="#ffffff" stroke="#2e7761" strokeWidth="1.5" />
          <text x="546" y="205" fill="#203531" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            SSE Protocol Normalizer
          </text>
          <text x="546" y="225" fill="#475569" fontSize="10.5" fontFamily="monospace">
            AnthropicSSENormalizer
          </text>
          <text x="546" y="243" fill="#475569" fontSize="10.5" fontFamily="monospace">
            ChatCompletionsSSENormalizer
          </text>
          <text x="546" y="261" fill="#205647" fontSize="10.5" fontFamily="monospace">
            Fixes parallel tool index: 0
          </text>
          <text x="546" y="278" fill="#64748b" fontSize="9.5" fontFamily="monospace">
            /v1/responses + /v1/messages
          </text>

          {/* Zone 4 nodes */}
          <rect x="794" y="56" width="222" height="106" rx="8" fill="#ffffff" stroke="#16a34a" strokeWidth="1.5" />
          <text x="806" y="79" fill="#0f172a" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">
            Blue/Green LLM Gateway
          </text>
          <text x="806" y="99" fill="#475569" fontSize="10.5" fontFamily="monospace">
            PG + Redis cache coherence
          </text>
          <text x="806" y="117" fill="#475569" fontSize="10.5" fontFamily="monospace">
            36/36 model ACL verified
          </text>
          <text x="806" y="135" fill="#15803d" fontSize="10.5" fontFamily="monospace">
            Quota &amp; TTL consistency audit
          </text>
          <text x="806" y="151" fill="#64748b" fontSize="9.5" fontFamily="monospace">
            Hot failover across upstreams
          </text>

          <rect x="794" y="182" width="222" height="106" rx="8" fill="#064e3b" stroke="#047857" strokeWidth="1.5" />
          <text x="806" y="205" fill="#a7f3d0" fontSize="12" fontWeight="700" fontFamily="monospace">
            Trajectory Telemetry
          </text>
          <text x="806" y="225" fill="#ecfdf5" fontSize="10.5" fontFamily="monospace">
            702k+ events (45.25 GB DB)
          </text>
          <text x="806" y="243" fill="#6ee7b7" fontSize="10.5" fontFamily="monospace">
            zlib-compressed SQLite index
          </text>
          <text x="806" y="261" fill="#fde68a" fontSize="10.5" fontFamily="monospace">
            51.6 -&gt; 13.85 GiB archive
          </text>
          <text x="806" y="278" fill="#a7f3d0" fontSize="9.5" fontFamily="monospace">
            Idempotent SHA-256 · 0 OOM
          </text>

          {/* Flow arrows */}
          <line x1="127" y1="162" x2="127" y2="177" stroke="#475569" strokeWidth="1.5" markerEnd="url(#sbx-arrow)" />
          <line x1="231" y1="109" x2="274" y2="109" stroke="#ea580c" strokeWidth="1.6" markerEnd="url(#sbx-arrow)" />
          <path d="M 231 128 L 254 128 L 254 235 L 274 235" fill="none" stroke="#d97706" strokeWidth="1.5" markerEnd="url(#sbx-arrow)" />

          <line x1="486" y1="109" x2="529" y2="109" stroke="#2e7761" strokeWidth="1.6" markerEnd="url(#sbx-arrow-green)" />
          <line x1="640" y1="162" x2="640" y2="177" stroke="#2e7761" strokeWidth="1.5" markerEnd="url(#sbx-arrow-green)" />

          <line x1="746" y1="235" x2="770" y2="235" stroke="#2e7761" strokeWidth="1.6" />
          <path d="M 770 235 L 770 109 L 789 109" fill="none" stroke="#2e7761" strokeWidth="1.6" markerEnd="url(#sbx-arrow-green)" />
          <line x1="905" y1="162" x2="905" y2="177" stroke="#2e7761" strokeWidth="1.5" markerEnd="url(#sbx-arrow-green)" />
        </svg>
      </div>
    </figure>
  )
}

export default SandboxArchitectureSvg
