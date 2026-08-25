export interface CollectionsContent {
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    edition: string;
    items: Array<{
      id: string;
      title: string;
      shortTitle: string;
      premise: string;
      count: number;
      places: string[];
      qualities: string[];
      imageUrl: string;
      imageAlt: string;
      credit: string;
      sourceUrl: string;
      licenseUrl: string;
    }>;
  };
  intersections: {
    eyebrow: string;
    heading: string;
    description: string;
    paces: Array<{
      id: string;
      label: string;
      note: string;
    }>;
    priorities: Array<{
      id: string;
      label: string;
      note: string;
    }>;
    matches: Array<{
      paceId: string;
      priorityId: string;
      title: string;
      summary: string;
      count: number;
      places: string[];
      imageUrl: string;
      imageAlt: string;
      credit: string;
      sourceUrl: string;
      licenseUrl: string;
    }>;
  };
}
