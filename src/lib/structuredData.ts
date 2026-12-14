/** JSON-LD LocalBusiness entries carried over from the WordPress site. */
export const localBusinessSchema = (url: string) => [
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Online Marketing for Doctors',
    url,
    telephone: '02 9191 7388',
    address: { '@type': 'PostalAddress', streetAddress: '444 Harris street', addressLocality: 'Ultimo', addressRegion: 'NSW', postalCode: '2007' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Online Marketing for Doctors Melbourne',
    url,
    telephone: '+61 3 9008 6996',
    address: { '@type': 'PostalAddress', streetAddress: '58/24-38 Little Bourke Street', addressLocality: 'Melbourne', addressRegion: 'VIC', postalCode: '3000' },
  },
];
