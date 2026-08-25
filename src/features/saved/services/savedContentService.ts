import listingsContent from "../../listings/data/listingsContent.json";
import savedContent from "../data/savedContent.json";
import type { SavedContent, SavedContentConfig } from "../types";

const config = savedContent as SavedContentConfig;

export async function getSavedContent(): Promise<SavedContent> {
  const items = config.hero.savedReferences.flatMap((reference) => {
    const property = listingsContent.results.items.find((item) => item.id === reference.propertyId);
    if (!property) return [];

    return [{
      id: property.id,
      title: property.title,
      location: `${property.city}, ${property.state}`,
      neighborhood: property.neighborhood,
      price: property.price,
      beds: property.beds,
      baths: property.baths,
      squareFeet: property.squareFeet,
      status: property.status,
      savedLabel: reference.savedLabel,
      note: reference.note,
      imageUrl: property.imageUrl,
      imageAlt: property.imageAlt,
      credit: property.credit,
      sourceUrl: property.sourceUrl,
      licenseUrl: property.licenseUrl,
    }];
  });

  return Promise.resolve({
    hero: {
      eyebrow: config.hero.eyebrow,
      heading: config.hero.heading,
      description: config.hero.description,
      items,
    },
    closing: {
      ...config.closing,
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
