import { useState } from 'react'
import { ukrainianDate, type NewsItem } from './news'

export function NewsPhoto({ item }: { item: NewsItem }) {
  const [failed, setFailed] = useState(false)
  const showPhoto = item.imageUrl && !failed

  return (
      <img
        className="aspect-video w-full bg-muted object-cover"
        src={showPhoto ? item.imageUrl : '/solar-panels.svg'}
        lang={showPhoto ? 'en' : 'uk'}
        alt={showPhoto ? item.imageAlt : 'Ілюстрація сонячних панелей на тлі сонця'}
        onError={showPhoto ? () => setFailed(true) : undefined}
      />
  )
}

export function NewsCard({ item, onOpen }: { item: NewsItem; onOpen: (trigger: HTMLButtonElement) => void }) {
  return (
    <article className="relative flex flex-col rounded-2xl border border-divider bg-surface shadow-xs">
      <div className="overflow-hidden rounded-t-2xl"><NewsPhoto item={item} /></div>
      <div className="@container flex grow flex-col p-5 xl:p-6">
        <h2
          lang={item.title ? 'en' : 'uk'}
          className="mb-6 text-[1.25rem] leading-snug font-bold tracking-[-0.02em] wrap-anywhere xl:text-[1.375rem]"
        >
          <button type="button" aria-haspopup="dialog" onClick={event => onOpen(event.currentTarget)}
            className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-(--focus)">
            {item.title || 'Без заголовка'}
          </button>
        </h2>
        <div className="mt-auto flex flex-col gap-2 border-t border-divider pt-4 text-[0.8125rem] font-medium text-secondary @min-[270px]:flex-row @min-[270px]:items-center @min-[270px]:justify-between">
          <span className="flex items-center gap-2 font-semibold text-secondary">
            <span className="size-2 rounded-full bg-amber-400" />
            {item.source}
          </span>
          {item.date
            ? <time dateTime={item.date.toISOString()}>{ukrainianDate.format(item.date)}</time>
            : <span>Дата невідома</span>}
        </div>
      </div>
    </article>
  )
}
