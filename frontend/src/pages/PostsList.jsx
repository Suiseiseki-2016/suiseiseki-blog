import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiUrl } from '../api'
import { usePageMeta } from '../seo/usePageMeta'
import { STATIC_ROUTE_META } from '../seo/siteMeta'

const PAGE_SIZE = 10

function PostsList() {
  usePageMeta(STATIC_ROUTE_META['/'])
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState(null)
  const [hasMore, setHasMore] = useState(true)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    setLoading(true)
    setError(null)
    const url = apiUrl(`/api/posts?limit=${PAGE_SIZE}&offset=0`)
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000)
    fetch(url, { signal: controller.signal })
      .then((res) => {
        clearTimeout(timeoutId)
        if (!res.ok) {
          return res.json().then((data) => {
            throw new Error(data?.error || `HTTP ${res.status}`)
          }).catch((e) => {
            if (e instanceof Error && e.message.startsWith('HTTP')) throw e
            throw new Error(res.statusText || `HTTP ${res.status}`)
          })
        }
        const ct = res.headers.get('content-type')
        if (!ct || !ct.includes('application/json')) {
          throw new Error(`Backend returned non-JSON (Content-Type: ${ct || 'none'}), check API URL: ${url}`)
        }
        return res.json()
      })
      .then((data) => {
        const list = data.posts || []
        const total = data.total || 0
        setPosts(list)
        setOffset(list.length)
        setHasMore(list.length < total)
        setLoading(false)
      })
      .catch((err) => {
        clearTimeout(timeoutId)
        let msg = err.message || 'Network error'
        if (err.name === 'AbortError') {
          msg = 'Request timeout, please try again later.'
        } else if (typeof msg === 'string' && (msg.includes('Failed to fetch') || msg.includes('Connection refused') || msg.includes('NetworkError'))) {
          msg = 'Failed to connect to the blog service, please try again later.'
        }
        setError(msg)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    // SSE: this request stays open (shows as "pending" in DevTools) — that's expected
    const url = apiUrl('/api/events')
    const es = new EventSource(url)
    es.addEventListener('sync_completed', () => {
      fetch(apiUrl(`/api/posts?limit=${PAGE_SIZE}&offset=0`))
        .then((res) => res.ok ? res.json() : Promise.reject(new Error('refetch failed')))
        .then((data) => {
          const list = data.posts || []
          const total = data.total || 0
          setPosts(list)
          setOffset(list.length)
          setHasMore(list.length < total)
        })
        .catch(() => {})
    })
    es.onerror = () => {
      // EventSource auto-reconnects; just suppress console noise
    }
    return () => es.close()
  }, [])

  function loadMore() {
    if (loadingMore || !hasMore) return
    setLoadingMore(true)
    fetch(apiUrl(`/api/posts?limit=${PAGE_SIZE}&offset=${offset}`))
      .then((res) => res.json())
      .then((data) => {
        const list = data.posts || []
        const total = data.total || 0
        setPosts((prev) => [...prev, ...list])
        setOffset((prev) => prev + list.length)
        setHasMore(offset + list.length < total)
        setLoadingMore(false)
      })
      .catch(() => setLoadingMore(false))
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500">Load failed: {error}</div>
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No posts yet.</p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-sm text-slate-700">
          <span className="font-semibold text-slate-900">Engineering Portfolio &amp; Static Demo:</span>{' '}
          Explore bilingual system case studies (Streaming AI, MCP Server, Multi-Tenant AI Sandboxes, LLM Telemetry, VLM Security).
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0 text-xs font-mono">
          <Link
            to="/work"
            className="px-3 py-1.5 rounded-lg bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-colors"
          >
            Work Portfolio →
          </Link>
          <Link
            to="/showcase/lecture-note"
            className="px-3 py-1.5 rounded-lg bg-[#2e7761] text-white font-semibold hover:bg-[#205647] transition-colors"
          >
            Interactive Demo →
          </Link>
        </div>
      </div>

      <h1 className="text-3xl font-bold mb-8 text-gray-900">Posts</h1>
      <div className="space-y-6">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <Link to={`/posts/${post.slug}`}>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                {post.title || 'Untitled'}
              </h2>
            </Link>
            {post.summary && (
              <p className="text-gray-600 mb-4 line-clamp-2">{post.summary}</p>
            )}
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm text-gray-500">
              <div className="flex flex-wrap items-center gap-2">
                <time dateTime={post.published_at} className="whitespace-nowrap shrink-0 mr-1">
                  {(() => {
                    if (!post.published_at) return ''
                    const dateStr = post.published_at.split('T')[0]
                    const [y, m, d] = dateStr.split('-').map(Number)
                    return new Date(y, m - 1, d).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
                  })()}
                </time>
                {post.tags && post.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 bg-gray-100 rounded text-gray-700 whitespace-nowrap shrink-0">
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                to={`/posts/${post.slug}`}
                className="text-blue-600 hover:text-blue-800 font-medium whitespace-nowrap shrink-0"
              >
                Read more →
              </Link>
            </div>
          </article>
        ))}
      </div>
      {hasMore && posts.length > 0 && (
        <div className="mt-8 text-center">
          <button
            onClick={loadMore}
            disabled={loadingMore}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors"
          >
            {loadingMore ? 'Loading...' : 'Load more'}
          </button>
        </div>
      )}
    </div>
  )
}

export default PostsList
