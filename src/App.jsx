import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'
import PhotoGrid from './components/PhotoGrid'
import PhotoDetail from './components/PhotoDetail'

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200">

        {/* HEADER */}
        <header className="backdrop-blur-md bg-white/80 shadow-sm sticky top-0 z-50">
          <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">

            {/* LOGO + TITLE (bên trái) */}
            <Link
            to="/photos"
            className="flex items-center gap-3 text-gray-900 cursor-default hover:!text-gray-900 hover:!no-underline transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="black"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="opacity-90"
            >
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3l2-3h8l2 3h3a2 2 0 0 1 2 2z"></path>
            <circle cx="12" cy="13" r="4"></circle>
            </svg>
            <span className="text-2xl font-bold tracking-tight">Picsum Gallery</span>
            </Link>


            <nav>
              <Link to="/photos"
              className="text-sm font-medium text-gray-700 cursor-default hover:!no-underline hover:!text-gray-700">
                  Gallery by 23120068 - Lê Nguyễn Minh Nhật
              </Link>
            </nav>
          </div>
        </header>

        {/* MAIN */}
        <main className="py-6">
          <Routes>
            <Route path="/" element={<Navigate to="/photos" replace />} />
            <Route path="/photos" element={<PhotoGrid />} />
            <Route path="/photos/:id" element={<PhotoDetail />} />
            <Route
              path="*"
              element={<div className="max-w-4xl mx-auto p-6">Not found</div>}
            />
          </Routes>
        </main>

        {/* FOOTER */}
        <footer className="text-center text-xs text-gray-500 p-4">
          Built with <span className="font-semibold text-gray-700">Lorem Picsum</span> • Demo
        </footer>

      </div>
    </Router>
  )
}
