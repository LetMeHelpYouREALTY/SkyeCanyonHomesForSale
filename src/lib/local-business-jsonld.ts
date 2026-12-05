import { siteConfig } from '@/config/site.config';
import { absoluteSiteImage } from '@/lib/cloudflare-images';

export function buildLocalBusinessJsonLd(): Record<string, unknown> {
  const imageBase = siteConfig.url;
  const { hyperlocal } = siteConfig;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['RealEstateAgent', 'LocalBusiness'],
        '@id': `${siteConfig.url}/#localbusiness`,
        name: siteConfig.businessName,
        alternateName: siteConfig.name,
        legalName: siteConfig.legalName,
        description: `${hyperlocal.entity} real estate with Dr. Jan Duffy for ${hyperlocal.niche} in Las Vegas NV ${hyperlocal.zip}. Office on Skye Canyon Park Drive.`,
        url: siteConfig.url,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        image: [
          absoluteSiteImage('gbp/cover.jpg', imageBase),
          absoluteSiteImage('gbp/profile.jpg', imageBase),
          absoluteSiteImage('gbp/park.jpg', imageBase),
          absoluteSiteImage('gbp/recreation.jpg', imageBase),
          absoluteSiteImage('gbp/clubhouse.jpg', imageBase),
          absoluteSiteImage('heroes/home.jpg', imageBase),
        ],
        logo: {
          '@type': 'ImageObject',
          url: absoluteSiteImage('og/skye-canyon-homes.jpg', imageBase),
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.state,
          postalCode: siteConfig.address.zip,
          addressCountry: siteConfig.address.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: siteConfig.geo.latitude,
          longitude: siteConfig.geo.longitude,
        },
        hasMap: siteConfig.mapsUrl,
        identifier: [
          {
            '@type': 'PropertyValue',
            name: 'Google Place ID',
            value: siteConfig.placeId,
          },
          {
            '@type': 'PropertyValue',
            name: 'Google Business Profile n/',
            value: siteConfig.gbpBusinessId,
          },
        ],
        foundingDate: `${siteConfig.opened.year}-${String(siteConfig.opened.month).padStart(2, '0')}-${String(siteConfig.opened.day).padStart(2, '0')}`,
        openingHours: siteConfig.openingHours,
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: siteConfig.hours.daily.opens,
            closes: siteConfig.hours.daily.closes,
          },
        ],
        areaServed: [
          {
            '@type': 'Place',
            name: hyperlocal.entity,
            address: {
              '@type': 'PostalAddress',
              postalCode: hyperlocal.zip,
              addressLocality: 'Las Vegas',
              addressRegion: 'NV',
              addressCountry: 'US',
              streetAddress: siteConfig.address.street,
            },
          },
          { '@type': 'Place', name: 'Northwest Las Vegas' },
        ],
        knowsAbout: [...hyperlocal.proofs],
        priceRange: '$$',
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          name: `Nevada Real Estate License ${siteConfig.license}`,
          credentialCategory: 'license',
          recognizedBy: {
            '@type': 'Organization',
            name: 'Nevada Real Estate Division',
          },
        },
        memberOf: {
          '@type': 'Organization',
          name: siteConfig.brokerage,
        },
        sameAs: [
          ...Object.values(siteConfig.social),
          siteConfig.googleMapsUrl,
          siteConfig.googleBusinessUrl,
          siteConfig.googleReviewUrl,
          `https://www.google.com/maps/place/?q=place_id:${siteConfig.placeId}`,
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        name: siteConfig.businessName,
        alternateName: siteConfig.name,
        url: siteConfig.url,
        description: `Hyperlocal ${hyperlocal.entity} / ZIP ${hyperlocal.zip} site for Dr. Jan Duffy — not a clone of Sun City Summerlin, Centennial Hills, Providence, or Arroyo at Skyeview.`,
        publisher: { '@id': `${siteConfig.url}/#localbusiness` },
        inLanguage: 'en-US',
      },
    ],
  };
}
