import { getCollectionsContent } from "../../collections/services/collectionsContentService";
import { getHomeContent } from "../../home/services/homeContentService";
import { getJournalContent } from "../../journal/services/journalContentService";
import { getPlacesContent } from "../../places/services/placesContentService";
import { getPropertyDetails } from "../../property-details/services/propertyDetailsService";
import type { ShowcaseDestination } from "../types";

const serviceCopy: Record<string, Pick<ShowcaseDestination, "eyebrow" | "title" | "description" | "facts" | "note">> = {
  buy: {
    eyebrow: "Buying with Other Acre",
    title: "A clearer way to find the right home.",
    description: "We turn daily-life priorities into a focused search, then add the local context and diligence needed to decide well.",
    facts: [{ label: "First step", value: "Living brief" }, { label: "Coverage", value: "Across the USA" }, { label: "Response", value: "One business day" }],
    note: "Start with how you want to live. Budget, location, and property details follow in a short, practical brief.",
  },
  rent: {
    eyebrow: "Renting with Other Acre",
    title: "Find a rental that supports the life around it.",
    description: "A curated rental search for people who care as much about neighborhood rhythm and natural light as square footage.",
    facts: [{ label: "Search", value: "Curated weekly" }, { label: "Focus", value: "Home + place" }, { label: "Coverage", value: "Select US cities" }],
    note: "Tell us the non-negotiables in your week and we will shape a concise rental brief around them.",
  },
  sell: {
    eyebrow: "Selling with Other Acre",
    title: "Position a distinctive home with clarity.",
    description: "Editorial presentation, informed pricing, and a launch plan designed to help the right buyers understand what makes a property singular.",
    facts: [{ label: "Approach", value: "Editorial" }, { label: "Plan", value: "Property-specific" }, { label: "Consultation", value: "Complimentary" }],
    note: "We begin with the home itself—its architecture, daily rituals, location, and most compelling point of view.",
  },
  relocate: {
    eyebrow: "Relocation with Other Acre",
    title: "Make a new city feel legible sooner.",
    description: "We compare neighborhoods through the routines that matter, then coordinate a focused home search once the place feels right.",
    facts: [{ label: "Brief", value: "Life-first" }, { label: "Format", value: "Remote + in-person" }, { label: "Advisor", value: "One regional lead" }],
    note: "The process can begin before a flight is booked, with neighborhood shortlists, local context, and a realistic arrival plan.",
  },
};

const staticCopy: Record<string, Pick<ShowcaseDestination, "eyebrow" | "title" | "description" | "facts" | "note" | "primaryAction" | "secondaryAction">> = {
  contact: {
    eyebrow: "Start a conversation",
    title: "Tell us what home needs to make possible.",
    description: "Share a place, a property, or simply the shape of a change. The right regional advisor will reply with a useful next step.",
    facts: [{ label: "Email", value: "hello@otheracre.com" }, { label: "Phone", value: "+1 212 555 0147" }, { label: "Hours", value: "Mon–Fri · 9–6 ET" }],
    note: "This is a showcase contact experience. It is structured for a future CRM or inquiry API without changing the page design.",
    primaryAction: { label: "Email Other Acre", href: "mailto:hello@otheracre.com" },
    secondaryAction: { label: "Browse residences", href: "/listings" },
  },
  careers: {
    eyebrow: "Work with us",
    title: "Build a more thoughtful way to move.",
    description: "Other Acre brings together real-estate advisors, place researchers, editors, and designers who believe clarity is a service.",
    facts: [{ label: "Studio", value: "Distributed across the US" }, { label: "Disciplines", value: "Advisory · Editorial · Design" }, { label: "Open roles", value: "3 fictional positions" }],
    note: "Future roles will connect to an applicant system. For this sample, expressions of interest begin by email.",
    primaryAction: { label: "Introduce yourself", href: "mailto:careers@otheracre.com" },
    secondaryAction: { label: "Meet the studio", href: "/about" },
  },
  privacy: {
    eyebrow: "Privacy",
    title: "Your search should remain yours.",
    description: "Other Acre collects only the information needed to respond to inquiries, remember saved homes, and improve the browsing experience.",
    facts: [{ label: "Data principle", value: "Minimum necessary" }, { label: "Sale of data", value: "Never" }, { label: "Last revised", value: "August 2026" }],
    note: "This fictional policy page is ready to be replaced with approved legal copy before a production launch.",
    primaryAction: { label: "Privacy question", href: "mailto:privacy@otheracre.com" },
    secondaryAction: { label: "Return home", href: "/" },
  },
  terms: {
    eyebrow: "Terms of use",
    title: "Clear expectations for a considered search.",
    description: "Listing details, availability, pricing, estimates, and neighborhood information are illustrative and should be independently verified.",
    facts: [{ label: "Listings", value: "Subject to change" }, { label: "Estimates", value: "For orientation only" }, { label: "Last revised", value: "August 2026" }],
    note: "This showcase uses fictional residences and sample content. It does not constitute brokerage, financial, or legal advice.",
    primaryAction: { label: "Ask a question", href: "/contact" },
    secondaryAction: { label: "Return home", href: "/" },
  },
  accessibility: {
    eyebrow: "Accessibility",
    title: "A useful website should work for more people.",
    description: "Other Acre aims for keyboard access, readable contrast, clear focus states, reduced-motion support, and meaningful image descriptions.",
    facts: [{ label: "Target", value: "WCAG 2.2 AA" }, { label: "Input", value: "Keyboard + pointer" }, { label: "Motion", value: "User preference respected" }],
    note: "If any part of the experience creates a barrier, tell us what happened and which page you were using.",
    primaryAction: { label: "Report a barrier", href: "mailto:access@otheracre.com" },
    secondaryAction: { label: "Return home", href: "/" },
  },
  "fair-housing": {
    eyebrow: "Fair housing",
    title: "Every person deserves equal access to housing.",
    description: "Other Acre supports the principles of the US Fair Housing Act and presents homes without discrimination or unlawful preference.",
    facts: [{ label: "Commitment", value: "Equal professional service" }, { label: "Coverage", value: "All represented markets" }, { label: "Questions", value: "hello@otheracre.com" }],
    note: "Housing decisions and recommendations must be based on lawful, objective criteria chosen by the client.",
    primaryAction: { label: "Contact us", href: "/contact" },
    secondaryAction: { label: "Browse homes", href: "/listings" },
  },
};

const defaults = {
  primaryAction: { label: "Start a conversation", href: "/contact" },
  secondaryAction: { label: "Browse residences", href: "/listings" },
};

export async function getShowcaseDestination(pathname: string, id?: string, search = ""): Promise<ShowcaseDestination> {
  const [home, collections, places, journal] = await Promise.all([
    getHomeContent(), getCollectionsContent(), getPlacesContent(), getJournalContent(),
  ]);
  const fallbackImage = home.hero.images[0];

  if (pathname.startsWith("/collections/")) {
    const item = collections.hero.items.find((entry) => entry.id === id);
    if (item) return {
      eyebrow: `Collection · ${item.count} residences`, title: item.title, description: item.premise,
      imageUrl: item.imageUrl, imageAlt: item.imageAlt, credit: item.credit, sourceUrl: item.sourceUrl,
      facts: [{ label: "Places", value: item.places.join(" · ") }, { label: "Qualities", value: item.qualities.join(" · ") }, { label: "Edit", value: `${item.count} homes` }],
      note: "This edit is updated as new homes enter the Other Acre field of view.", ...defaults,
    };
    const intersection = collections.intersections.matches.find((entry) => `${entry.paceId}-${entry.priorityId}` === id);
    if (intersection) return {
      eyebrow: `Living intersection · ${intersection.count} residences`, title: intersection.title, description: intersection.summary,
      imageUrl: intersection.imageUrl, imageAlt: intersection.imageAlt, credit: intersection.credit, sourceUrl: intersection.sourceUrl,
      facts: [{ label: "Pace", value: intersection.paceId.replaceAll("-", " ") }, { label: "Priority", value: intersection.priorityId.replaceAll("-", " ") }, { label: "Places", value: intersection.places.join(" · ") }],
      note: "A cross-collection edit shaped by two daily-life priorities, ready to connect to live listing filters later.", ...defaults,
    };
  }

  if (pathname.startsWith("/places/")) {
    const item = places.hero.items.find((entry) => entry.id === id) ?? home.places.items.find((entry) => entry.id === id);
    if (item) return {
      eyebrow: "Place field guide", title: `${item.neighborhood}, ${item.city}`, description: item.character,
      imageUrl: item.imageUrl, imageAlt: item.imageAlt, credit: item.credit, sourceUrl: item.sourceUrl,
      facts: [{ label: "Location", value: `${item.city}, ${item.state}` }, { label: "Homes", value: String(item.homes) }, { label: "Entry point", value: item.entryPrice }],
      note: "Read the neighborhood at different hours, then compare homes once its daily rhythm feels right.", ...defaults,
    };
  }

  if (pathname.startsWith("/journal/")) {
    const article = journal.hero.articles.find((entry) => entry.id === id) ?? home.journal.articles.find((entry) => entry.id === id);
    if (article) return {
      eyebrow: article.category, title: article.title, description: article.excerpt,
      imageUrl: article.imageUrl, imageAlt: article.imageAlt, credit: article.credit, sourceUrl: article.sourceUrl,
      facts: [{ label: "Published", value: article.date }, { label: "Reading time", value: article.readTime }, { label: "Edition", value: journal.hero.issue }],
      note: "A concise field note from Other Acre’s editorial desk—designed to make the next viewing or decision more informed.",
      primaryAction: { label: "More field notes", href: "/journal" }, secondaryAction: { label: "Browse residences", href: "/listings" },
    };
  }

  if (pathname.startsWith("/stories/")) {
    const story = home.stories.items.find((entry) => entry.id === id);
    if (story) return {
      eyebrow: "Client field note", title: story.journey, description: story.quote,
      imageUrl: story.imageUrl, imageAlt: story.imageAlt, credit: story.credit, sourceUrl: story.sourceUrl,
      facts: [{ label: "Clients", value: story.names }, { label: "Move", value: `${story.from} → ${story.to}` }, { label: "Result", value: story.result }],
      note: story.notes.map((entry) => `${entry.label}: ${entry.detail}`).join(" · "), ...defaults,
    };
  }

  if (pathname === "/advisors" || pathname.startsWith("/advisors/")) {
    const advisor = home.advisors.items.find((entry) => entry.id === id) ?? home.advisors.items[0];
    const isIndex = pathname === "/advisors";
    return {
      eyebrow: isIndex ? `${home.advisors.networkSize} advisors · ${home.advisors.regions} regions` : advisor.role,
      title: isIndex ? "Local judgment, connected nationally." : advisor.name,
      description: isIndex ? home.advisors.description : advisor.approach,
      imageUrl: advisor.imageUrl, imageAlt: advisor.imageAlt, credit: advisor.credit, sourceUrl: advisor.sourceUrl,
      facts: isIndex
        ? [{ label: "Network", value: `${home.advisors.networkSize} advisors` }, { label: "Regions", value: String(home.advisors.regions) }, { label: "Response", value: "Within one business day" }]
        : [{ label: "Base", value: advisor.base }, { label: "Coverage", value: advisor.coverage.join(" · ") }, { label: "Specialties", value: advisor.specialties.join(" · ") }],
      note: isIndex ? "Every search has one accountable lead, supported by a wider network when local context is needed." : `${advisor.availability}. ${advisor.responseTime}.`,
      primaryAction: { label: isIndex ? "Match me with an advisor" : `Contact ${advisor.name.split(" ")[0]}`, href: isIndex ? "/contact" : `/contact?advisor=${advisor.id}` },
      secondaryAction: { label: isIndex ? "Meet the studio" : "View all advisors", href: isIndex ? "/about" : "/advisors" },
    };
  }

  if (pathname.startsWith("/services/")) {
    const copy = serviceCopy[id ?? "buy"] ?? serviceCopy.buy;
    return { ...copy, imageUrl: fallbackImage.url, imageAlt: fallbackImage.alt, credit: fallbackImage.credit, sourceUrl: fallbackImage.sourceUrl, ...defaults };
  }

  if (pathname.startsWith("/listings/") && id) {
    const detailView = pathname.split("/").at(-1);
    const { property } = await getPropertyDetails(id);
    const titles: Record<string, string> = { gallery: `${property.title}, frame by frame.`, map: `The surroundings of ${property.title}.`, estimate: `An ownership estimate for ${property.title}.` };
    return {
      eyebrow: `Residence study · ${detailView}`, title: titles[detailView ?? ""] ?? property.title,
      description: detailView === "map" ? property.place.description : detailView === "estimate" ? property.financing.description : property.overview.description,
      imageUrl: property.gallery[0].imageUrl, imageAlt: property.gallery[0].imageAlt, credit: property.gallery[0].credit, sourceUrl: property.gallery[0].sourceUrl,
      facts: detailView === "estimate" ? property.financing.assumptions : [{ label: "Location", value: property.location }, { label: "Coordinates", value: property.coordinates }, { label: "Asking price", value: property.price }],
      note: detailView === "estimate" ? property.financing.disclaimer : "A focused companion view for this fictional showcase residence.",
      primaryAction: { label: "Return to residence", href: `/listings/${id}` }, secondaryAction: { label: "Request a viewing", href: `/contact?property=${id}` },
    };
  }

  const pageKey = pathname.slice(1);
  const copy = staticCopy[pageKey] ?? staticCopy.contact;
  const submitted = new URLSearchParams(search).has("submitted");
  return {
    ...copy,
    eyebrow: submitted && pageKey === "contact" ? "Request received · Showcase flow" : copy.eyebrow,
    imageUrl: fallbackImage.url, imageAlt: fallbackImage.alt, credit: fallbackImage.credit, sourceUrl: fallbackImage.sourceUrl,
  };
}
