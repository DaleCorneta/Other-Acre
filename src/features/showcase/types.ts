export interface ShowcaseDestination {
  eyebrow: string;
  title: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  credit?: string;
  sourceUrl?: string;
  facts: Array<{ label: string; value: string }>;
  note: string;
  primaryAction: { label: string; href: string };
  secondaryAction: { label: string; href: string };
}
