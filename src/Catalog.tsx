import { useEffect, useState } from 'react'
import { fetchNews } from './api'
import { NewsCard } from './NewsCard'
import type { NewsItem } from './news'

type CatalogState =
  | { status: 'loading' }
  | { status: 'ready'; items: NewsItem[] }
  | { status: 'error'; message: string }

export function Catalog() {
  const [state, setState] = useState<CatalogState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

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

  if (state.status === 'loading') {
    return (
      <div className="notice" role="status">
        <span className="size-10 rounded-full border-4 border-amber-100 border-t-amber-500 motion-safe:animate-spin" />
        Завантажуємо новини…
      </div>
    )
  }

  if (state.status === 'error') {
    return (
      <div className="notice" role="alert">
        <p>{state.message}</p>
        <button type="button" onClick={retry}
          className="cursor-pointer rounded-xl bg-amber-400 px-5 py-3 text-base font-bold hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4">
          Спробувати ще раз
        </button>
      </div>
    )
  }

  if (state.items.length === 0) {
    return <p className="notice" role="status">Наразі новин немає</p>
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {state.items.map(item => <NewsCard key={item.key} item={item} />)}
    </div>
  )
}
