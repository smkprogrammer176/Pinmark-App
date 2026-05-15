'use client'

import { useState } from 'react'

import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

import { Plus } from 'lucide-react'

export default function AddBookmarkForm({
  bookmarks,
  setBookmarks,
  collectionId,
}: any) {
  const [url, setUrl] = useState('')
  const [loading, setLoading] =
    useState(false)

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault()

    if (!url) return

    setLoading(true)

    try {
      const response = await fetch(
        '/api/bookmarks',
        {
          method: 'POST',
          headers: {
            'Content-Type':
              'application/json',
          },
          body: JSON.stringify({
            url,
            collectionId: collectionId || null,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data?.error || 'Failed to save bookmark'
        )
      }

      setBookmarks([
        data,
        ...bookmarks,
      ])

      setUrl('')

      toast.success(
        'Bookmark saved successfully'
      )
    } catch (error) {
      console.error(error)

      toast.error(
        error instanceof Error
          ? error.message
          : 'Failed to save bookmark'
      )
    }

    setLoading(false)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3"
    >
      <Input
        type="url"
        placeholder="Paste a URL..."
        value={url}
        onChange={(e) =>
          setUrl(e.target.value)
        }
      />

      <Button
        type="submit"
        disabled={loading}
      >
        <Plus className="w-4 h-4 mr-2" />

        {loading ? 'Saving...' : 'Save'}
      </Button>
    </form>
  )
}