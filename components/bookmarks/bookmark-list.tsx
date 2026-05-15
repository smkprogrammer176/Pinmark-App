'use client'

import { useMemo, useState } from 'react'

import { Input } from '@/components/ui/input'

import BookmarkCard from './bookmark-card'

type ViewMode = 'all' | 'favorites' | 'recent'

type Props = {
  bookmarks: any[]
  setBookmarks: any
  activeView: ViewMode
  isLoading: boolean
}

export default function BookmarkList({
  bookmarks,
  setBookmarks,
  activeView,
  isLoading,
}: Props) {
  const [search, setSearch] = useState('')

  const filteredBookmarks = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    const viewBookmarks =
      activeView === 'favorites'
        ? bookmarks.filter((bookmark) => bookmark.favorite)
        : activeView === 'recent'
        ? [...bookmarks].sort(
            (a, b) =>
              new Date(b.createdAt).getTime() -
              new Date(a.createdAt).getTime()
          )
        : bookmarks

    return viewBookmarks.filter((bookmark) =>
      [bookmark.title, bookmark.url]
        .join(' ')
        .toLowerCase()
        .includes(normalizedSearch)
    )
  }, [activeView, bookmarks, search])

  const emptyMessage =
    activeView === 'favorites'
      ? 'No favorites yet. Star a bookmark to keep it here.'
      : activeView === 'recent'
      ? 'No recent bookmarks found. Add one to populate this view.'
      : 'No bookmarks found. Add your first bookmark to get started.'

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          placeholder="Search bookmarks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <p className="text-sm text-muted-foreground">
          {isLoading
            ? 'Loading bookmarks...'
            : `${filteredBookmarks.length} bookmark${filteredBookmarks.length === 1 ? '' : 's'}`}
        </p>
      </div>

      {isLoading ? (
        <div className="grid gap-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="rounded-lg border border-border bg-card overflow-hidden"
            >
              <div className="h-1 bg-gradient-to-r from-primary/40 to-transparent" />
              <div className="p-4 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-lg bg-muted animate-pulse" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-muted rounded animate-pulse w-3/4" />
                    <div className="h-3 bg-muted rounded animate-pulse w-1/2" />
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="h-3 bg-muted rounded animate-pulse w-1/3" />
                  <div className="flex gap-2">
                    <div className="w-8 h-8 bg-muted rounded animate-pulse" />
                    <div className="w-8 h-8 bg-muted rounded animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredBookmarks.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border bg-card/50 p-10">
          <p className="text-sm text-muted-foreground text-center">{emptyMessage}</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredBookmarks.map((bookmark) => (
            <BookmarkCard
              key={bookmark.id}
              bookmark={bookmark}
              bookmarks={bookmarks}
              setBookmarks={setBookmarks}
            />
          ))}
        </div>
      )}
    </div>
  )
}