import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import './styles.css'
import { Catalog } from './Catalog'

createRoot(document.getElementById('root')!).render(
  <>
    <header className="border-b border-slate-200 bg-white">
      <div className="page-width flex h-19 items-center justify-between gap-5 sm:h-22">
        <div className="flex items-center gap-2.5 text-xl tracking-tight sm:shrink-0 sm:text-2xl">
          <img src="/sun.svg" alt="" width="42" height="42" className="size-9 sm:size-11" />
          <span><strong className="font-extrabold">Solaris</strong> Intelligence Hub</span>
        </div>
        <img src="/horizon.svg" alt="" className="hidden h-full min-w-0 object-contain object-right-bottom sm:block" />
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
