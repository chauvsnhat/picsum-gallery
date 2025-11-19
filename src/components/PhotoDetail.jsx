import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Navigate } from 'react-router-dom'

async function fetchJson(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

export default function PhotoDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [photo, setPhoto] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        const data = await fetchJson(`https://picsum.photos/id/${id}/info`)
        setPhoto(data)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  if (loading)
    return <div className="p-8 text-center text-gray-600">Loading photo...</div>

  if (error)
    return (
      <div className="p-8 text-center">
        <div className="text-red-600 mb-4">{error}</div>
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
        >
          Go back
        </button>
      </div>
    )

  if (!photo) return <Navigate to="/photos" replace />

  return (
    <div className="max-w-[1400px] mx-auto p-6"> {/* match grid max-width */}
      <button
        onClick={() => navigate(-1)}
        className="px-5 py-2 mb-6 rounded bg-gray-200 hover:bg-gray-300 transition"
      >
        ← Back
      </button>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <img
          src={photo.download_url}
          className="w-full max-h-[80vh] object-contain bg-black/5"
        />
        <div className="p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-semibold mb-3">{photo.filename}</h2>

          <p className="text-gray-700 mb-2 text-base md:text-lg">
            <strong>Author:</strong> {photo.author}
          </p>

          <div className="text-sm md:text-base text-gray-500 mb-4">
            Resolution: {photo.width} × {photo.height}
          </div>

          <a
            href={photo.download_url}
            target="_blank"
            rel="noreferrer"
            className="underline text-blue-600 hover:text-blue-700 transition"
          >
            Open original
          </a>
        </div>
      </div>
    </div>
  )
}
