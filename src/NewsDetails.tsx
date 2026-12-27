import { useLayoutEffect, useRef } from 'react'
import { NewsPhoto } from './NewsCard'
import { ukrainianDate, type NewsItem } from './news'

export function NewsDetails({ item, onClose }: { item: NewsItem; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const pressedOutside = useRef(false)

  useLayoutEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog ref={dialog} aria-labelledby="news-title" lang="uk"
      className="m-auto w-[min(42rem,85vw)] rounded-2xl bg-surface text-inherit shadow-xl backdrop:bg-black/65"
      onClose={event => {
        // Strict Mode can queue a close event before reopening the dialog.
        if (!event.currentTarget.open) onClose()
      }}
      onPointerDown={event => {
        pressedOutside.current = event.target === event.currentTarget && event.button === 0
      }}
      onClick={event => {
        // Wait for the complete tap so its click cannot move focus behind the dialog.
        if (pressedOutside.current && event.target === event.currentTarget) {
          const bounds = event.currentTarget.getBoundingClientRect()
          if (event.clientX < bounds.left || event.clientX >= bounds.right ||
              event.clientY < bounds.top || event.clientY >= bounds.bottom) {
            event.currentTarget.close()
          }
        }
        pressedOutside.current = false
      }}>
      <div className="flex max-h-[90dvh] flex-col wrap-anywhere">
        <div className="flex shrink-0 justify-end border-b border-divider p-3">
          <button type="button" onClick={() => dialog.current?.close()}
            className="cursor-pointer rounded-xl bg-amber-400 px-4 py-2.5 font-bold text-slate-950 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4">
            Закрити
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain p-5 sm:p-7" tabIndex={0}>
          <h2 id="news-title" lang={item.title ? 'en' : 'uk'} className="text-xl leading-snug font-bold sm:text-2xl">
            {item.title || 'Без заголовка'}
          </h2>
          <div className="my-4 flex flex-wrap gap-x-4 text-sm text-secondary">
            <span lang="en">{item.source}</span>
            {item.date
              ? <time dateTime={item.date.toISOString()}>{ukrainianDate.format(item.date)}</time>
              : <span>Дата невідома</span>}
          </div>
          <div className="overflow-hidden rounded-xl"><NewsPhoto item={item} /></div>
          <p lang={item.description ? 'en' : 'uk'} className="my-5 leading-relaxed">
            {item.description || 'Опис недоступний'}
          </p>
          {item.articleUrl
            ? <a href={item.articleUrl} target="_blank" rel="noopener noreferrer"
                className="inline-block font-bold underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4">
                Читати оригінал
              </a>
            : <span>Посилання недоступне</span>}
        </div>
      </div>
    </dialog>
  )
}
