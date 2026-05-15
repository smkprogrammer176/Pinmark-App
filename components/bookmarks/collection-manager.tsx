'use client'

import { useState } from 'react'
import { Plus, X, Folder } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'

type Collection = {
  id: string
  name: string
  color: string
  count?: number
}

type Props = {
  collections: Collection[]
  setCollections: (collections: Collection[]) => void
  activeCollection: string | null
  setActiveCollection: (id: string | null) => void
}

const COLORS = [
  '#3b82f6', // blue
  '#ef4444', // red
  '#10b981', // green
  '#f59e0b', // amber
  '#8b5cf6', // purple
  '#ec4899', // pink
  '#14b8a6', // teal
  '#6366f1', // indigo
]

export default function CollectionManager({
  collections,
  setCollections,
  activeCollection,
  setActiveCollection,
}: Props) {
  const [isCreating, setIsCreating] = useState(false)
  const [newCollectionName, setNewCollectionName] = useState('')
  const [selectedColor, setSelectedColor] = useState(COLORS[0])

  async function createCollection() {
    if (!newCollectionName.trim()) {
      toast.error('Collection name is required')
      return
    }

    try {
      const response = await fetch('/api/collections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newCollectionName,
          color: selectedColor,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to create collection')
      }

      const newCollection = await response.json()
      setCollections([...collections, newCollection])
      setNewCollectionName('')
      setSelectedColor(COLORS[0])
      setIsCreating(false)
      toast.success('Collection created')
    } catch (error) {
      console.error(error)
      toast.error('Failed to create collection')
    }
  }

  async function deleteCollection(id: string) {
    try {
      await fetch(`/api/collections/${id}`, {
        method: 'DELETE',
      })

      setCollections(collections.filter((c) => c.id !== id))
      if (activeCollection === id) {
        setActiveCollection(null)
      }
      toast.success('Collection deleted')
    } catch (error) {
      console.error(error)
      toast.error('Failed to delete collection')
    }
  }

  return (
    <div className="space-y-3">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Collections
        </p>
        <div className="space-y-1">
          <Button
            variant={activeCollection === null ? 'secondary' : 'ghost'}
            className="w-full justify-start"
            onClick={() => setActiveCollection(null)}
            size="sm"
          >
            <Folder className="w-4 h-4 mr-2" />
            All Bookmarks
          </Button>

          {collections.map((collection) => (
            <div
              key={collection.id}
              className="flex items-center group"
            >
              <Button
                variant={activeCollection === collection.id ? 'secondary' : 'ghost'}
                className="flex-1 justify-start"
                onClick={() => setActiveCollection(collection.id)}
                size="sm"
              >
                <div
                  className="w-3 h-3 rounded-full mr-2 flex-shrink-0"
                  style={{ backgroundColor: collection.color }}
                />
                <span className="truncate">{collection.name}</span>
                {collection.count !== undefined && (
                  <span className="text-xs text-muted-foreground ml-auto">
                    {collection.count}
                  </span>
                )}
              </Button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  deleteCollection(collection.id)
                }}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-destructive/10 rounded ml-1"
              >
                <X className="w-4 h-4 text-destructive" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {!isCreating ? (
        <Button
          variant="outline"
          className="w-full justify-start"
          onClick={() => setIsCreating(true)}
          size="sm"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Collection
        </Button>
      ) : (
        <div className="space-y-2 p-2 bg-muted/50 rounded-lg">
          <Input
            placeholder="Collection name..."
            value={newCollectionName}
            onChange={(e) => setNewCollectionName(e.target.value)}
            className="text-sm h-8"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') createCollection()
              if (e.key === 'Escape') {
                setIsCreating(false)
                setNewCollectionName('')
              }
            }}
          />

          <div className="flex gap-1 flex-wrap">
            {COLORS.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-6 h-6 rounded-full transition-transform ${
                  selectedColor === color ? 'ring-2 ring-offset-1 ring-foreground scale-110' : ''
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <Button
              size="sm"
              className="flex-1"
              onClick={createCollection}
            >
              Create
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="flex-1"
              onClick={() => {
                setIsCreating(false)
                setNewCollectionName('')
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
