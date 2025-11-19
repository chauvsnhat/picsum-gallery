import React, { useEffect, useState, useRef, useCallback } from 'react'
import PhotoCard from './PhotoCard'

async function fetchJson(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

export default function PhotoGrid() {
  const LIMIT = 20
  const [photos, setPhotos] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [hasMore, setHasMore] = useState(true)
  const sentinelRef = useRef(null)

  const loadPage = useCallback(async (p) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchJson(`https://picsum.photos/v2/list?page=${p}&limit=${LIMIT}`)
      setPhotos(prev => [...prev, ...data])
      if (data.length < LIMIT) setHasMore(false)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadPage(page) }, [page, loadPage])

  useEffect(() => {
    if (!sentinelRef.current) return

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !loading && hasMore) {
          setPage(prev => prev + 1)
        }
      },
      { rootMargin: '200px' }
    )
    observer.observe(sentinelRef.current)
    return () => observer.disconnect()
  }, [loading, hasMore])

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-6"> {/* tăng max-width */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-2">
        <h1 className="text-3xl font-bold">Picsum Gallery</h1>
        <div className="text-sm text-gray-600">Showing <strong>{photos.length}</strong> photos</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {photos.map(p => (
          <PhotoCard key={`${p.id}-${p.author}`} photo={p} />
        ))}

        {loading &&
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-lg overflow-hidden bg-white shadow">
              <div className="h-48 loading-skeleton" />
              <div className="p-3">
                <div className="h-4 w-3/4 loading-skeleton rounded" />
              </div>
            </div>
          ))}
      </div>

      <div ref={sentinelRef} className="h-10" />

      <div className="mt-6 text-center">
        {error && <div className="text-sm text-red-600">{error}</div>}
        {!hasMore && <div className="text-sm text-gray-500">No more photos.</div>}
      </div>
    </div>
  )
}
