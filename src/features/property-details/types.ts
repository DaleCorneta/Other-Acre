export interface PropertyDetailsContent {
  property: {
    id: string;
    eyebrow: string;
    status: string;
    title: string;
    location: string;
    neighborhood: string;
    price: string;
    pointOfView: string;
    coordinates: string;
    facts: Array<{
      label: string;
      value: string;
    }>;
    gallery: Array<{
      imageUrl: string;
      imageAlt: string;
      credit: string;
      sourceUrl: string;
      licenseUrl: string;
    }>;
    viewingAction: {
      label: string;
      href: string;
      note: string;
    };
    overview: {
      eyebrow: string;
      heading: string;
      description: string;
      quote: string;
      record: Array<{
        label: string;
        value: string;
      }>;
      highlights: Array<{
        title: string;
        description: string;
      }>;
    };
    place: {
      eyebrow: string;
      heading: string;
      description: string;
      mapLabel: string;
      rhythm: Array<{
        time: string;
        detail: string;
      }>;
      nearby: Array<{
        name: string;
        travel: string;
      }>;
    };
    financing: {
      eyebrow: string;
      heading: string;
      description: string;
      estimatedMonthly: string;
      assumptions: Array<{
        label: string;
        value: string;
      }>;
      monthlyBreakdown: Array<{
        label: string;
        value: string;
        share: number;
      }>;
      disclaimer: string;
    };
  };
  closing: {
    eyebrow: string;
    heading: string;
    description: string;
    timings: string[];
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

export interface PropertyDetailsConfig {
  eyebrow: string;
  featuredDetails: {
    neighborhood: string;
    beds: number;
    baths: number;
    squareFeet: string;
    coordinates: string;
    pointOfView: string;
    status: string;
  };
  supplementalGallery: Array<{
    imageUrl: string;
    imageAlt: string;
    credit: string;
    sourceUrl: string;
    licenseUrl: string;
  }>;
  viewingAction: {
    label: string;
    email: string;
    note: string;
  };
  profiles: Array<{
    id: string;
    heading: string;
    description: string;
    quote: string;
    record: Array<{
      label: string;
      value: string;
    }>;
    highlights: Array<{
      title: string;
      description: string;
    }>;
  }>;
  placeProfiles: Array<{
    id: string;
    heading: string;
    description: string;
    mapLabel: string;
    rhythm: Array<{
      time: string;
      detail: string;
    }>;
    nearby: Array<{
      name: string;
      travel: string;
    }>;
  }>;
  financingProfiles: Array<{
    id: string;
    estimatedMonthly: string;
    assumptions: Array<{
      label: string;
      value: string;
    }>;
    monthlyBreakdown: Array<{
      label: string;
      value: string;
      share: number;
    }>;
  }>;
  closing: {
    eyebrow: string;
    description: string;
    timings: string[];
    responseNote: string;
  };
}
