'use client'

import { Bookmark, Star, Clock, X } from 'lucide-react'

import { Button } from '@/components/ui/button'

type ViewMode = 'all' | 'favorites' | 'recent'

type SidebarItem = {
  value: ViewMode
  label: string
  icon: typeof Bookmark
}

type Props = {
  activeView: ViewMode
  setActiveView: (view: ViewMode) => void
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const navItems: SidebarItem[] = [
  { value: 'all', label: 'All Bookmarks', icon: Bookmark },
  { value: 'favorites', label: 'Favorites', icon: Star },
  { value: 'recent', label: 'Recent', icon: Clock },
]

export default function Sidebar({
  activeView,
  setActiveView,
  isOpen,
  setIsOpen,
}: Props) {
  return (
    <>
      <div
        className={
          'fixed inset-0 z-40 bg-black/40 transition-opacity md:hidden ' +
          (isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none')
        }
        onClick={() => setIsOpen(false)}
      />

      <aside
        className={
          'fixed inset-y-0 left-0 z-50 w-[min(280px,90vw)] transform bg-background p-4 shadow-2xl transition-transform duration-300 md:static md:translate-x-0 md:w-full ' +
          (isOpen ? 'translate-x-0' : '-translate-x-full')
        }
      >
        <div className="flex items-center justify-between mb-6 md:hidden">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Collections
            </p>
            <h2 className="text-lg font-semibold">Bookmark views</h2>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeView === item.value

            return (
              <Button
                key={item.value}
                variant={isActive ? 'secondary' : 'ghost'}
                className="w-full justify-start"
                onClick={() => {
                  setActiveView(item.value)
                  setIsOpen(false)
                }}
              >
                <Icon className="w-4 h-4 mr-3" />
                {item.label}
              </Button>
            )
          })}
        </div>
      </aside>

      <aside className="hidden md:block w-72 border-r bg-background p-4">
        <div className="space-y-3">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Collections
            </p>
            <h2 className="text-lg font-semibold">Bookmark views</h2>
          </div>

          <div className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeView === item.value

              return (
                <Button
                  key={item.value}
                  variant={isActive ? 'secondary' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setActiveView(item.value)}
                >
                  <Icon className="w-4 h-4 mr-3" />
                  {item.label}
                </Button>
              )
            })}
          </div>
        </div>
      </aside>
    </>
  )
}