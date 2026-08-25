export interface JournalContent {
  hero: {
    eyebrow: string;
    issue: string;
    heading: string;
    description: string;
    topics: string[];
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
  closing: {
    eyebrow: string;
    heading: string;
    description: string;
    inputLabel: string;
    inputPlaceholder: string;
    submitLabel: string;
    privacyNote: string;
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
