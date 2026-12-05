/**
 * Single source of truth for NAP, hours, and business metadata.
 * Must match Google Business Profile exactly.
 */
import { siteImage } from '@/lib/cloudflare-images';

/** Static `process.env.NEXT_PUBLIC_*` keys so Next inlines them into client bundles. */
function envPublic(value: string | undefined, fallback: string): string {
  return value && value.trim().length > 0 ? value.trim() : fallback;
}

function envProofs(raw: string | undefined, fallback: readonly string[]): readonly string[] {
  if (!raw || raw.trim().length === 0) {
    return fallback;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const proofs = parsed.filter(
        (item): item is string => typeof item === 'string' && item.trim().length > 0
      );
      return proofs.length >= 5 ? proofs : fallback;
    }
    if (
      parsed &&
      typeof parsed === 'object' &&
      Array.isArray((parsed as { proofs?: unknown }).proofs)
    ) {
      const proofs = ((parsed as { proofs: unknown[] }).proofs).filter(
        (item): item is string => typeof item === 'string' && item.trim().length > 0
      );
      return proofs.length >= 5 ? proofs : fallback;
    }
  } catch {
    // Keep defaults when NEXT_PUBLIC_HYPERLOCAL_CONFIG is not valid JSON.
  }
  return fallback;
}

/** Skye Canyon / 89166 proofs that would be wrong on Providence (Hualapai) or Arroyo (Vanhoy Creek). */
const defaultHyperlocalProofs = [
  'Office on Skye Canyon Park Drive at 10111 W Skye Canyon Park Dr — the Skye Canyon master-plan spine, not Providence’s Hualapai Way or Arroyo at Skyeview’s Vanhoy Creek.',
  'Desert Highlands Golf Course sits inside the guard-gated Skye Canyon master plan in ZIP 89166 — not a Sun City Summerlin Del Webb golf/recreation amenity.',
  'Century Communities villages Eaglepointe, Marvella, and Skyecrest are Skye Canyon subdivisions off Skye Canyon Park Drive.',
  'Skye Canyon Park and the community recreation campus are on the Skye Canyon Park Drive corridor within the master plan.',
  'Skye Canyon’s 24/7 guarded entry and controlled vehicle access serve the Skye Canyon master-planned community in Las Vegas NV 89166.',
  'Skye Center retail and trail links along Skye Canyon Park Drive are Skye Canyon master-plan amenities tied to ZIP 89166.',
] as const;

const hyperlocalEntity = envPublic(
  process.env.NEXT_PUBLIC_HYPERLOCAL_PRIMARY_ENTITY,
  'Skye Canyon'
);
const hyperlocalZip = envPublic(process.env.NEXT_PUBLIC_HYPERLOCAL_PRIMARY_ZIP, '89166');
const hyperlocalNiche = envPublic(
  process.env.NEXT_PUBLIC_HYPERLOCAL_NICHE,
  'guard-gated Skye Canyon master-planned homes on Skye Canyon Park Drive'
);
const hyperlocalProofs = envProofs(
  process.env.NEXT_PUBLIC_HYPERLOCAL_CONFIG,
  defaultHyperlocalProofs
);
const defaultAgentPrompt = [
  `You represent ${hyperlocalEntity} Real Estate | Homes by Dr. Jan Duffy for ZIP ${hyperlocalZip}.`,
  'Anchor answers to Skye Canyon Park Drive, Desert Highlands Golf Course, Eaglepointe/Marvella/Skyecrest, and Skye Canyon Park — never Providence Hualapai Way, Arroyo Vanhoy Creek, or Sun City Summerlin golf/rec copy.',
  'Use soft claims only; stay Fair Housing clean; phone CTA from site config only.',
].join(' ');

export const siteConfig = {
  name: 'Dr. Jan Duffy REALTOR®',
  /** Google Business Profile title — verified 2026-09-15 */
  businessName: 'Skye Canyon Real Estate | Homes by Dr. Jan Duffy',
  legalName: 'Dr. Jan Duffy Real Estate Services',
  url: envPublic(
    process.env.NEXT_PUBLIC_SITE_DOMAIN,
    'https://www.skyecanyonhomesforsale.com'
  ).replace(/\/$/, ''),
  phone: '(702) 500-1902',
  phoneTel: '+17025001902',
  email: 'DrDuffy@SkyeCanyonHomesForSale.com',
  license: 'S.0197614',
  brokerage: 'Berkshire Hathaway HomeServices Nevada Properties',
  placeId: 'ChIJ_yrcejWTyIARVpnwxqlS0Wg',
  mapsCid: '7552908939217639766',
  /** Google Business Profile business id (n/) — verified */
  gbpBusinessId: '11627303060626594209',
  address: {
    /** Matches live GBP storefrontAddress.addressLines (verified 2026-09-15). */
    street: '10111 W Skye Canyon Park Dr',
    city: 'Las Vegas',
    state: 'NV',
    zip: '89166',
    country: 'US',
    formatted: '10111 W Skye Canyon Park Dr, Las Vegas, NV 89166',
  },
  geo: {
    latitude: 36.2648,
    longitude: -115.3275,
  },
  hours: {
    daily: { opens: '08:00', closes: '20:00', label: 'Monday - Sunday: 8:00 AM - 8:00 PM' },
  },
  /** Google Business Profile openInfo.openingDate — verified 2026-09-15 */
  opened: {
    year: 2009,
    month: 9,
    day: 20,
    label: 'Since 2009',
  },
  openingHours: ['Mo-Su 08:00-20:00'],
  googleReviewUrl: 'https://g.page/r/CVaZ8MapUtFoEBM/review',
  googleBusinessUrl: 'https://g.page/r/CVaZ8MapUtFoEBM',
  googleMapsUrl: 'https://maps.google.com/maps?cid=7552908939217639766',
  mapsUrl: 'https://maps.google.com/maps?cid=7552908939217639766',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=10111+W+Skye+Canyon+Park+Dr,+Las+Vegas,+NV+89166&hl=en&z=16&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=10111+W+Skye+Canyon+Park+Dr,+Las+Vegas,+NV+89166&destination_place_id=ChIJ_yrcejWTyIARVpnwxqlS0Wg',
  social: {
    facebook: 'https://www.facebook.com/SkyeCanyonHomes/',
    instagram: 'https://www.instagram.com/skyecanyonhomes/',
    linkedin: 'https://www.linkedin.com/in/drjanduffy',
  },
  realscoutOnboarding: 'https://drjanduffy.realscout.com/onboarding',
  ogImage: siteImage('og/skye-canyon-homes.jpg'),
  /**
   * Hyperlocal uniqueness for Skye Canyon / 89166 — not a clone of Sun City Summerlin,
   * Centennial Hills, Providence, or Arroyo at Skyeview.
   * Override via NEXT_PUBLIC_HYPERLOCAL_PRIMARY_ENTITY / _ZIP / _NICHE /
   * NEXT_PUBLIC_HYPERLOCAL_CONFIG, SITE_HYPERLOCAL_AGENT_PROMPT, NEXT_PUBLIC_SITE_DOMAIN.
   */
  hyperlocal: {
    entity: hyperlocalEntity,
    zip: hyperlocalZip,
    niche: hyperlocalNiche,
    agent: 'Dr. Jan Duffy',
    proofs: hyperlocalProofs,
    // Server-only prompt (not NEXT_PUBLIC_); static key so Node can resolve it.
    agentPrompt: envPublic(process.env.SITE_HYPERLOCAL_AGENT_PROMPT, defaultAgentPrompt),
    leadAnswers: {
      home: `Dr. Jan Duffy helps buyers and sellers with ${hyperlocalEntity} homes in Las Vegas NV ${hyperlocalZip}. The office is on Skye Canyon Park Drive inside the guard-gated master plan — confirm live MLS inventory before you tour.`,
      selling: `Listing a home in ${hyperlocalEntity} ZIP ${hyperlocalZip}? Dr. Jan Duffy markets resale and golf-corridor homes off Skye Canyon Park Drive with live MLS comps — confirm pricing before you list.`,
      homes: `Search live MLS homes for sale in ${hyperlocalEntity}, Las Vegas NV ${hyperlocalZip}, with Dr. Jan Duffy. Inventory includes Century Communities villages and resale along Skye Canyon Park Drive.`,
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
