/**
 * Experience providers we suggest. Woman of Taste does not run or host these experiences: guests book directly
 * with the provider. Facts here come from the provider's own website and must be re-checked before they are changed.
 */
export interface ExperienceProvider {
  slug: string;
  name: string;
  /** slugs from experienceCategories */
  categories: string[];
  /** search phrases this provider answers, used by the filter chips */
  tags: string[];
  city: string;
  area: string;
  address: string;
  tagline: string;
  summary: string;
  offers: { title: string; detail: string }[];
  goodFor: string[];
  goodToKnow: string[];
  website: string;
  bookUrl: string;
  bookLabel: string;
  privateEventsEmail?: string;
  instagram?: string;
  facebook?: string;
  image: string;
  imageAlt: string;
  imageCredit: { label: string; url: string };
  checkedOn: string;
  seoTitle: string;
  seoDescription: string;
}

export const experienceProviders: ExperienceProvider[] = [
  {
    slug: "the-creatory",
    name: "The Creatory",
    categories: ["sip-and-paint", "team-building"],
    tags: ["date night", "girls' night out", "birthday ideas", "bridal and baby showers", "creative workshops", "team building", "corporate events", "things to do in johannesburg", "paint and sip", "pottery"],
    city: "Johannesburg",
    area: "Linden",
    address: "First Place Shopping Centre, 1st Avenue, Linden, Johannesburg, 2194",
    tagline: "The creative escape you didn't know you needed.",
    summary:
      "The Creatory is a creative studio in Linden, Johannesburg. You pick a creative experience, they bring it to your table, and you take home something you made yourself. It is also set up for private paint and sip sessions and team-building days.",
    offers: [
      {
        title: "Art Cafe",
        detail:
          "A two-hour, self-guided creative session. Choose from options such as ceramic painting, acrylic canvas, glass art, oil pastels, watercolour and candle painting. No classes, no pressure and no experience needed.",
      },
      {
        title: "Workshops",
        detail: "Hands-on workshops including painting, pottery and resin, booked online.",
      },
      {
        title: "Private paint and sip",
        detail: "A private session for your own group, from a catch-up with friends to a birthday, bridal or baby shower.",
      },
      {
        title: "Corporate team building",
        detail: "A team-building event that gets everyone making something together. Contact the studio to plan your group.",
      },
    ],
    goodFor: ["Date days", "Ladies catch-ups", "Birthdays", "Solo escapes", "Families", "Corporates and team days"],
    goodToKnow: [
      "An R85 per person studio fee applies to every Art Cafe booking, and the experiences are all-inclusive.",
      "Art Cafe sessions run in set time slots on their booking page. Check availability when you book.",
      "Workshops and events booked online cannot be refunded or moved to a later date, though a ticket can be passed to someone else if you tell them.",
      "Group sizes and team-building prices are not published, so ask the studio for a quote.",
    ],
    website: "https://www.thecreatory.co.za/",
    bookUrl: "https://www.thecreatory.co.za/artcafe",
    bookLabel: "Book the Art Cafe",
    privateEventsEmail: "info@thecreatory.co.za",
    instagram: "https://www.instagram.com/thecreatoryjhb/",
    facebook: "https://www.facebook.com/thecreatoryjhb/",
    image: "https://static.wixstatic.com/media/125c64_19490cf34974493b8b441c8f68f4a706~mv2.jpg/v1/fill/w_1600,h_1000,al_c,q_80,enc_auto/the-creatory-studio.jpg",
    imageAlt: "A room of guests painting at long tables inside The Creatory studio in Linden",
    imageCredit: { label: "Photo: The Creatory", url: "https://www.thecreatory.co.za/" },
    checkedOn: "28 November 2026",
    seoTitle: "The Creatory: Sip and Paint and Team Building in Johannesburg | Woman of Taste",
    seoDescription:
      "The Creatory is a creative studio in Linden, Johannesburg for paint and sip, pottery and team-building days. What to expect, what it costs and how to book.",
  },
];

export const providersForCategory = (slug: string) => experienceProviders.filter((p) => p.categories.includes(slug));
export const providerBySlug = (slug: string) => experienceProviders.find((p) => p.slug === slug);
