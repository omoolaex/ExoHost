import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://exohost.com.ng'

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/_next/',
          '/admin/',
          '/dashboard/',
        ],
      },
      {
        // Block lower-quality "Scraper" bots while allowing Google/Bing
        userAgent: ['GPTBot', 'CCBot'], 
        disallow: ['/'], 
      }
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}