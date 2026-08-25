export interface AboutContent {
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    imageUrl: string;
    imageAlt: string;
    credit: string;
    sourceUrl: string;
    licenseUrl: string;
    principles: Array<{
      id: string;
      label: string;
      statement: string;
    }>;
  };
  process: {
    eyebrow: string;
    heading: string;
    description: string;
    closingNote: string;
    stages: Array<{
      id: string;
      verb: string;
      title: string;
      description: string;
      outcome: string;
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
