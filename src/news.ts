interface FeaturedMedia {
  source_url?: string
  alt_text?: string
  media_details?: { sizes?: { large?: { source_url?: string } } }
}

export interface WordPressPost {
  id?: number | null
  link?: string | null
  title?: { rendered?: unknown } | null
  date_gmt?: unknown
  _embedded?: { 'wp:featuredmedia'?: FeaturedMedia[] }
}

export interface NewsItem {
  readonly key: string
  id: number | null
  title: string
  date: Date | null
  imageUrl?: string
  imageAlt: string
  source: string
}

function plainText(value: unknown): string {
  if (typeof value !== 'string') return ''

  // Parse WordPress entities and markup in an inert fragment. Only text reaches React.
  const template = document.createElement('template')
  template.innerHTML = value
  template.content.querySelectorAll('script, style').forEach(node => node.remove())
  template.content.querySelectorAll('br').forEach(node => node.replaceWith(' '))
  const text = template.content.textContent?.trim() ?? ''
  return /^(null|undefined|invalid date)$/i.test(text) || !/[^\s\p{Cf}]/u.test(text) ? '' : text
}

function publicationDate(value: unknown): Date | null {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(value)) {
    return null
  }

  // WordPress date_gmt omits Z. Round-trip to reject normalized dates like February 30.
  const date = new Date(value + 'Z')
  if (!date.getUTCFullYear() || date.toISOString().slice(0, 19) !== value) return null
  return date
}

function imageUrl(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined
}

function normalizePost(post: WordPressPost) {
  const media = post._embedded?.['wp:featuredmedia']?.[0]
  return {
    id: typeof post.id === 'number' && Number.isSafeInteger(post.id) && post.id > 0 ? post.id : null,
    link: typeof post.link === 'string' ? post.link.trim() : '',
    title: plainText(post.title?.rendered),
    date: publicationDate(post.date_gmt),
    imageUrl: imageUrl(media?.media_details?.sizes?.large?.source_url) ?? imageUrl(media?.source_url),
    imageAlt: plainText(media?.alt_text),
    source: 'Solar Power World',
  }
}

function repeatedValues<T>(values: T[]): Set<T> {
  const seen = new Set<T>()
  const repeated = new Set<T>()
  for (const value of values) {
    if (seen.has(value)) repeated.add(value)
    seen.add(value)
  }
  return repeated
}

// Assign keys to the full feed once, before any filtering or sorting in the UI.
export function toNewsItems(posts: WordPressPost[]): NewsItem[] {
  const items = posts.map(normalizePost)
  const repeatedIds = repeatedValues(items.map(item => item.id))
  const repeatedLinks = repeatedValues(items.map(item => item.link))
  const occurrences = new Map<string, number>()

  return items.map(({ link, ...item }) => {
    const { id, title, date, imageUrl, imageAlt } = item
    let identity: string
    if (id !== null && !repeatedIds.has(id)) {
      identity = `id:${id}`
    } else if (link && !repeatedLinks.has(link)) {
      identity = `url:${link}`
    } else {
      // Keep even indistinguishable copies, numbering only within the same group.
      const signature = JSON.stringify([id, link, title, date, imageUrl, imageAlt])
      const occurrence = (occurrences.get(signature) ?? 0) + 1
      occurrences.set(signature, occurrence)
      identity = `content:${signature}:${occurrence}`
    }
    return { ...item, key: `solar-power-world:${identity}` }
  })
}

export const ukrainianDate = new Intl.DateTimeFormat('uk-UA', {
  timeZone: 'Europe/Kyiv',
  dateStyle: 'long',
})
