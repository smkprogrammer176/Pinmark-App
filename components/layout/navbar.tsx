'use client'

import { useEffect, useState } from 'react'

import {
  Bookmark,
  Moon,
  SunMedium,
  Menu,
} from 'lucide-react'

import { Button } from '@/components/ui/button'

import {
  UserButton,
  SignInButton,
} from '@clerk/nextjs'

type Props = {
  onOpenSidebar: () => void
}

export default function Navbar({
  onOpenSidebar,
}: Props) {
  const [theme, setTheme] =
    useState<'light' | 'dark'>(
      'light'
    )

  useEffect(() => {
    const storedTheme =
      window.localStorage.getItem(
        'theme'
      )

    const preferredTheme =
      storedTheme === 'dark' ||
      storedTheme === 'light'
        ? storedTheme
        : window.matchMedia(
            '(prefers-color-scheme: dark)'
          ).matches
        ? 'dark'
        : 'light'

    setTheme(preferredTheme)

    document.documentElement.classList.toggle(
      'dark',
      preferredTheme === 'dark'
    )
  }, [])

  function toggleTheme() {
    const nextTheme =
      theme === 'dark'
        ? 'light'
        : 'dark'

    setTheme(nextTheme)

    window.localStorage.setItem(
      'theme',
      nextTheme
    )

    document.documentElement.classList.toggle(
      'dark',
      nextTheme === 'dark'
    )
  }

  return (
    <header className="border-b bg-background/80 backdrop-blur sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onOpenSidebar}
            aria-label="Open navigation"
          >
            <Menu className="w-5 h-5" />
          </Button>

          <div className="w-11 h-11 rounded-2xl bg-pink-500 text-white flex items-center justify-center shadow-lg">
            <Bookmark className="w-5 h-5" />
          </div>

          <div>
            <h1
              className="text-2xl font-black tracking-tight"
              style={{
                fontFamily:
                  'Syne, sans-serif',
              }}
            >
              Pinmark
            </h1>

            <p className="text-sm text-muted-foreground">
              Save and organize your web.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? (
              <SunMedium className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </Button>

          <SignInButton mode="modal">
  <button className="pm-save-btn">
    Sign In
  </button>
</SignInButton>

<UserButton
  appearance={{
    elements: {
      avatarBox: 'w-10 h-10',
    },
  }}
/>
        </div>
      </div>
    </header>
  )
}