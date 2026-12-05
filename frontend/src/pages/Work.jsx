import { Link } from 'react-router-dom'
import { useLang } from '../hooks/useLang'
import { usePageMeta } from '../seo/usePageMeta'
import { STATIC_ROUTE_META } from '../seo/siteMeta'
import { WORK_COPY } from '../data/workData'
import ArchitectureDiagramSvg from '../components/ArchitectureDiagramSvg'
import SandboxArchitectureSvg from '../components/SandboxArchitectureSvg'
import DemoMediaSlot from '../components/DemoMediaSlot'

function MetricGrid({ metrics }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-6">
      {metrics.map((m) => (
        <div
          key={m.value + m.label}
          className="rounded-lg border border-slate-200 bg-slate-50/80 px-4 py-3"
        >
          <div className="text-xl sm:text-2xl font-bold font-mono text-slate-900 tracking-tight">
            {m.value}
          </div>
          <div className="text-xs text-slate-600 mt-1 leading-snug">{m.label}</div>
        </div>
      ))}
    </div>
  )
}

function TechStack({ stack }) {
  return (
    <div className="flex flex-wrap gap-1.5 mt-4">
      {stack.map((item) => (
        <span
          key={item}
          className="px-2.5 py-0.5 text-xs font-mono bg-slate-100 text-slate-700 rounded border border-slate-200"
        >
          {item}
        </span>
      ))}
    </div>
  )
}

function Work() {
  usePageMeta(STATIC_ROUTE_META['/work'])
  const [lang, setLang] = useLang()
  const copy = WORK_COPY[lang]
  const isZh = lang === 'zh'

  return (
    <div className="space-y-10">
      {/* Sticky sub-bar with quick anchor links & EN/中文 switch */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          {copy.navQuick.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="px-2.5 py-1 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div
          className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-mono shrink-0"
          role="group"
          aria-label="Language switcher"
        >
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              lang === 'en'
                ? 'bg-slate-900 text-white font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang('zh')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              lang === 'zh'
                ? 'bg-slate-900 text-white font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            中文
          </button>
        </div>
      </div>

      {/* Executive Hero */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
        <div className="text-xs font-mono uppercase tracking-widest text-emerald-700 font-semibold">
          {copy.eyebrow}
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mt-3 leading-tight">
          {copy.heroTitle}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed max-w-4xl">
          {copy.heroSubtitle}
        </p>

        <div className="flex flex-wrap gap-2 mt-5">
          {copy.badges.map((badge) => (
            <span
              key={badge}
              className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-900 border border-emerald-200"
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-7 pt-6 border-t border-slate-100">
          <Link
            to="/showcase/lecture-note"
            className="px-4 py-2.5 rounded-lg bg-[#2e7761] text-white text-sm font-semibold hover:bg-[#205647] transition-colors shadow-sm"
          >
            {copy.ctaPrimary}
          </Link>
          <Link
            to="/resume"
            className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors"
          >
            {copy.ctaResume}
          </Link>
          <a
            href="https://github.com/Suiseiseki-2016"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors"
          >
            {copy.ctaGithub} ↗
          </a>
          <a
            href="mailto:suiseiseki@stu.pku.edu.cn"
            className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors"
          >
            {copy.ctaEmail}
          </a>
        </div>
      </section>

      {/* Flagship Case 1 */}
      <section
        id={copy.case1.id}
        className="scroll-mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-9 shadow-sm"
      >
        <div className="text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold">
          {copy.case1.tag}
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
          {copy.case1.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-1.5 font-medium">
          {copy.case1.subtitle}
        </p>

        <MetricGrid metrics={copy.case1.metrics} />

        {copy.case1.traction && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3.5 mb-6">
            <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-800 font-semibold mb-2">
              {copy.case1.traction.label}
            </div>
            <div className="flex flex-wrap gap-2">
              {copy.case1.traction.items.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-white text-emerald-950 border border-emerald-200/80 shadow-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5 mb-6">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold mb-1.5">
            {copy.labels.challenge}
          </div>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {copy.case1.challenge}
          </p>
        </div>

        {/* 16:9 Video/GIF slot + Inline SVG Architecture Diagram */}
        <div className="space-y-6 mb-8">
          <DemoMediaSlot
            media={copy.case1.demoMedia}
            lang={lang}
            title={copy.labels.demoMediaTitle}
            demoHref={copy.case1.links.demo}
          />
          <ArchitectureDiagramSvg caption={copy.labels.archDiagramTitle} />
        </div>

        <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold mb-3">
          {copy.labels.architecture}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {copy.case1.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-slate-200 p-4 sm:p-5 bg-white hover:border-emerald-300 transition-colors"
            >
              <h3 className="text-base font-bold text-slate-900 mb-2">{pillar.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{pillar.body}</p>
            </div>
          ))}
        </div>

        {/* 7-Tool MCP Contract Table */}
        <div className="mt-7 rounded-xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-900 text-slate-100 px-4 py-2.5 text-xs font-mono font-semibold flex flex-wrap justify-between gap-2">
            <span>{copy.labels.mcpContract}</span>
            <span className="text-emerald-300">pku-course-sync · MIT</span>
          </div>
          <div className="divide-y divide-slate-200 bg-white">
            {copy.case1.mcpTools.map((tool) => (
              <div
                key={tool.name}
                className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm"
              >
                <code className="font-mono text-xs sm:text-sm font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded w-fit shrink-0">
                  {tool.name}
                </code>
                <span className="text-slate-600 text-xs sm:text-sm">{tool.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <TechStack stack={copy.case1.stack} />

        <div className="flex flex-wrap gap-3 mt-6 pt-5 border-t border-slate-100 text-sm">
          <Link
            to={copy.case1.links.demo}
            className="px-4 py-2 rounded-lg bg-[#2e7761] text-white font-semibold hover:bg-[#205647] transition-colors"
          >
            {copy.labels.openInteractiveDemo} →
          </Link>
          {copy.case1.links.liveApp && (
            <a
              href={copy.case1.links.liveApp}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg border border-emerald-300 bg-emerald-50/70 text-emerald-900 font-medium hover:bg-emerald-100/70 transition-colors"
            >
              {copy.labels.openLiveApp} ↗
            </a>
          )}
          <a
            href={copy.case1.links.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
          >
            {copy.labels.viewRepo} (MIT) ↗
          </a>
          <Link
            to={copy.case1.links.post}
            className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
          >
            {copy.labels.readWriteup} →
          </Link>
        </div>
      </section>

      {/* Flagship Case 2 & Case 3 */}
      <div className="grid grid-cols-1 gap-8">
        {/* Case 2 */}
        <section
          id={copy.case2.id}
          className="scroll-mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-9 shadow-sm"
        >
          <div className="text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold">
            {copy.case2.tag}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
            {copy.case2.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 font-medium">
            {copy.case2.subtitle}
          </p>

          <MetricGrid metrics={copy.case2.metrics} />

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5 mb-6">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold mb-1.5">
              {copy.labels.challenge}
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {copy.case2.challenge}
            </p>
          </div>

          <SandboxArchitectureSvg caption={copy.labels.sandboxDiagramTitle} />

          <ul className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
            {copy.case2.points.map((pt) => (
              <li key={pt} className="flex gap-2.5">
                <span className="text-emerald-700 font-mono font-bold mt-0.5">▸</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <TechStack stack={copy.case2.stack} />

          <div className="flex flex-wrap gap-3 mt-6 pt-5 border-t border-slate-100 text-sm">
            {copy.case2.links?.repo && (
              <a
                href={copy.case2.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-800 font-medium hover:bg-slate-50 transition-colors"
              >
                {copy.labels.viewRepo} ↗
              </a>
            )}
            {copy.case2.links?.post && (
              <Link
                to={copy.case2.links.post}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-800 font-medium hover:bg-slate-50 transition-colors"
              >
                {copy.labels.readWriteup} →
              </Link>
            )}
            {copy.case2.links?.resume && (
              <Link
                to={copy.case2.links.resume}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-800 font-medium hover:bg-slate-50 transition-colors"
              >
                {isZh ? '查看简历中的完整工程经历 →' : 'View Experience in Resume →'}
              </Link>
            )}
          </div>
        </section>

        {/* Case 3 */}
        <section
          id={copy.case3.id}
          className="scroll-mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-9 shadow-sm"
        >
          <div className="text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold">
            {copy.case3.tag}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
            {copy.case3.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 font-medium">
            {copy.case3.subtitle}
          </p>

          <MetricGrid metrics={copy.case3.metrics} />

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5 mb-5">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold mb-1.5">
              {copy.labels.challenge}
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {copy.case3.challenge}
            </p>
          </div>

          <ul className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
            {copy.case3.points.map((pt) => (
              <li key={pt} className="flex gap-2.5">
                <span className="text-emerald-700 font-mono font-bold mt-0.5">▸</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <TechStack stack={copy.case3.stack} />

          <div className="flex flex-wrap gap-3 mt-6 pt-5 border-t border-slate-100 text-sm">
            {copy.case3.links?.repo && (
              <a
                href={copy.case3.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-800 font-medium hover:bg-slate-50 transition-colors"
              >
                {copy.labels.viewRepo} ↗
              </a>
            )}
            {copy.case3.links?.post && (
              <Link
                to={copy.case3.links.post}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-800 font-medium hover:bg-slate-50 transition-colors"
              >
                {copy.labels.readWriteup} →
              </Link>
            )}
            {copy.case3.links?.resume && (
              <Link
                to={copy.case3.links.resume}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-800 font-medium hover:bg-slate-50 transition-colors"
              >
                {isZh ? '查看 Metabit 与网关运维明细 →' : 'Metabit & Gateway Ops in Resume →'}
              </Link>
            )}
          </div>
        </section>
      </div>

      {/* Module 4: AI Security & Red Teaming */}
      <section
        id={copy.security.id}
        className="scroll-mt-6 rounded-2xl border border-slate-800 bg-slate-950 text-slate-100 p-6 sm:p-9 shadow-sm"
      >
        <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
          {copy.security.tag}
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">
          {copy.security.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
          {copy.security.cards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-semibold">
                  {card.badge}
                </div>
                <h3 className="text-lg font-bold text-white mt-2">{card.title}</h3>
                <p className="text-sm text-slate-300 mt-3 leading-relaxed">{card.summary}</p>
              </div>
              <div>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {card.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded text-xs font-mono bg-slate-800 text-slate-300 border border-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-slate-800 text-xs font-mono">
                  {card.links.map((lk) =>
                    lk.internal ? (
                      <Link
                        key={lk.to}
                        to={lk.to}
                        className="text-emerald-400 hover:text-emerald-300 underline"
                      >
                        {lk.label} →
                      </Link>
                    ) : (
                      <a
                        key={lk.to}
                        href={lk.to}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-400 hover:text-emerald-300 underline"
                      >
                        {lk.label} ↗
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/50 p-5">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-3">
            {copy.labels.trackRecordTitle}
          </div>
          <ul className="space-y-2 text-sm text-slate-300">
            {copy.security.credentials.map((cred) => (
              <li key={cred} className="flex gap-2.5">
                <span className="text-emerald-400 font-mono">✓</span>
                <span>{cred}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Module 5: Bounded Engineering Sprints / Consulting */}
      {copy.consulting && (
        <section
          id={copy.consulting.id}
          className="scroll-mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-9 shadow-sm"
        >
          <div className="text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold">
            {copy.consulting.tag}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
            {copy.consulting.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed max-w-4xl">
            {copy.consulting.subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
            {copy.consulting.sprints.map((sprint) => (
              <div
                key={sprint.title}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 flex flex-col justify-between hover:border-emerald-300 transition-colors"
              >
                <div>
                  <div className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-mono uppercase tracking-wider bg-emerald-100 text-emerald-900 font-semibold">
                    {sprint.badge}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-3 leading-snug">
                    {sprint.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {sprint.summary}
                  </p>
                </div>

                <ul className="space-y-1.5 mt-4 pt-4 border-t border-slate-200/80 text-xs font-mono text-slate-700">
                  {sprint.deliverables.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-emerald-700 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-7 pt-5 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <p className="text-xs sm:text-sm font-mono text-slate-600">{copy.consulting.note}</p>
            <div className="flex flex-wrap gap-3 text-sm shrink-0">
              <a
                href="mailto:suiseiseki@stu.pku.edu.cn?subject=Fixed-Scope%20Engineering%20Sprint"
                className="px-4 py-2.5 rounded-lg bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-colors shadow-sm"
              >
                {copy.consulting.ctaEmail}
              </a>
              <Link
                to="/resume"
                className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 font-medium hover:bg-slate-50 transition-colors"
              >
                {copy.consulting.ctaResume}
              </Link>
              <a
                href="https://github.com/Suiseiseki-2016"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 font-medium hover:bg-slate-50 transition-colors"
              >
                {copy.consulting.ctaGithub} ↗
              </a>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export default Work
