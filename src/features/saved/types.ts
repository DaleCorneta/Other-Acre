export interface SavedContentConfig {
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    savedReferences: Array<{
      propertyId: string;
      savedLabel: string;
      note: string;
    }>;
  };
  closing: {
    eyebrow: string;
    heading: string;
    description: string;
    primaryAction: {
      label: string;
      href: string;
    };
    secondaryAction: {
      label: string;
      href: string;
    };
  };
}

export interface SavedContent {
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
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
      savedLabel: string;
      note: string;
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
    primaryAction: {
      label: string;
      href: string;
    };
    secondaryAction: {
      label: string;
      href: string;
    };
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
