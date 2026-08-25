export interface ListingsContent {
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    totalHomes: number;
    totalPlaces: number;
    updatedLabel: string;
    locationPlaceholder: string;
    intents: Array<{
      id: string;
      label: string;
    }>;
    feelings: string[];
    budgets: string[];
    featured: {
      id: string;
      kicker: string;
      title: string;
      location: string;
      price: string;
      detail: string;
      imageUrl: string;
      imageAlt: string;
      credit: string;
      sourceUrl: string;
      licenseUrl: string;
    };
  };
  results: {
    eyebrow: string;
    heading: string;
    description: string;
    visibleLabel: string;
    collections: Array<{
      id: string;
      label: string;
      count: number;
    }>;
    sortOptions: Array<{
      id: string;
      label: string;
    }>;
    items: Array<{
      id: string;
      title: string;
      city: string;
      state: string;
      neighborhood: string;
      price: string;
      priceValue: number;
      beds: number;
      baths: number;
      squareFeet: string;
      status: string;
      collection: string[];
      pointOfView: string;
      coordinates: string;
      mapPosition: {
        x: number;
        y: number;
      };
      imageUrl: string;
      imageAlt: string;
      credit: string;
      sourceUrl: string;
      licenseUrl: string;
    }>;
  };
  comparison: {
    eyebrow: string;
    heading: string;
    description: string;
    disclaimer: string;
    items: Array<{
      id: string;
      title: string;
      location: string;
      price: string;
      note: string;
      bestFor: string;
      imageUrl: string;
      imageAlt: string;
      credit: string;
      sourceUrl: string;
      licenseUrl: string;
      lifeSignals: Array<{
        label: string;
        value: number;
      }>;
      numbers: {
        estimatedMonthly: string;
        propertyTax: string;
        hoa: string;
        downPayment: string;
      };
    }>;
  };
  searchSignal: {
    eyebrow: string;
    heading: string;
    description: string;
    places: string[];
    priceRanges: string[];
    priorities: string[];
    cadences: Array<{
      id: string;
      label: string;
      detail: string;
    }>;
    privacyNote: string;
    advisorNote: string;
  };
  closing: {
    eyebrow: string;
    heading: string;
    description: string;
    timings: Array<{
      id: string;
      label: string;
    }>;
    prompt: string;
    placeholder: string;
    responseNote: string;
    deskDetails: Array<{
      value: string;
      label: string;
    }>;
    newsletterHeading: string;
    newsletterDescription: string;
    contact: {
      email: string;
      phone: string;
      phoneHref: string;
      officeHours: string;
    };
    linkGroups: Array<{
      label: string;
      links: Array<{
        label: string;
        href: string;
      }>;
    }>;
    social: Array<{
      label: string;
      href: string;
    }>;
    legal: Array<{
      label: string;
      href: string;
    }>;
    copyright: string;
  };
}
