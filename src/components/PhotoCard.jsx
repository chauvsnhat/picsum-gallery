import React from 'react'
import { Link } from 'react-router-dom'

export default function PhotoCard({ photo }) {
  const thumbUrl = `https://picsum.photos/id/${photo.id}/500/320` // to hơn để cân với grid

  return (
    <Link
      to={`/photos/${photo.id}`}
      className="block rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition transform hover:-translate-y-1 bg-white"
    >
      <img
        src={thumbUrl}
        alt={photo.author}
        className="w-full h-52 md:h-56 lg:h-60 object-cover"
        loading="lazy"
      />
      <div className="p-4">
        <div className="text-sm md:text-base font-medium text-gray-800 truncate">{photo.author}</div>
      </div>
    </Link>
  )
}
