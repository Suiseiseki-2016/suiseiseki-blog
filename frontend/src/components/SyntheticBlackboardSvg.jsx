function SyntheticBlackboardSvg({ variant = 'viterbi', lang = 'en' }) {
  const isZh = lang === 'zh'

  if (variant === 'master') {
    return (
      <svg
        viewBox="0 0 640 360"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Synthetic classroom chalkboard illustration of the Master Theorem recursion tree"
      >
        <defs>
          <radialGradient id="board-bg-master" cx="50%" cy="45%" r="75%">
            <stop offset="0%" stopColor="#1e4437" />
            <stop offset="100%" stopColor="#122c23" />
          </radialGradient>
        </defs>

        <rect width="640" height="360" fill="url(#board-bg-master)" />
        {/* Chalk dust texture lines */}
        <line x1="24" y1="54" x2="616" y2="54" stroke="#6aa890" strokeOpacity="0.25" strokeWidth="1" />

        {/* Header */}
        <text x="28" y="38" fill="#fef3c7" fontSize="17" fontFamily="monospace" fontWeight="700">
          {isZh ? '黑板推导 #2 · 分治主定理递归树' : 'Board #2 · Master Theorem Recursion Tree'}
        </text>
        <text x="478" y="38" fill="#a7f3d0" fontSize="13" fontFamily="monospace">
          [31:45 - 48:10]
        </text>

        {/* Recurrence */}
        <text x="32" y="88" fill="#ffffff" fontSize="18" fontFamily="monospace" fontWeight="700">
          T(n) = a * T(n / b) + f(n) ,   a &gt;= 1, b &gt; 1
        </text>

        {/* Recursion tree */}
        {/* Root */}
        <rect x="135" y="108" width="96" height="30" rx="6" fill="none" stroke="#fde68a" strokeWidth="1.8" />
        <text x="163" y="128" fill="#fef3c7" fontSize="14" fontFamily="monospace">
          f(n)
        </text>

        {/* Level 1 branches */}
        <line x1="165" y1="138" x2="88" y2="178" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="183" y1="138" x2="183" y2="178" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="201" y1="138" x2="278" y2="178" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 3" />

        <rect x="44" y="178" width="84" height="28" rx="5" fill="none" stroke="#a7f3d0" strokeWidth="1.5" />
        <text x="61" y="197" fill="#ecfdf5" fontSize="13" fontFamily="monospace">
          f(n/b)
        </text>
        <rect x="141" y="178" width="84" height="28" rx="5" fill="none" stroke="#a7f3d0" strokeWidth="1.5" />
        <text x="158" y="197" fill="#ecfdf5" fontSize="13" fontFamily="monospace">
          f(n/b)
        </text>
        <rect x="238" y="178" width="84" height="28" rx="5" fill="none" stroke="#a7f3d0" strokeWidth="1.5" />
        <text x="255" y="197" fill="#ecfdf5" fontSize="13" fontFamily="monospace">
          f(n/b)
        </text>

        {/* Depth annotation */}
        <line x1="36" y1="226" x2="328" y2="226" stroke="#94a3b8" strokeOpacity="0.45" strokeDasharray="3 4" />
        <text x="48" y="252" fill="#e2e8f0" fontSize="13" fontFamily="monospace">
          Level i:  a^i * f(n / b^i)
        </text>
        <text x="48" y="278" fill="#6ee7b7" fontSize="13" fontFamily="monospace">
          Leaves:   a^(log_b n) = n^(log_b a)
        </text>

        {/* Right side 3 cases summary box */}
        <rect x="352" y="108" width="268" height="214" rx="8" fill="#0d221b" fillOpacity="0.45" stroke="#6ee7b7" strokeWidth="1.4" />
        <text x="366" y="134" fill="#fde68a" fontSize="12.5" fontFamily="monospace" fontWeight="700">
          Critical Exp: c_crit = log_b(a)
        </text>
        <text x="366" y="166" fill="#f8fafc" fontSize="11.5" fontFamily="monospace">
          1. f(n) = O(n^(c_crit - e))
        </text>
        <text x="380" y="186" fill="#93c5fd" fontSize="11.5" fontFamily="monospace">
          =&gt; T(n) = Theta(n^c_crit)
        </text>
        <text x="366" y="218" fill="#f8fafc" fontSize="11.5" fontFamily="monospace">
          2. f(n) = Theta(n^c_crit log^k n)
        </text>
        <text x="380" y="238" fill="#6ee7b7" fontSize="11.5" fontFamily="monospace">
          =&gt; T(n) = Theta(n^c_crit log^(k+1) n)
        </text>
        <text x="366" y="270" fill="#f8fafc" fontSize="11.5" fontFamily="monospace">
          3. f(n) = Omega(n^(c_crit + e))
        </text>
        <text x="380" y="290" fill="#fda4af" fontSize="11.5" fontFamily="monospace">
          + a*f(n/b) &lt;= c*f(n) =&gt; Theta(f(n))
        </text>

        {/* Bottom chalk bar */}
        <text x="32" y="330" fill="#94a3b8" fontSize="11.5" fontFamily="monospace">
          Cropped active board panel (6x12 Top-Hat polarity mask · stop @ projector edge)
        </text>
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 640 360"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Synthetic classroom chalkboard illustration of Viterbi DP trellis and Bellman recurrence"
    >
      <defs>
        <radialGradient id="board-bg-viterbi" cx="50%" cy="45%" r="75%">
          <stop offset="0%" stopColor="#1d4235" />
          <stop offset="100%" stopColor="#102920" />
        </radialGradient>
      </defs>

      <rect width="640" height="360" fill="url(#board-bg-viterbi)" />
      <line x1="24" y1="54" x2="616" y2="54" stroke="#6aa890" strokeOpacity="0.25" strokeWidth="1" />

      {/* Header */}
      <text x="28" y="38" fill="#fef3c7" fontSize="17" fontFamily="monospace" fontWeight="700">
        {isZh ? '黑板推导 #1 · Viterbi DP 最优状态转移' : 'Board #1 · Viterbi DP Trellis & Recurrence'}
      </text>
      <text x="478" y="38" fill="#a7f3d0" fontSize="13" fontFamily="monospace">
        [14:20 - 31:45]
      </text>

      {/* Trellis nodes: 3 columns t-1, t, t+1 */}
      <text x="72" y="84" fill="#cbd5e1" fontSize="12.5" fontFamily="monospace">
        t - 1
      </text>
      <text x="208" y="84" fill="#cbd5e1" fontSize="12.5" fontFamily="monospace">
        t
      </text>
      <text x="330" y="84" fill="#cbd5e1" fontSize="12.5" fontFamily="monospace">
        t + 1
      </text>

      {/* Non-optimal dashed edges */}
      <line x1="106" y1="118" x2="196" y2="180" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="4 4" />
      <line x1="106" y1="242" x2="196" y2="118" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="4 4" />
      <line x1="106" y1="242" x2="196" y2="242" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="4 4" />
      <line x1="232" y1="118" x2="326" y2="180" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="4 4" />
      <line x1="232" y1="180" x2="326" y2="242" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="4 4" />

      {/* Highlighted optimal path */}
      <line x1="106" y1="180" x2="196" y2="180" stroke="#fde68a" strokeWidth="2.8" />
      <line x1="232" y1="180" x2="326" y2="180" stroke="#fde68a" strokeWidth="2.8" />

      {/* Trellis circles */}
      {[118, 180, 242].map((cy, rIdx) => (
        <g key={`c1-${cy}`}>
          <circle
            cx="88"
            cy={cy}
            r="18"
            fill={rIdx === 1 ? '#2e7761' : '#0f2820'}
            stroke={rIdx === 1 ? '#fde68a' : '#86efac'}
            strokeWidth={rIdx === 1 ? '2.4' : '1.4'}
          />
          <text x="77" y={cy + 4} fill="#ffffff" fontSize="11.5" fontFamily="monospace">
            P.{17 + rIdx}
          </text>
        </g>
      ))}
      {[118, 180, 242].map((cy, rIdx) => (
        <g key={`c2-${cy}`}>
          <circle
            cx="214"
            cy={cy}
            r="18"
            fill={rIdx === 1 ? '#2e7761' : '#0f2820'}
            stroke={rIdx === 1 ? '#fde68a' : '#86efac'}
            strokeWidth={rIdx === 1 ? '2.4' : '1.4'}
          />
          <text x="203" y={cy + 4} fill="#ffffff" fontSize="11.5" fontFamily="monospace">
            P.{17 + rIdx}
          </text>
        </g>
      ))}
      {[118, 180, 242].map((cy, rIdx) => (
        <g key={`c3-${cy}`}>
          <circle
            cx="344"
            cy={cy}
            r="18"
            fill={rIdx === 1 ? '#2e7761' : '#0f2820'}
            stroke={rIdx === 1 ? '#fde68a' : '#86efac'}
            strokeWidth={rIdx === 1 ? '2.4' : '1.4'}
          />
          <text x="333" y={cy + 4} fill="#ffffff" fontSize="11.5" fontFamily="monospace">
            P.{17 + rIdx}
          </text>
        </g>
      ))}

      {/* Transition cost annotations */}
      <text x="128" y="170" fill="#fde68a" fontSize="11.5" fontFamily="monospace">
        +0.004
      </text>
      <text x="255" y="170" fill="#fde68a" fontSize="11.5" fontFamily="monospace">
        +0.004
      </text>

      {/* Right formula box */}
      <rect x="380" y="76" width="242" height="222" rx="8" fill="#0d221b" fillOpacity="0.48" stroke="#fde68a" strokeWidth="1.4" />
      <text x="394" y="104" fill="#fde68a" fontSize="13" fontFamily="monospace" fontWeight="700">
        Bellman Optimality
      </text>
      <text x="394" y="134" fill="#ffffff" fontSize="11.5" fontFamily="monospace">
        dp[t][j] = E(t, j) +
      </text>
      <text x="394" y="154" fill="#a7f3d0" fontSize="11.5" fontFamily="monospace">
        min_i(dp[t-1][i] + T(i-&gt;j))
      </text>
      <line x1="394" y1="176" x2="608" y2="176" stroke="#6ee7b7" strokeOpacity="0.3" />
      <text x="394" y="202" fill="#f8fafc" fontSize="11" fontFamily="monospace">
        E(t,j): 1 - cos_sobel(f_t,s_j)
      </text>
      <text x="394" y="226" fill="#93c5fd" fontSize="11" fontFamily="monospace">
        T(fwd): 0.004 | T(back): 0.02
      </text>
      <text x="394" y="250" fill="#fda4af" fontSize="11" fontFamily="monospace">
        T(deck_switch): 0.15
      </text>
      <text x="394" y="278" fill="#fde68a" fontSize="11.5" fontFamily="monospace">
        Complexity: O(T * S^2)
      </text>

      <text x="32" y="330" fill="#94a3b8" fontSize="11.5" fontFamily="monospace">
        Sanitized synthetic chalkboard · Sobel + Viterbi alignment d = 0.21 &lt;= 0.55
      </text>
    </svg>
  )
}

export default SyntheticBlackboardSvg
