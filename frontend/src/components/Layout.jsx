import { Link, useLocation } from 'react-router-dom'

function Layout({ children }) {
  const { pathname } = useLocation()
  const cleanPath = pathname.replace(/\/+$/, '') || '/'
  const isPosts = cleanPath === '/' || cleanPath.startsWith('/posts')
  const isWork = cleanPath === '/work' || cleanPath === '/portfolio'
  const isDemo = cleanPath.startsWith('/showcase')
  const isResume = cleanPath === '/resume'
  const containerWidth = isWork || isDemo ? 'max-w-6xl' : 'max-w-4xl'

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col print:bg-white">
      <nav className="bg-white shadow-sm print:hidden">
        <div className={`${containerWidth} mx-auto px-4 py-4`}>
          <div className="flex justify-between items-center gap-4">
            <Link to="/" className="text-xl font-bold text-gray-900 hover:text-gray-700 shrink-0">
              Aeolus Wu
            </Link>
            <div className="flex items-center space-x-4 sm:space-x-5 text-sm sm:text-base">
              <Link
                to="/"
                className={`transition-colors ${isPosts ? 'text-gray-900 font-semibold' : 'text-gray-600 hover:text-gray-900'}`}
              >
                Posts
              </Link>
              <Link
                to="/work"
                className={`transition-colors ${isWork ? 'text-gray-900 font-semibold' : 'text-gray-600 hover:text-gray-900'}`}
              >
                Work
              </Link>
              <Link
                to="/showcase/lecture-note"
                className={`transition-colors ${isDemo ? 'text-emerald-700 font-semibold' : 'text-gray-600 hover:text-gray-900'}`}
              >
                Demo
              </Link>
              <Link
                to="/resume"
                className={`transition-colors ${isResume ? 'text-gray-900 font-semibold' : 'text-gray-600 hover:text-gray-900'}`}
              >
                Resume
              </Link>
              <a
                href="https://github.com/Suiseiseki-2016"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </nav>
      <main className={`${containerWidth} w-full mx-auto px-4 py-8 flex-1 print:max-w-none print:p-0`}>
        {children}
      </main>
      <footer className="bg-white border-t mt-12 print:hidden">
        <div className={`${containerWidth} mx-auto px-4 py-6 text-center text-gray-500 text-sm`}>
          © {new Date().getFullYear()} Aeolus Wu (吴迪) · AI Systems, Full-Stack Engineering &amp; Security Research ·{' '}
          <a
            href="https://pku.aeoluswu.info/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-900 underline underline-offset-2"
          >
            PKU All in One (Peking University AI Learning Workbench)
          </a>
        </div>
      </footer>
    </div>
  )
}

export default Layout
