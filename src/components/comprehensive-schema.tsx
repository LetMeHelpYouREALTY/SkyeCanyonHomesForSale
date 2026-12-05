'use client';

import { siteConfig } from '@/config/site.config';

interface SchemaMarkupProps {
  pageType?: 'homepage' | 'service' | 'about' | 'properties' | 'generic';
  serviceName?: string;
  breadcrumbs?: Array<{
    name: string;
    url: string;
  }>;
}

export default function ComprehensiveSchemaMarkup({
  serviceName,
  breadcrumbs = [],
}: SchemaMarkupProps) {
  const organizationSchema = {
    '@type': 'Organization',
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.businessName,
    url: siteConfig.url,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.phone,
      contactType: 'customer service',
      availableLanguage: 'English',
      areaServed: 'US-NV',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.zip,
      addressCountry: siteConfig.address.country,
    },
    knowsAbout: [...siteConfig.hyperlocal.proofs],
    sameAs: [
      ...Object.values(siteConfig.social),
      siteConfig.googleMapsUrl,
      siteConfig.googleBusinessUrl,
    ],
  };

  const getServiceSchema = () => {
    if (!serviceName) {
      return null;
    }

    const serviceSchemas: Record<string, object> = {
      'buyer-agent': {
        '@type': 'Service',
        name: 'Skye Canyon Buyer Agent Services',
        description: 'Buyer representation for Skye Canyon homes and investment properties in Las Vegas NV 89166.',
        provider: { '@type': 'RealEstateAgent', name: siteConfig.name },
        areaServed: 'Las Vegas, NV',
        serviceType: 'Real Estate Buyer Agent',
      },
      'first-time-buyer': {
        '@type': 'Service',
        name: 'Skye Canyon First-Time Buyer Services',
        description: 'Support for first-time homebuyers including loan guidance and closing assistance.',
        provider: { '@type': 'RealEstateAgent', name: siteConfig.name },
        serviceType: 'First-Time Homebuyer Assistance',
      },
      'luxury-properties': {
        '@type': 'Service',
        name: 'Skye Canyon Luxury Property Services',
        description: 'Luxury home marketing and sales for high-end Skye Canyon properties.',
        provider: { '@type': 'RealEstateAgent', name: siteConfig.name },
        serviceType: 'Luxury Real Estate',
      },
      'new-construction': {
        '@type': 'Service',
        name: 'Skye Canyon New Construction Services',
        description: 'New construction home sales with builder partnerships.',
        provider: { '@type': 'RealEstateAgent', name: siteConfig.name },
        serviceType: 'New Construction Real Estate',
      },
    };

    return serviceSchemas[serviceName] ?? null;
  };

  const getBreadcrumbSchema = () => {
    if (breadcrumbs.length === 0) {
      return null;
    }

    return {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    };
  };

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: siteConfig.businessName,
    alternateName: siteConfig.name,
    url: siteConfig.url,
    description: `Hyperlocal ${siteConfig.hyperlocal.entity} / ZIP ${siteConfig.hyperlocal.zip} site for Dr. Jan Duffy — not a clone of Sun City Summerlin, Centennial Hills, Providence, or Arroyo at Skyeview.`,
    // Prefer LocalBusiness publisher (NAP) over a parallel #organization node.
    publisher: { '@id': `${siteConfig.url}/#localbusiness` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
    inLanguage: 'en-US',
  };

  const hyperlocalNote = {
    '@type': 'WebPage',
    '@id': `${siteConfig.url}/#hyperlocal`,
    name: `${siteConfig.hyperlocal.entity} hyperlocal uniqueness`,
    description: `Unique ${siteConfig.hyperlocal.entity} / ZIP ${siteConfig.hyperlocal.zip} coverage for Dr. Jan Duffy on Skye Canyon Park Drive — distinct from Sun City Summerlin, Centennial Hills, Providence (Hualapai Way), and Arroyo at Skyeview (Vanhoy Creek).`,
    about: siteConfig.hyperlocal.proofs.map((proof) => ({
      '@type': 'Thing',
      name: proof,
    })),
    isPartOf: { '@id': `${siteConfig.url}/#website` },
  };

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      organizationSchema,
      websiteSchema,
      hyperlocalNote,
      getServiceSchema(),
      getBreadcrumbSchema(),
    ].filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
