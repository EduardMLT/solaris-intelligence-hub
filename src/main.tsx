import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import './styles.css'
import { Catalog } from './Catalog'

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const label = dark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try {
      localStorage.setItem('solaris-theme', theme)
    } catch {
      // Keep the current selection even when persistence is unavailable.
    }
  }

  return (
    <button type="button" aria-label={label} onClick={toggleTheme}
      className="flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-control p-2.5 text-sm font-bold hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-4">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </>
        ) : <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />}
      </svg>
      <span className="hidden lg:inline">{label}</span>
    </button>
  )
}

createRoot(document.getElementById('root')!).render(
  <>
    <header className="border-b border-divider bg-surface">
      <div className="page-width flex min-h-19 items-center justify-between gap-2 sm:h-22 sm:gap-5">
        <div className="flex items-center gap-2.5 text-xl tracking-tight sm:shrink-0 sm:text-2xl">
          <img src="/sun.svg" alt="" width="42" height="42" className="size-9 sm:size-11" />
          <span><strong className="font-extrabold">Solaris</strong> Intelligence Hub</span>
        </div>
        <img src="/horizon.svg" alt="" className="hidden h-full min-w-0 object-contain object-right-bottom sm:block sm:ml-auto" />
        <ThemeToggle />
      </div>
    </header>
    <main className="page-width pt-8 pb-16 lg:pt-12">
      <h1 className="mb-7 text-[1.75rem] leading-tight font-extrabold tracking-[-0.035em] sm:text-[2rem] lg:mb-9 lg:text-[2.5rem]">
        Новини сонячної енергетики
      </h1>
      <Catalog />
    </main>
  </>,
)
