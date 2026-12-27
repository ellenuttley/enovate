/** Structured data for one area of work. Never add offers or prices here. */
export const serviceSchema = (name: string, description: string, { url, site }: { url: URL; site?: URL }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  provider: { '@id': new URL('/#business', site).href },
  areaServed: 'South Yorkshire',
  url: new URL(url.pathname, site).href,
});
