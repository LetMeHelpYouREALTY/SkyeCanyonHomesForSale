'use client';

import AeoLeadAnswer from '@/components/aeo-lead-answer';
import { CalendlyPopupButton } from '@/components/calendly-widget';
import HomebotWidget from '@/components/homebot-widget';
import PageHero from '@/components/sections/page-hero';
import { getHeroImageProps } from '@/data/hero-images';
import GbpLocalSection from '@/components/gbp-local-section';
import HeadingImage from '@/components/heading-image';
import RelatedSearches from '@/components/related-searches';
import { siteConfig } from '@/config/site.config';
import { sectionImages } from '@/data/section-images';

export default function SellerAgentServices() {
  return (
    <>
      <div className="min-h-screen bg-gray-50">

      <PageHero
        title={`${siteConfig.hyperlocal.entity} Listing Agent | Dr. Jan Duffy`}
        subtitle={`Listing and marketing for ${siteConfig.hyperlocal.entity} resale homes in Las Vegas NV ${siteConfig.hyperlocal.zip}. Confirm comps on live MLS.`}
        {...getHeroImageProps('seller-agent')}
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={siteConfig.realscoutOnboarding}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-green-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition-colors text-center"
          >
            Search Homes
          </a>
          <CalendlyPopupButton
            text="Schedule a Listing Consultation"
            className="bg-white/20 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/30 border-2 border-white/40 transition-colors"
          />
          <a
            href={`tel:${siteConfig.phoneTel}`}
            className="bg-white/20 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/30 border-2 border-white/40 transition-colors"
            aria-label={`Call Dr. Jan Duffy at ${siteConfig.phone}`}
          >
            Call {siteConfig.phone}
          </a>
        </div>
      </PageHero>

        <AeoLeadAnswer
          page="selling"
          heading={`How do I sell a home in ${siteConfig.hyperlocal.entity} ${siteConfig.hyperlocal.zip}?`}
        />

        {/* Home Valuation Widget */}
        <section className="py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Know Your Home's Value Before You List
              </h2>
              <p className="text-lg text-gray-600">
                Enter your Skye Canyon address for a Homebot estimate. Confirm the number against
                live MLS comps with Dr. Jan Duffy before you list.
              </p>
              <HeadingImage
                {...sectionImages.valuation}
                className="w-full h-48 object-cover rounded-xl mb-8"
              />
            </div>
            <div className="bg-gray-50 rounded-2xl p-6 shadow-sm border border-gray-100">
              <HomebotWidget id="homebot_seller" className="w-full min-h-[200px]" />
            </div>
            <p className="text-center text-sm text-gray-500 mt-4">
              Powered by Homebot. Confirm the estimate against live MLS comps.
            </p>
          </div>
        </section>
        <GbpLocalSection heading="List your Skye Canyon home with Dr. Jan Duffy" />
        <RelatedSearches searchType="general" />

      </div>
    </>
  );
}
