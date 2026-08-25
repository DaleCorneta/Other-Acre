export interface EditorialImage {
  id: string;
  url: string;
  alt: string;
  credit: string;
  sourceUrl: string;
  licenseUrl: string;
  label: string;
  title: string;
  location: string;
  price: string;
  coordinates: string;
}

export interface HomeContent {
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    searchPlaceholder: string;
    aside: string;
    moods: string[];
    metrics: Array<{
      value: string;
      label: string;
    }>;
    images: EditorialImage[];
  };
  feelings: {
    eyebrow: string;
    heading: string;
    description: string;
    items: Array<{
      id: string;
      title: string;
      summary: string;
      count: number;
      imageUrl: string;
      imageAlt: string;
      credit: string;
      sourceUrl: string;
      licenseUrl: string;
    }>;
  };
  listings: {
    eyebrow: string;
    heading: string;
    description: string;
    total: number;
    items: Array<{
      id: string;
      title: string;
      location: string;
      neighborhood: string;
      price: string;
      beds: number;
      baths: number;
      squareFeet: string;
      status: string;
      coordinates: string;
      imageUrl: string;
      imageAlt: string;
      credit: string;
      sourceUrl: string;
      licenseUrl: string;
    }>;
  };
  places: {
    eyebrow: string;
    heading: string;
    description: string;
    items: Array<{
      id: string;
      city: string;
      state: string;
      neighborhood: string;
      character: string;
      homes: number;
      entryPrice: string;
      signals: Array<{
        label: string;
        value: number;
      }>;
      day: Array<{
        time: string;
        detail: string;
      }>;
      imageUrl: string;
      imageAlt: string;
      credit: string;
      sourceUrl: string;
      licenseUrl: string;
    }>;
  };
  journeys: {
    eyebrow: string;
    heading: string;
    description: string;
    items: Array<{
      id: string;
      label: string;
      title: string;
      description: string;
      promise: string;
      advisor: string;
      responseTime: string;
      imageUrl: string;
      imageAlt: string;
      credit: string;
      sourceUrl: string;
      licenseUrl: string;
      steps: Array<{
        title: string;
        detail: string;
        deliverable: string;
      }>;
    }>;
  };
  affordability: {
    eyebrow: string;
    heading: string;
    description: string;
    minimumPrice: number;
    maximumPrice: number;
    defaultPrice: number;
    priceStep: number;
    minimumDownPayment: number;
    maximumDownPayment: number;
    defaultDownPayment: number;
    interestRate: number;
    termYears: number;
    propertyTaxRate: number;
    insuranceRate: number;
    monthlyHoa: number;
    disclaimer: string;
  };
  stories: {
    eyebrow: string;
    heading: string;
    description: string;
    items: Array<{
      id: string;
      names: string;
      journey: string;
      quote: string;
      from: string;
      to: string;
      result: string;
      duration: string;
      notes: Array<{
        label: string;
        detail: string;
      }>;
      imageUrl: string;
      imageAlt: string;
      credit: string;
      sourceUrl: string;
      licenseUrl: string;
    }>;
  };
  journal: {
    eyebrow: string;
    heading: string;
    description: string;
    issue: string;
    articles: Array<{
      id: string;
      category: string;
      title: string;
      excerpt: string;
      readTime: string;
      date: string;
      imageUrl: string;
      imageAlt: string;
      credit: string;
      sourceUrl: string;
      licenseUrl: string;
    }>;
  };
  advisors: {
    eyebrow: string;
    heading: string;
    description: string;
    networkSize: number;
    regions: number;
    items: Array<{
      id: string;
      name: string;
      role: string;
      region: string;
      base: string;
      coverage: string[];
      specialties: string[];
      approach: string;
      availability: string;
      responseTime: string;
      imageUrl: string;
      imageAlt: string;
      credit: string;
      sourceUrl: string;
      licenseUrl: string;
    }>;
  };
  closing: {
    eyebrow: string;
    heading: string;
    description: string;
    intents: Array<{
      id: string;
      label: string;
    }>;
    promptLabel: string;
    promptPlaceholder: string;
    responseNote: string;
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
