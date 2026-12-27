import { useEffect, useRef, useState } from 'react'
import { fetchNews } from './api'
import { NewsCard } from './NewsCard'
import { NewsDetails } from './NewsDetails'
import type { NewsItem } from './news'

type CatalogState =
  | { status: 'loading' }
  | { status: 'ready'; items: NewsItem[] }
  | { status: 'error'; message: string }

export function Catalog() {
  const [state, setState] = useState<CatalogState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const [query, setQuery] = useState('')
  const [selection, setSelection] = useState<{ item: NewsItem; trigger: HTMLButtonElement } | null>(null)
  const searchInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetchNews(controller.signal).then(
      items => {
        if (!controller.signal.aborted) setState({ status: 'ready', items })
      },
      error => {
        if (controller.signal.aborted) return
        const message = error instanceof DOMException && error.name === 'TimeoutError'
          ? 'Час очікування відповіді вичерпано'
          : 'Не вдалося завантажити новини'
        setState({ status: 'error', message })
      },
    )
    return () => controller.abort()
  }, [attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt(previous => previous + 1)
  }

  function clearSearch() {
    setQuery('')
    searchInput.current?.focus()
  }

  if (state.status === 'loading') {
    return (
      <div className="notice" role="status">
        <span className="size-10 rounded-full border-4 border-muted border-t-current motion-safe:animate-spin" />
        Завантажуємо новини…
      </div>
    )
  }

  if (state.status === 'error') {
    return (
      <div className="notice" role="alert">
        <p>{state.message}</p>
        <button type="button" onClick={retry}
          className="cursor-pointer rounded-xl bg-amber-400 text-slate-950 px-5 py-3 text-base font-bold hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4">
          Спробувати ще раз
        </button>
      </div>
    )
  }

  if (state.items.length === 0) {
    return <p className="notice" role="status">Наразі новин немає</p>
  }

  const term = query.trim().toLowerCase()
  const visibleItems = term
    ? state.items.filter(item =>
        item.title.toLowerCase().includes(term) || item.source.toLowerCase().includes(term)
      )
    : state.items

  return (
    <>
      <div role="search" className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:flex-nowrap">
        <div className="relative w-full sm:min-w-0 sm:max-w-2xl sm:flex-1">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round"
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-secondary">
            <circle cx="10.5" cy="10.5" r="7" />
            <path d="m16 16 5 5" />
          </svg>
          <input
            ref={searchInput}
            type="search"
            aria-label="Пошук за заголовком або джерелом"
            placeholder="Пошук за заголовком або джерелом"
            value={query}
            onChange={event => setQuery(event.target.value)}
            className="h-12 w-full rounded-xl border border-control bg-surface pr-3 pl-11 text-base placeholder:text-sm placeholder:text-secondary focus:outline-2 focus:outline-offset-2 [&::-webkit-search-cancel-button]:hidden"
          />
        </div>
        <p role="status" className="text-sm font-semibold text-secondary sm:order-last sm:ml-auto">
          {term
            ? `Знайдено ${visibleItems.length} із ${state.items.length}`
            : `Усього новин — ${state.items.length}`}
        </p>
        <button type="button" onClick={clearSearch} disabled={!query}
          className="h-12 cursor-pointer rounded-xl bg-amber-400 text-slate-950 px-5 font-bold enabled:hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-default disabled:bg-muted disabled:text-secondary">
          Очистити
        </button>
      </div>
      {visibleItems.length === 0
        ? <p className="notice">За вашим запитом нічого не знайдено</p>
        : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map(item => (
              <NewsCard key={item.key} item={item} onOpen={trigger => setSelection({ item, trigger })} />
            ))}
          </div>
        )}
      {selection && (
        <NewsDetails item={selection.item} onClose={() => {
          selection.trigger.focus({ preventScroll: true })
          setSelection(null)
        }} />
      )}
    </>
  )
}
