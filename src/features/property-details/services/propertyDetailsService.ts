import listingsContent from "../../listings/data/listingsContent.json";
import propertyDetailsConfig from "../data/propertyDetailsContent.json";
import type { PropertyDetailsConfig, PropertyDetailsContent } from "../types";

const config = propertyDetailsConfig as PropertyDetailsConfig;

export async function getPropertyDetails(propertyId: string): Promise<PropertyDetailsContent> {
  const listing = listingsContent.results.items.find((item) => item.id === propertyId);
  const featured = listingsContent.hero.featured.id === propertyId ? listingsContent.hero.featured : null;

  if (!listing && !featured) {
    throw new Response("Residence not found", { status: 404 });
  }

  const title = listing?.title ?? featured!.title;
  const city = listing?.city ?? "Palm Springs";
  const state = listing?.state ?? "California";
  const neighborhood = listing?.neighborhood ?? config.featuredDetails.neighborhood;
  const beds = listing?.beds ?? config.featuredDetails.beds;
  const baths = listing?.baths ?? config.featuredDetails.baths;
  const squareFeet = listing?.squareFeet ?? config.featuredDetails.squareFeet;
  const status = listing?.status ?? config.featuredDetails.status;
  const pointOfView = listing?.pointOfView ?? config.featuredDetails.pointOfView;
  const coordinates = listing?.coordinates ?? config.featuredDetails.coordinates;
  const imageUrl = listing?.imageUrl ?? featured!.imageUrl;
  const imageAlt = listing?.imageAlt ?? featured!.imageAlt;
  const credit = listing?.credit ?? featured!.credit;
  const sourceUrl = listing?.sourceUrl ?? featured!.sourceUrl;
  const licenseUrl = listing?.licenseUrl ?? featured!.licenseUrl;
  const price = listing?.price ?? featured!.price;
  const profile = config.profiles.find((item) => item.id === propertyId) ?? config.profiles[0];
  const placeProfile = config.placeProfiles.find((item) => item.id === propertyId) ?? config.placeProfiles[0];
  const financingProfile = config.financingProfiles.find((item) => item.id === propertyId) ?? config.financingProfiles[0];

  return Promise.resolve({
    property: {
      id: propertyId,
      eyebrow: config.eyebrow,
      status,
      title,
      location: `${city}, ${state}`,
      neighborhood,
      price,
      pointOfView,
      coordinates,
      facts: [
        { label: "Bedrooms", value: String(beds) },
        { label: "Bathrooms", value: String(baths) },
        { label: "Interior", value: `${squareFeet} sq ft` },
      ],
      gallery: [
        { imageUrl, imageAlt, credit, sourceUrl, licenseUrl },
        ...config.supplementalGallery,
      ],
      viewingAction: {
        label: config.viewingAction.label,
        href: `mailto:${config.viewingAction.email}?subject=${encodeURIComponent(`Viewing request: ${title}`)}`,
        note: config.viewingAction.note,
      },
      overview: {
        eyebrow: "The home at a glance",
        heading: profile.heading,
        description: profile.description,
        quote: profile.quote,
        record: profile.record,
        highlights: profile.highlights,
      },
      place: {
        eyebrow: "The place around it",
        heading: placeProfile.heading,
        description: placeProfile.description,
        mapLabel: placeProfile.mapLabel,
        rhythm: placeProfile.rhythm,
        nearby: placeProfile.nearby,
      },
      financing: {
        eyebrow: "The numbers in context",
        heading: "See the whole monthly picture.",
        description: `An illustrative ownership estimate for ${title}, organized so the assumptions and recurring costs are visible before a conversation begins.`,
        estimatedMonthly: financingProfile.estimatedMonthly,
        assumptions: financingProfile.assumptions,
        monthlyBreakdown: financingProfile.monthlyBreakdown,
        disclaimer: "Illustrative estimate only—not a lending offer. Rates, taxes, insurance, fees, and eligibility vary by property and buyer profile.",
      },
    },
    closing: {
      eyebrow: config.closing.eyebrow,
      heading: `See ${title} in person.`,
      description: config.closing.description,
      timings: config.closing.timings,
      responseNote: config.closing.responseNote,
      newsletterHeading: listingsContent.closing.newsletterHeading,
      newsletterDescription: listingsContent.closing.newsletterDescription,
      contact: listingsContent.closing.contact,
      linkGroups: listingsContent.closing.linkGroups,
      social: listingsContent.closing.social,
      legal: listingsContent.closing.legal,
      copyright: listingsContent.closing.copyright,
    },
  });
}
