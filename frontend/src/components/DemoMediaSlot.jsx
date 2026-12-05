import { Link } from 'react-router-dom'

function DemoMediaSlot({ media, lang, title, demoHref }) {
  const isZh = lang === 'zh'

  if (media?.src) {
    const isGif = media.type === 'gif' || media.src.endsWith('.gif')
    return (
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-xs font-mono text-slate-200">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
            <span>{title}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-emerald-400">
              {isGif
                ? isZh
                  ? '16:9 · 无声循环 GIF · 已脱敏'
                  : '16:9 · Animated GIF · Sanitized'
                : '16:9 · Muted Autoplay'}
            </span>
            {demoHref && (
              <Link
                to={demoHref}
                className="px-2.5 py-1 rounded bg-emerald-600 text-white font-semibold hover:bg-emerald-500 transition-colors"
              >
                {isZh ? '进入交互体验版 →' : 'Try Interactive Demo →'}
              </Link>
            )}
          </div>
        </div>
        <div className={`aspect-video w-full ${isGif ? 'bg-[#f4f7f3]' : 'bg-black'}`}>
          {isGif ? (
            <img
              src={media.src}
              alt="PKU All in One — Peking University Blackboard LMS AI Learning Workbench and 7-Tool MCP Server animated walkthrough"
              className="w-full h-full object-contain block"
              loading="lazy"
            />
          ) : (
            <video
              src={media.src}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900 text-slate-200 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
          <span>{title}</span>
        </div>
        <span className="text-slate-400">aspect-video (16:9) · Drop-in Ready</span>
      </div>

      <div className="aspect-video w-full bg-[#f4f7f3] relative flex flex-col justify-between p-5 sm:p-7 border-t border-slate-200">
        {/* Top mock chrome matching PKU All in One workbench */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="px-2.5 py-1 rounded-md bg-[#203531] text-white font-semibold">
              PKU All in One
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#dceee5] text-[#205647] font-medium">
              Algorithm Design &amp; Analysis · Lec 07
            </span>
          </div>
          <span className="text-[11px] font-mono text-[#71827e] bg-white px-2.5 py-1 rounded border border-[#dfe8e2]">
            {isZh ? '纯静态交互预览已就绪' : 'Static Interactive Preview Ready'}
          </span>
        </div>

        {/* Visual split preview */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 my-auto py-3">
          <div className="sm:col-span-4 rounded-lg bg-[#fffefa] border border-[#dfe8e2] p-3 hidden sm:flex flex-col justify-between">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#2e7761] font-semibold">
              {isZh ? '时间轴锚点' : 'Timeline Index'}
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="px-2 py-1 rounded bg-[#dceee5] text-[#203531] font-medium">
                14:20 · Viterbi DP · P.18
              </div>
              <div className="px-2 py-1 rounded text-[#71827e]">
                31:45 · Master Theorem · P.24
              </div>
              <div className="px-2 py-1 rounded text-[#71827e]">
                48:10 · Oral Exam Pitfalls · P.31
              </div>
            </div>
          </div>

          <div className="sm:col-span-8 rounded-lg bg-[#fffefa] border border-[#dfe8e2] p-3.5 sm:p-4 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-[#8b0012] bg-[#f9eaea] px-2 py-0.5 rounded">
                {isZh ? '板书增强 + 课件 Sobel 对齐 (d = 0.21 ≤ 0.55)' : 'Board Enhance + Sobel Slide Sync (d = 0.21 ≤ 0.55)'}
              </span>
              <span className="text-[11px] font-mono text-[#2e7761]">7-Tool MCP</span>
            </div>
            <p className="text-xs sm:text-sm text-[#203531] leading-relaxed">
              {isZh
                ? '16:9 演示视频/GIF 挂载槽位已就绪（将录屏文件放入 frontend/public/media/pku-all-in-one-demo.mp4 并填入路径即可自动静音循环播放）。现在可直接进入免登录静态交互版体验完整时间轴、板书反色增强与 MCP 工具调用。'
                : '16:9 silent walkthrough video/GIF slot ready (drop an .mp4/.gif at frontend/public/media/pku-all-in-one-demo.mp4 to activate autoplay loop). Click below to inspect the live zero-login static lecture workbench right now.'}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <code className="text-[11px] text-[#71827e] bg-[#f4f7f3] px-2 py-1 rounded border border-[#dfe8e2]">
                {media?.dropInPath || 'frontend/public/media/pku-all-in-one-demo.mp4'}
              </code>
              <Link
                to={demoHref}
                className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-[#2e7761] text-white text-xs font-semibold hover:bg-[#205647] transition-colors"
              >
                {isZh ? '进入免登录静态 Demo →' : 'Launch Interactive Demo →'}
              </Link>
            </div>
          </div>
        </div>

        <div className="text-[11px] font-mono text-[#71827e] flex flex-wrap justify-between gap-2">
          <span>Zero-disk PyAV stream · 2-stage grounded synthesis</span>
          <span>No login · No backend calls</span>
        </div>
      </div>
    </div>
  )
}

export default DemoMediaSlot
