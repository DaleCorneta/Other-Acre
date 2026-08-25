export interface PlacesContent {
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    regions: Array<{
      id: string;
      label: string;
    }>;
    items: Array<{
      id: string;
      region: string;
      city: string;
      state: string;
      neighborhood: string;
      character: string;
      homes: number;
      entryPrice: string;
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
    contact: {
      email: string;
      phone: string;
      phoneHref: string;
      officeHours: string;
    };
    newsletterHeading: string;
    newsletterDescription: string;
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
