import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../hooks/useLang'
import { usePageMeta } from '../seo/usePageMeta'
import { STATIC_ROUTE_META } from '../seo/siteMeta'
import { SHOWCASE_DATA } from '../data/lectureShowcaseData'
import MathText from '../components/MathText'
import SyntheticBlackboardSvg from '../components/SyntheticBlackboardSvg'

function BoardAlignmentPanel({ block, controls, lang }) {
  const [enhanced, setEnhanced] = useState(false)
  const [inverted, setInverted] = useState(false)

  let boardFilter = 'none'
  if (enhanced && inverted) {
    boardFilter = 'invert(1) hue-rotate(180deg) contrast(1.68) brightness(1.08)'
  } else if (inverted) {
    boardFilter = 'invert(1) hue-rotate(180deg) contrast(1.48) brightness(1.06)'
  } else if (enhanced) {
    boardFilter = 'contrast(1.38) brightness(1.12) saturate(1.08)'
  }

  return (
    <div className="mt-5 rounded-xl border border-[#dfe8e2] bg-[#fafcf9] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-xs font-mono font-semibold text-[#205647]">
          {block.caption}
        </span>
        <div className="flex flex-wrap gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => {
              setEnhanced(false)
              setInverted(false)
            }}
            className={`px-2.5 py-1 rounded-md border transition-colors ${
              !enhanced && !inverted
                ? 'bg-[#2e7761] text-white border-[#2e7761] font-semibold'
                : 'bg-white text-[#203531] border-[#dfe8e2] hover:border-[#2e7761]'
            }`}
          >
            {controls.original}
          </button>
          <button
            type="button"
            onClick={() => setEnhanced((v) => !v)}
            className={`px-2.5 py-1 rounded-md border transition-colors ${
              enhanced
                ? 'bg-[#2e7761] text-white border-[#2e7761] font-semibold'
                : 'bg-white text-[#203531] border-[#dfe8e2] hover:border-[#2e7761]'
            }`}
          >
            {controls.enhance}
          </button>
          <button
            type="button"
            onClick={() => setInverted((v) => !v)}
            className={`px-2.5 py-1 rounded-md border transition-colors ${
              inverted
                ? 'bg-[#2e7761] text-white border-[#2e7761] font-semibold'
                : 'bg-white text-[#203531] border-[#dfe8e2] hover:border-[#2e7761]'
            }`}
          >
            {controls.invert}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Chalkboard SVG + CSS Filter + VLM OCR */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div
            className="rounded-lg overflow-hidden border border-[#b8ddca] shadow-sm transition-all duration-200"
            style={{ filter: boardFilter }}
          >
            <SyntheticBlackboardSvg variant={block.variant} lang={lang} />
          </div>
          <div className="rounded-lg bg-white border border-[#dfe8e2] border-l-4 border-l-[#2e7761] p-3 text-xs text-[#203531]">
            <div className="font-mono font-semibold text-[#2e7761] mb-1">
              {controls.vlmLabel}
            </div>
            <MathText tex={block.vlmLatex} display className="text-xs sm:text-[13px] text-[#203531]" />
            <p className="text-[#71827e] mt-1 leading-relaxed">{block.vlmTranscript}</p>
          </div>
        </div>

        {/* Aligned Slide Thumbnail Card */}
        <div className="lg:col-span-5 rounded-lg bg-white border border-[#dfe8e2] p-4 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#4e718a] bg-[#eaf1f7] px-2 py-0.5 rounded font-semibold">
                {controls.slideLabel}
              </span>
              <span className="text-[11px] font-mono text-[#2e7761] font-semibold">
                ✓ Viterbi DP
              </span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <div className="text-sm font-bold text-slate-900 pb-2 mb-2.5 border-b border-slate-200">
                {block.slideTitle}
              </div>
              <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                {block.slideBullets.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-[#2e7761] font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#dfe8e2] text-[11px] font-mono text-[#71827e] flex items-center justify-between">
            <span>_ACCEPT_DISTANCE = 0.55</span>
            <span className="text-[#205647] font-semibold">Sobel 256×144</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function LectureShowcase() {
  usePageMeta(STATIC_ROUTE_META['/showcase/lecture-note'])
  const [lang, setLang] = useLang()
  const data = SHOWCASE_DATA[lang]

  const [activeSec, setActiveSec] = useState('sec-1')
  const [copiedPrompt, setCopiedPrompt] = useState(false)
  const [activeMcpId, setActiveMcpId] = useState('progressive')
  const [showRawJson, setShowRawJson] = useState(true)

  useEffect(() => {
    const els = data.sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean)
    if (!els.length || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting)
        if (visible?.target?.id) {
          setActiveSec(visible.target.id)
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [data.sections])

  function jumpTo(id) {
    setActiveSec(id)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  function handleCopyPrompt() {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(data.oralHighlights.promptText).catch(() => {})
    }
    setCopiedPrompt(true)
    setTimeout(() => setCopiedPrompt(false), 2000)
  }

  const activeScenario =
    data.mcpPanel.scenarios.find((s) => s.id === activeMcpId) || data.mcpPanel.scenarios[0]

  return (
    <div
      className="rounded-2xl border border-[#dfe8e2] bg-[#f4f7f3] text-[#203531] p-4 sm:p-6 shadow-sm"
      style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif" }}
    >
      {/* Dual-Audience Top Routing Bar */}
      <div className="rounded-xl bg-[#fffefa] border border-[#b8ddca] p-4 mb-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-[#dceee5] text-[#205647]">
              {data.banner.badge}
            </span>
            <Link
              to="/work"
              className="text-xs font-mono text-[#2e7761] hover:text-[#205647] underline"
            >
              {data.banner.backWork}
            </Link>
          </div>

          <div
            className="inline-flex rounded-lg border border-[#dfe8e2] bg-[#f4f7f3] p-0.5 text-xs font-mono shrink-0"
            role="group"
            aria-label="Demo language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                lang === 'en'
                  ? 'bg-[#203531] text-white font-semibold'
                  : 'text-[#71827e] hover:text-[#203531]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('zh')}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                lang === 'zh'
                  ? 'bg-[#203531] text-white font-semibold'
                  : 'text-[#71827e] hover:text-[#203531]'
              }`}
            >
              中文
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3 pt-3 border-t border-[#dfe8e2] text-xs sm:text-sm">
          <a
            href={data.banner.pkuHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[#f4f7f3] border border-[#dfe8e2] hover:border-[#2e7761] transition-colors"
          >
            <span>
              <strong className="text-[#203531]">{data.banner.pkuLabel}</strong>
              <span className="block text-xs font-mono text-[#2e7761]">pku.aeoluswu.info</span>
            </span>
            <span className="font-mono text-[#2e7761] shrink-0">↗</span>
          </a>

          <a
            href={data.banner.ossHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[#f4f7f3] border border-[#dfe8e2] hover:border-[#2e7761] transition-colors"
          >
            <span>
              <strong className="text-[#203531]">{data.banner.ossLabel}</strong>
              <span className="block text-xs font-mono text-[#2e7761]">
                github.com/Suiseiseki-2016/PKU-All-in-One
              </span>
            </span>
            <span className="font-mono text-[#2e7761] shrink-0">↗</span>
          </a>
        </div>
      </div>

      {/* Main 2-column Workbench Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-6 items-start">
        {/* Left Sticky Timeline */}
        <aside className="lg:sticky lg:top-6 rounded-xl bg-[#fffefa] border border-[#dfe8e2] p-4 shadow-sm">
          <div className="text-xs font-mono uppercase tracking-wider text-[#2e7761] font-semibold mb-3">
            {data.timelineTitle}
          </div>
          <nav className="space-y-1.5" aria-label="Lecture timeline">
            {data.sections.map((sec) => {
              const isActive = activeSec === sec.id
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => jumpTo(sec.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors ${
                    isActive
                      ? 'bg-[#dceee5] border-[#2e7761] text-[#203531]'
                      : 'bg-white border-transparent hover:bg-[#f4f7f3] text-[#71827e]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className={isActive ? 'text-[#205647] font-bold' : 'text-[#71827e]'}>
                      {sec.timeRange}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-white/80 border border-[#dfe8e2] text-[#205647]">
                      {sec.slideRef}
                    </span>
                  </div>
                  <div className="text-xs font-semibold mt-1 line-clamp-2 text-[#203531]">
                    {sec.title}
                  </div>
                </button>
              )
            })}
          </nav>

          <button
            type="button"
            onClick={() => jumpTo('mcp-inspector')}
            className="mt-4 w-full px-3 py-2 rounded-lg bg-[#203531] text-white text-xs font-mono font-semibold hover:bg-[#205647] transition-colors text-center"
          >
            {data.jumpMcpLabel}
          </button>
        </aside>

        {/* Right Reader Column */}
        <div className="space-y-6 min-w-0">
          {/* Lecture Header */}
          <header className="rounded-xl bg-[#fffefa] border border-[#dfe8e2] p-5 sm:p-7 shadow-sm">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#2e7761] mb-2">
              <span className="px-2 py-0.5 rounded bg-[#dceee5] text-[#205647] font-semibold">
                {data.courseMeta.courseCode}
              </span>
              <span>·</span>
              <span>{data.courseMeta.courseName}</span>
            </div>
            <h1 className="text-xl sm:text-3xl font-bold text-[#203531] leading-snug">
              {data.courseMeta.lectureTitle}
            </h1>
            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-[#71827e] font-mono">
              <span>{data.courseMeta.duration}</span>
              <span>·</span>
              <span className="text-[#205647]">{data.courseMeta.pipelineBadge}</span>
            </div>
          </header>

          {/* Oral Highlights Card (PKU Crimson accent #8b0012) */}
          <section
            className="rounded-xl p-4 sm:p-5 border"
            style={{
              backgroundColor: 'rgba(139, 0, 18, 0.03)',
              borderColor: 'rgba(139, 0, 18, 0.18)',
              borderLeftWidth: '4px',
              borderLeftColor: '#8b0012',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <h2 className="text-sm sm:text-base font-bold text-[#8b0012]">
                {data.oralHighlights.title}
              </h2>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="px-3 py-1 rounded-md border border-[#8b0012]/30 bg-white text-[#8b0012] text-xs font-mono font-semibold hover:bg-[#f9eaea] transition-colors"
              >
                {copiedPrompt ? data.oralHighlights.copiedBtn : data.oralHighlights.copyBtn}
              </button>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#29332e] list-disc ml-5">
              {data.oralHighlights.bullets.map((b) => (
                <li key={b} className="leading-relaxed">
                  {b}
                </li>
              ))}
            </ul>
          </section>

          {/* Logic Chain Map */}
          <section className="rounded-xl bg-[#fffefa] border border-[#dfe8e2] p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-sm font-bold text-[#203531]">{data.logicChainTitle}</h2>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#dceee5] text-[#205647]">
                logic_chain (4)
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {data.logicChain.map((node) => (
                <button
                  key={node.step}
                  type="button"
                  onClick={() => jumpTo(node.targetId)}
                  className="text-left rounded-lg border border-[#dfe8e2] bg-[#fafcf9] hover:border-[#2e7761] hover:bg-[#dceee5]/30 p-3 transition-colors"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#2e7761] font-semibold">
                    <span>{node.step}</span>
                    <span>↘</span>
                  </div>
                  <div className="text-xs font-bold text-[#203531] mt-1">{node.title}</div>
                  <p className="text-[11px] text-[#71827e] mt-1 leading-snug">{node.detail}</p>
                </button>
              ))}
            </div>
          </section>

          {/* Lecture Content Sections */}
          {data.sections.map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              className="scroll-mt-6 rounded-xl bg-[#fffefa] border border-[#dfe8e2] p-5 sm:p-7 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="px-2 py-0.5 rounded bg-[#203531] text-white font-semibold">
                    [{sec.timeRange}]
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#dceee5] text-[#205647] font-semibold">
                    {sec.slideRef} · d = {sec.sobelDistance} ≤ 0.55
                  </span>
                </div>
              </div>

              <h2 className="text-lg sm:text-2xl font-bold text-[#203531]">{sec.title}</h2>
              <p className="text-sm font-medium text-[#205647] mt-1.5 leading-relaxed">
                {sec.summary}
              </p>

              <div className="mt-4 space-y-3 text-sm sm:text-base text-[#203531] leading-relaxed">
                {sec.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {/* Intuition vs Formal Derivation Proof Card */}
              {sec.proofCard && (
                <div className="mt-5 rounded-xl border border-[#b8ddca] bg-[#f4f7f3] border-l-4 border-l-[#2e7761] p-4">
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-[#dceee5] text-[#205647]">
                      {lang === 'zh' ? '直觉 vs 形式化推导' : 'Intuition vs Formal Proof'}
                    </span>
                    <span className="text-sm font-bold text-[#203531]">{sec.proofCard.title}</span>
                  </div>
                  <div className="rounded-lg border border-dashed border-[#b8ddca] bg-[#fffefa] p-3 text-xs sm:text-sm text-[#203531]">
                    <span className="font-mono font-semibold text-[#2e7761] block mb-1">
                      {lang === 'zh' ? '直觉 / Proof Idea' : 'Intuition / Proof Idea'}
                    </span>
                    {sec.proofCard.intuition}
                  </div>
                  <details className="mt-3" open>
                    <summary className="cursor-pointer text-xs font-mono font-semibold text-[#205647] select-none">
                      {lang === 'zh'
                        ? `形式化推导步进（共 ${sec.proofCard.steps.length} 步）`
                        : `Formal Derivation Steps (${sec.proofCard.steps.length})`}
                    </summary>
                    <ol className="mt-2.5 space-y-2.5 pl-4 list-decimal text-xs sm:text-sm text-[#203531]">
                      {sec.proofCard.steps.map((st) => (
                        <li key={st.tex} className="space-y-1">
                          <div>{st.text}</div>
                          <div className="rounded bg-white border border-[#dfe8e2] px-3 py-1.5">
                            <MathText tex={st.tex} display />
                          </div>
                        </li>
                      ))}
                    </ol>
                  </details>
                </div>
              )}

              {/* Blackboard + Aligned Slide Panel */}
              {sec.boardBlock && (
                <BoardAlignmentPanel
                  block={sec.boardBlock}
                  controls={data.boardControls}
                  lang={lang}
                />
              )}
            </section>
          ))}

          {/* Interactive MCP Tool-Call Conversation Inspector */}
          <section
            id="mcp-inspector"
            className="scroll-mt-6 rounded-xl bg-[#0f172a] text-slate-100 border border-slate-800 p-5 sm:p-7 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                MCP PROTOCOL SANDBOX (STATIC REPLAY)
              </span>
              <button
                type="button"
                onClick={() => setShowRawJson((v) => !v)}
                className="text-xs font-mono px-2.5 py-1 rounded border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
              >
                {showRawJson
                  ? lang === 'zh'
                    ? '折叠 JSON 报文'
                    : 'Collapse JSON'
                  : lang === 'zh'
                    ? '展开 JSON 报文'
                    : 'Expand JSON'}
              </button>
            </div>

            <h2 className="text-lg sm:text-2xl font-bold text-white mt-2">
              {data.mcpPanel.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
              {data.mcpPanel.subtitle}
            </p>

            {/* Scenario Tabs */}
            <div className="flex flex-wrap gap-2 mt-4">
              {data.mcpPanel.scenarios.map((sc) => {
                const active = sc.id === activeScenario.id
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setActiveMcpId(sc.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                      active
                        ? 'bg-emerald-600 text-white font-semibold'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {sc.tab}
                  </button>
                )
              })}
            </div>

            <div className="mt-4 rounded-lg bg-slate-900/90 border border-slate-800 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <code className="text-xs font-mono text-emerald-300 font-semibold">
                  tool: {activeScenario.tool}
                </code>
                <span className="text-xs text-slate-400">{activeScenario.summary}</span>
              </div>

              {showRawJson && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                  <div>
                    <div className="text-[11px] font-mono text-slate-400 mb-1">
                      {data.mcpPanel.requestLabel}
                    </div>
                    <pre className="rounded-lg bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-sky-200 whitespace-pre-wrap break-words leading-relaxed">
                      {JSON.stringify(activeScenario.request, null, 2)}
                    </pre>
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-400 mb-1">
                      {data.mcpPanel.responseLabel}
                    </div>
                    <pre className="rounded-lg bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-emerald-200 whitespace-pre-wrap break-words leading-relaxed">
                      {JSON.stringify(activeScenario.response, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default LectureShowcase
