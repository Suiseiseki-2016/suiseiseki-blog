import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import PostsList from './pages/PostsList'
import PostDetail from './pages/PostDetail'
import Resume from './pages/Resume'
import Work from './pages/Work'
import LectureShowcase from './pages/LectureShowcase'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<PostsList />} />
          <Route path="/work" element={<Work />} />
          <Route path="/portfolio" element={<Navigate to="/work" replace />} />
          <Route path="/showcase/lecture-note" element={<LectureShowcase />} />
          <Route path="/posts/:slug" element={<PostDetail />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
