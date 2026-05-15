import { BookmarkX, Plus } from 'lucide-react'

type Props = {
  message?: string
  icon?: React.ReactNode
}

export default function EmptyState({ message, icon }: Props) {
  const defaultMessage = message || 'No bookmarks yet'
  const displayIcon = icon || <BookmarkX className="w-16 h-16" />

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="mb-6 text-muted-foreground/40">
        {displayIcon}
      </div>

      <h2 className="text-2xl font-bold text-foreground mb-2 text-center">
        {defaultMessage}
      </h2>

      <p className="text-muted-foreground text-center max-w-sm">
        {message ? 'Try adjusting your filters or add a new bookmark.' : 'Save your first bookmark to get started.'}
      </p>

      <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Plus className="w-4 h-4" />
        <span>Use the form above to add a bookmark</span>
      </div>
    </div>
  )
}