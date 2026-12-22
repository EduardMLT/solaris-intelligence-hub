import { toNewsItems, type NewsItem, type WordPressPost } from './news'

const POSTS_URL = 'https://www.solarpowerworldonline.com/wp-json/wp/v2/posts?search=solar&per_page=10&_embed=wp:featuredmedia&_fields=id,date_gmt,link,title,excerpt,featured_media,_links,_embedded'
const REQUEST_TIMEOUT_MS = 15000

export async function fetchNews(signal: AbortSignal): Promise<NewsItem[]> {
  const timeout = new AbortController()
  const timer = setTimeout(() => timeout.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(POSTS_URL, {
      signal: AbortSignal.any([signal, timeout.signal]),
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    const posts: unknown = await response.json()
    if (!Array.isArray(posts)) throw new Error('Invalid posts response')
    const records = posts.filter((post): post is WordPressPost =>
      post !== null && typeof post === 'object' && !Array.isArray(post)
    )
    return toNewsItems(records)
  } catch (error) {
    if (timeout.signal.aborted) throw new DOMException('Request timed out', 'TimeoutError')
    throw error
  } finally {
    clearTimeout(timer)
  }
}
