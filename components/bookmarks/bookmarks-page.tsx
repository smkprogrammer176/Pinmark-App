'use client'

import { useEffect, useState } from 'react'

import AddBookmarkForm from './add-bookmark-form'
import BookmarkList from './bookmark-list'
import CollectionManager from './collection-manager'

import Sidebar from '@/components/layout/sidebar'

export default function BookmarksPage({
  isSidebarOpen,
  setIsSidebarOpen,
}: any) {
  const [bookmarks, setBookmarks] =
    useState([])

  const [collections, setCollections] =
    useState([])

  const [loading, setLoading] =
    useState(true)

  const [activeView, setActiveView] =
    useState('all')

  const [activeCollection, setActiveCollection] =
    useState(null as string | null)

  async function fetchData() {
    try {
      const [bookmarksRes, collectionsRes] = await Promise.all([
        fetch('/api/bookmarks'),
        fetch('/api/collections'),
      ])

      if (!bookmarksRes.ok || !collectionsRes.ok) {
        throw new Error('Failed to fetch data')
      }

      const bookmarksData = await bookmarksRes.json()
      const collectionsData = await collectionsRes.json()

      setBookmarks(bookmarksData)
      setCollections(collectionsData)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const filteredBookmarks = activeCollection
    ? bookmarks.filter((b: any) => b.collectionId === activeCollection)
    : bookmarks

  return (
    <div className="flex">
      <div className="hidden md:block w-80 border-r bg-background p-6 overflow-y-auto max-h-screen">
        <CollectionManager
          collections={collections}
          setCollections={setCollections}
          activeCollection={activeCollection}
          setActiveCollection={setActiveCollection}
        />
      </div>

      <div className="flex-1 px-6 py-8">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="space-y-2">
            <h1
  className="text-4xl font-black tracking-tight"
  style={{
    fontFamily: 'Syne, sans-serif',
  }}
>
              {activeCollection
                ? collections.find((c) => c.id === activeCollection)?.name || 'Bookmarks'
                : activeView === 'favorites'
                ? 'Favorites'
                : activeView === 'recent'
                ? 'Recent Bookmarks'
                : 'Bookmarks'}
            </h1>

            <p className="text-muted-foreground">
              Save, organize, and manage your favorite links.
            </p>
          </div>

          <AddBookmarkForm
            bookmarks={filteredBookmarks}
            setBookmarks={setBookmarks}
            collectionId={activeCollection}
          />

          <BookmarkList
            bookmarks={filteredBookmarks}
            setBookmarks={setBookmarks}
            loading={loading}
            activeView={activeView}
          />
        </div>
      </div>
    </div>
  )
}