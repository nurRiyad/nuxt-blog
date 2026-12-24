import type { BlogPost, ContentItem } from '~/types/blog'

export function toBlogCardPost(article: ContentItem, imageFallback = '/not-found.jpg'): BlogPost & { path: string } {
  return {
    path: article.path,
    title: typeof article.title === 'string' ? article.title : article.seo?.title || 'no-title available',
    description:
      typeof article.description === 'string' ? article.description : article.seo?.description || 'no-description available',
    image: typeof article.image === 'string' ? article.image : imageFallback,
    alt: typeof article.alt === 'string' ? article.alt : 'no alter data available',
    ogImage: typeof article.ogImage === 'string' ? article.ogImage : imageFallback,
    date: typeof article.date === 'string' ? article.date : 'not-date-available',
    tags: Array.isArray(article.tags) ? article.tags.filter((tag): tag is string => typeof tag === 'string') : [],
    published: article.published === true,
  }
}

// Parse dates in the format "1st Mar 2023". Returns null for anything that is not a valid date.
export function parseCustomDate(dateValue: unknown): Date | null {
  if (typeof dateValue !== 'string') return null

  const normalizedDate = dateValue.trim().replace(/(\d+)(st|nd|rd|th)(?=\s|$)/i, '$1')
  const date = new Date(normalizedDate)
  if (Number.isNaN(date.getTime())) return null

  // A date without a time is read as local midnight (ISO dates as UTC): use UTC so the day is the same on any server.
  if (/\d:\d|^\d{4}(-\d\d){0,2}$/.test(normalizedDate)) return date
  return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
}
