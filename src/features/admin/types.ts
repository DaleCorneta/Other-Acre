export interface AdminContent {
  workspace: {
    eyebrow: string;
    heading: string;
    description: string;
    dateLabel: string;
    profile: { name: string; role: string; initials: string };
    navigation: Array<{ label: string; href: string; count?: number }>;
  };
  summary: Array<{ label: string; value: string; change: string; tone: "leaf" | "iris" | "coral" | "neutral" }>;
  pulse: {
    heading: string;
    description: string;
    period: string;
    total: string;
    values: Array<{ label: string; value: number }>;
  };
  listings: {
    heading: string;
    items: Array<{
      id: string;
      title: string;
      location: string;
      price: string;
      status: string;
      views: string;
      inquiries: number;
      imageUrl: string;
      imageAlt: string;
    }>;
  };
  inquiries: {
    heading: string;
    items: Array<{
      id: string;
      name: string;
      initials: string;
      interest: string;
      property: string;
      received: string;
      status: string;
    }>;
  };
  viewings: {
    heading: string;
    date: string;
    items: Array<{ time: string; property: string; client: string; advisor: string; type: string }>;
  };
  regions: Array<{ label: string; value: number; listings: number }>;
  activity: Array<{ action: string; detail: string; time: string; marker: string }>;
}

export interface AdminWorkspaceContent extends AdminContent {
  inventory: Array<{
    id: string; title: string; city: string; state: string; neighborhood: string; price: string; priceValue: number;
    beds: number; baths: number; squareFeet: string; status: string; collection: string[]; pointOfView: string;
    coordinates: string; mapPosition: { x: number; y: number }; imageUrl: string; imageAlt: string; credit: string;
    sourceUrl: string; licenseUrl: string;
  }>;
  articles: Array<{
    id: string; category: string; title: string; excerpt: string; readTime: string; date: string;
    imageUrl: string; imageAlt: string; credit: string; sourceUrl: string; licenseUrl: string;
  }>;
  collections: Array<{
    id: string; title: string; shortTitle: string; premise: string; count: number; places: string[]; qualities: string[];
    imageUrl: string; imageAlt: string; credit: string; sourceUrl: string; licenseUrl: string;
  }>;
}
