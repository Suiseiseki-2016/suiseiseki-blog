import React from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../seo/usePageMeta'
import { STATIC_ROUTE_META } from '../seo/siteMeta'
import { useLang } from '../hooks/useLang'
import { RESUME_DATA } from '../data/resumeData'

const ProfessionalBio = () => {
  usePageMeta(STATIC_ROUTE_META['/resume'])
  const [lang, setLang] = useLang()
  const copy = RESUME_DATA[lang]

  return (
    <div className="bg-white text-gray-900 rounded-lg shadow-sm py-10 px-6 sm:px-10 md:px-12 font-sans print:shadow-none print:rounded-none print:p-0">
      <style>{`
        .serif-font { font-family: 'Noto Serif SC', 'Songti SC', 'STSong', Georgia, serif; }
        .inter-font { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif; }
      `}</style>

      {/* Top utility bar (hidden when printing to PDF) */}
      <div className="flex flex-wrap items-center justify-end gap-3 mb-6 print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-gray-700 text-xs font-mono hover:bg-gray-50 transition-colors"
        >
          {copy.printLabel}
        </button>

        <div
          className="inline-flex rounded-lg border border-gray-200 bg-gray-100 p-0.5 text-xs font-mono shrink-0"
          role="group"
          aria-label="Resume language switcher"
        >
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              lang === 'en'
                ? 'bg-gray-900 text-white font-semibold'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang('zh')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              lang === 'zh'
                ? 'bg-gray-900 text-white font-semibold'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            中文
          </button>
        </div>
      </div>

      {/* Header */}
      <header className="mb-10 border-b border-gray-200 pb-7 print:mb-6 print:pb-4">
        <h1 className="text-3xl sm:text-5xl font-bold mb-3 serif-font print:text-3xl">
          {copy.name}
        </h1>
        <p className="text-base sm:text-xl text-gray-600 italic inter-font print:text-sm">
          {copy.tagline}
        </p>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-600 inter-font print:text-xs print:mt-3">
          <span>
            <a href="mailto:suiseiseki@stu.pku.edu.cn" className="hover:text-blue-600 underline">
              suiseiseki@stu.pku.edu.cn
            </a>
          </span>
          <span>
            <a
              href="https://github.com/Suiseiseki-2016"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 underline"
            >
              github.com/Suiseiseki-2016
            </a>
          </span>
          <span className="print:hidden">
            <Link to="/work" className="hover:text-blue-600 underline">
              {copy.links.portfolio}
            </Link>
          </span>
          <span className="print:hidden">
            <Link to="/showcase/lecture-note" className="hover:text-blue-600 underline">
              {copy.links.demo}
            </Link>
          </span>
          <span className="print:hidden">
            <Link to="/" className="hover:text-blue-600 underline">
              {copy.links.blog}
            </Link>
          </span>
        </div>
      </header>

      <div className="space-y-10 inter-font print:space-y-6">
        {/* Education */}
        <section>
          <h2 className="text-2xl font-bold mb-4 border-l-4 border-black pl-4 serif-font print:text-lg print:mb-2.5">
            {copy.sectionTitles.education}
          </h2>
          <div className="space-y-5 text-gray-800 leading-relaxed print:space-y-3 print:text-sm">
            {copy.education.map((edu) => (
              <div key={edu.school}>
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <h3 className="font-bold text-lg print:text-base">{edu.school}</h3>
                  <span className="text-sm text-gray-500 print:text-xs">{edu.period}</span>
                </div>
                <p className="text-gray-600 mt-1">{edu.degree}</p>
                {edu.bullets.length > 0 && (
                  <ul className="list-disc ml-5 mt-2 space-y-1 text-gray-700">
                    {edu.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Industry Experience */}
        <section>
          <h2 className="text-2xl font-bold mb-4 border-l-4 border-black pl-4 serif-font print:text-lg print:mb-2.5">
            {copy.sectionTitles.experience}
          </h2>
          <div className="space-y-7 text-gray-800 leading-relaxed print:space-y-4 print:text-sm">
            {copy.experience.map((exp) => (
              <div key={exp.role}>
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <h3 className="font-bold text-lg print:text-base">{exp.role}</h3>
                  <span className="text-sm text-gray-500 print:text-xs">{exp.period}</span>
                </div>
                <ul className="list-disc ml-5 mt-2 space-y-2 print:space-y-1">
                  {exp.items.map((item) => (
                    <li key={item.label}>
                      <strong>{item.label}</strong> {item.detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects & Research */}
        <section>
          <h2 className="text-2xl font-bold mb-4 border-l-4 border-black pl-4 serif-font print:text-lg print:mb-2.5">
            {copy.sectionTitles.projects}
          </h2>
          <div className="space-y-6 text-gray-800 leading-relaxed print:space-y-3 print:text-sm">
            {copy.projects.map((proj) => (
              <div key={proj.title}>
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <h3 className="font-bold text-lg print:text-base">{proj.title}</h3>
                  <span className="text-sm text-gray-500 print:text-xs">{proj.badge}</span>
                </div>
                <p className="mt-1.5 text-gray-700">{proj.description}</p>
                {proj.links && proj.links.length > 0 && (
                  <div className="flex flex-wrap gap-3 mt-1.5 text-xs font-mono print:hidden">
                    {proj.links.map((lk) =>
                      lk.internal ? (
                        <Link
                          key={lk.to}
                          to={lk.to}
                          className="text-emerald-700 hover:text-emerald-900 underline"
                        >
                          {lk.label} →
                        </Link>
                      ) : (
                        <a
                          key={lk.to}
                          href={lk.to}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-700 hover:text-emerald-900 underline"
                        >
                          {lk.label} ↗
                        </a>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Honors */}
        <section>
          <h2 className="text-2xl font-bold mb-4 border-l-4 border-black pl-4 serif-font print:text-lg print:mb-2.5">
            {copy.sectionTitles.honors}
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-700 list-none print:text-sm print:gap-1">
            {copy.honors.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>

        {/* Patents */}
        <section>
          <h2 className="text-2xl font-bold mb-4 border-l-4 border-black pl-4 serif-font print:text-lg print:mb-2.5">
            {copy.sectionTitles.patents}
          </h2>
          <ul className="list-disc ml-5 space-y-1 text-gray-700 print:text-sm">
            {copy.patents.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        {/* Skills */}
        <section>
          <h2 className="text-2xl font-bold mb-4 border-l-4 border-black pl-4 serif-font print:text-lg print:mb-2.5">
            {copy.sectionTitles.skills}
          </h2>
          <ul className="list-disc ml-5 space-y-1 text-gray-700 print:text-sm">
            {copy.skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

export default ProfessionalBio
