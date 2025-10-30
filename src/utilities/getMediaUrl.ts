const hostnamesToStrip = new Set(['localhost', '127.0.0.1', '::1'])

const registerHostname = (value?: string | null) => {
  if (!value) return

  try {
    const hostname = new URL(value).hostname
    if (hostname) hostnamesToStrip.add(hostname)
  } catch {
    // ignore invalid URLs
  }
}

if (typeof process !== 'undefined') {
  registerHostname(process.env.NEXT_PUBLIC_SERVER_URL)
  registerHostname(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : null,
  )
}

/**
 * Processes media resource URL to ensure proper formatting
 * @param url The original URL from the resource
 * @param cacheTag Optional cache tag to append to the URL
 * @returns Properly formatted URL with cache tag if provided
 */
export const getMediaUrl = (url: string | null | undefined, cacheTag?: string | null): string => {
  if (!url) return ''

  const cacheQuery =
    cacheTag && cacheTag !== '' ? `cacheTag=${encodeURIComponent(cacheTag)}` : undefined

  const appendCache = (value: string) => {
    if (!cacheQuery) return value
    return value.includes('?') ? `${value}&${cacheQuery}` : `${value}?${cacheQuery}`
  }

  if (url.startsWith('http://') || url.startsWith('https://')) {
    try {
      const parsed = new URL(url)
      if (hostnamesToStrip.has(parsed.hostname)) {
        const relative = `${parsed.pathname}${parsed.search ?? ''}`
        return appendCache(relative || '/')
      }
    } catch {
      // fall through to append cache to original URL
    }

    return appendCache(url)
  }

  const normalizedPath = url.startsWith('/') ? url : `/${url}`

  return appendCache(normalizedPath)
}

