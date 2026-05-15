'use client'

import { useEffect, useState } from 'react'

import {
  ExternalLink,
  Trash2,
  Star,
} from 'lucide-react'

import { formatDistanceToNow } from 'date-fns'

import { toast } from 'sonner'

type Props = {
  bookmark: any
  bookmarks: any[]
  setBookmarks: any
}

export default function BookmarkCard({
  bookmark,
  bookmarks,
  setBookmarks,
}: Props) {
  const [mounted, setMounted] =
    useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])
  const [isFavoriteLoading, setIsFavoriteLoading] = useState(false)
  const [isDeleteLoading, setIsDeleteLoading] = useState(false)

  async function toggleFavorite() {
    setIsFavoriteLoading(true)
    try {
      const response = await fetch('/api/bookmarks', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: bookmark.id,
          favorite: !bookmark.favorite,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to update favorite')
      }

      const updatedBookmark = await response.json()

      setBookmarks(
        bookmarks.map((b) =>
          b.id === bookmark.id ? updatedBookmark : b
        )
      )

      toast.success(
        updatedBookmark.favorite
          ? 'Added to favorites'
          : 'Removed from favorites'
      )
    } catch (error) {
      console.error(error)
      toast.error('Unable to update favorite')
    } finally {
      setIsFavoriteLoading(false)
    }
  }

  async function deleteBookmark() {
    setIsDeleteLoading(true)
    try {
      await fetch(
        `/api/bookmarks?id=${bookmark.id}`,
        {
          method: 'DELETE',
        }
      )

      const updatedBookmarks =
        bookmarks.filter(
          (b) => b.id !== bookmark.id
        )

      setBookmarks(updatedBookmarks)

      toast.success(
        'Bookmark deleted'
      )
    } catch (error) {
      console.error(error)

      toast.error(
        'Failed to delete bookmark'
      )
    } finally {
      setIsDeleteLoading(false)
    }
  }

  return (
    <div className="pm-card">
      <div className="h-1 bg-pink-500" />

      <div className="p-4 flex flex-col gap-4 flex-1">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-pink-100 flex items-center justify-center flex-shrink-0">
            {bookmark.favicon && (
              <img
                src={bookmark.favicon}
                alt="favicon"
                className="w-6 h-6 rounded-sm"
              />
            )}
          </div>

          <div className="flex-1">
            <h2 className="text-sm font-semibold leading-6 line-clamp-2">
              {bookmark.title}
            </h2>
          </div>
        </div>

        <span className="pm-pill bg-pink-100 text-pink-600 self-start">
          {new URL(
            bookmark.url
          ).hostname.replace(
            'www.',
            ''
          )}
        </span>

        <div className="flex items-center justify-between border-t pt-3 mt-auto">
          <p className="text-xs text-muted-foreground">
  Added{' '}
  {mounted
    ? formatDistanceToNow(
        new Date(
          bookmark.createdAt
        )
      )
    : ''}
  ago
</p>

          <div className="flex gap-1">
            <a
              href={bookmark.url}
              target="_blank"
              className="pm-action-btn"
            >
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              onClick={toggleFavorite}
              disabled={isFavoriteLoading}
              className={`pm-action-btn transition-all ${
                bookmark.favorite
                  ? 'fav-on'
                  : ''
              } ${isFavoriteLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Star
                className="w-4 h-4"
                fill={
                  bookmark.favorite
                    ? 'currentColor'
                    : 'none'
                }
              />
            </button>

            <button
              onClick={deleteBookmark}
              disabled={isDeleteLoading}
              className={`pm-action-btn del transition-all ${isDeleteLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}