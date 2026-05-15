'use client'

import { useState } from 'react'

import Navbar from '@/components/layout/navbar'

import BookmarksPage from '@/components/bookmarks/bookmarks-page'

export default function HomePage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <main className="min-h-screen bg-[#FEF9F5]">
      <Navbar onOpenSidebar={() => setIsSidebarOpen(true)} />

      <BookmarksPage
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
    </main>
  )
}