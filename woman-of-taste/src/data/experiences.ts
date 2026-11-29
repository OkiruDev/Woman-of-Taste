export interface ExperienceCategory {
  slug: string;
  title: string;
  cardLine: string;
  searchPhrase: string;
  intro: string;
  includes: string[];
  /** search phrases this category answers, used by the filter chips */
  tags: string[];
  image: string;
  /** set when the picture is a placeholder, not a photo of this exact experience */
  standInPhoto?: boolean;
  imageCredit?: { label: string; url: string };
  seoTitle: string;
  seoDescription: string;
}

export const experienceCategories: ExperienceCategory[] = [
  {
    slug: "movie-screenings",
    title: "Movie Screenings",
    cardLine: "Private screenings with a seat, a drink and good company.",
    searchPhrase: "private movie screening Johannesburg",
    intro: "Private cinema moments curated for women who love a beautiful night out. From cult classics to premieres, we create screenings that feel intimate, stylish and social.",
    includes: ["Private or curated cinema setting", "Welcome drink or hospitality moment", "Styled photo-worthy arrival", "Hosted Woman of Taste community experience"],
    tags: ["date night", "girls' night out", "birthday ideas", "things to do in johannesburg"],
    image: "/images/exp-screenings.webp",
    standInPhoto: true,
    imageCredit: { label: "Stand-in photo: Woman of Taste", url: "https://www.womanoftaste.co.za/" },
    seoTitle: "Private Movie Screenings in Johannesburg | Woman of Taste",
    seoDescription: "Private movie screenings for women in Johannesburg. Curated cinema experiences hosted by Woman of Taste. See dates and book your seat.",
  },
  {
    slug: "sip-and-paint",
    title: "Sip and Paint",
    cardLine: "Paint, sip and meet your people. No skill needed.",
    searchPhrase: "sip and paint Johannesburg",
    intro: "A relaxed, beautiful creative experience where conversation flows as easily as the paint. Come alone or with friends  -  no art experience needed, just good energy.",
    includes: ["Canvas and painting materials", "Guided creative session", "Drinks and social atmosphere", "A warm room of women to connect with"],
    tags: ["date night", "girls' night out", "birthday ideas", "creative workshops", "bridal and baby showers", "team building", "things to do in johannesburg"],
    image: "/images/exp-12.webp",
    standInPhoto: true,
    imageCredit: { label: "Stand-in photo: Woman of Taste", url: "https://www.womanoftaste.co.za/" },
    seoTitle: "Sip and Paint in Johannesburg | Woman of Taste",
    seoDescription: "Paint, sip and meet new people at a Woman of Taste sip and paint in Johannesburg. No skill needed. See dates and book.",
  },
  {
    slug: "team-building",
    title: "Team Building",
    cardLine: "Creative, relaxed ways to bring a team together.",
    searchPhrase: "team building activities Johannesburg",
    intro: "Team days that are about connection, not trust falls. We suggest creative studios and venues in Johannesburg that host groups, so your team leaves with something made together.",
    includes: ["A hands-on activity that works whatever the skill level", "A venue that can host your group size (ask each provider for numbers)", "Food and drink options", "Something to take away or remember the day by"],
    tags: ["team building", "corporate events", "creative workshops", "things to do in johannesburg"],
    image: "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?w=1600&h=1000&fit=crop&crop=focalpoint&fp-y=0.5&q=80&fm=webp",
    standInPhoto: true,
    imageCredit: { label: "Photo: Hillary Ungson on Unsplash", url: "https://unsplash.com/photos/women-crafting-with-greenery-at-workshop-table-TdpSX7XAcKo" },
    seoTitle: "Team Building Ideas in Johannesburg | Woman of Taste",
    seoDescription: "Creative team-building ideas and studios in Johannesburg, suggested by Woman of Taste. Paint and sip, pottery and more for groups.",
  },
  {
    slug: "picnics",
    title: "Picnics",
    cardLine: "Styled picnics in a beautiful setting, set up for you.",
    searchPhrase: "picnic Johannesburg",
    intro: "Styled outdoor gatherings designed for slow afternoons, beautiful spreads and meaningful connection. We handle the setup so you can arrive and exhale.",
    includes: ["Styled picnic setup", "Curated food spread or partner catering", "Beautiful outdoor setting", "Hosted community atmosphere"],
    tags: ["date night", "birthday ideas", "girls' night out", "things to do in johannesburg"],
    image: "/images/exp-braai.webp",
    standInPhoto: true,
    imageCredit: { label: "Stand-in photo: Woman of Taste", url: "https://www.womanoftaste.co.za/" },
    seoTitle: "Styled Picnics in Johannesburg | Woman of Taste",
    seoDescription: "Styled picnics in Johannesburg for women, set up and hosted by Woman of Taste. Beautiful settings, good company. See dates and book.",
  },
  {
    slug: "high-tea-dining",
    title: "High Tea & Dining",
    cardLine: "Long lunches, high tea and chef's tables.",
    searchPhrase: "high tea Johannesburg",
    intro: "Elegant table experiences for women who appreciate good food, beautiful settings and unhurried conversation. From high tea to chef-led dining moments.",
    includes: ["Curated venue and menu", "Hosted table experience", "Beautifully styled setting", "Dietary options where available"],
    tags: ["girls' night out", "birthday ideas", "bridal and baby showers", "date night", "things to do in johannesburg"],
    image: "/images/wot-moment-1.webp",
    standInPhoto: true,
    imageCredit: { label: "Stand-in photo: Woman of Taste", url: "https://www.womanoftaste.co.za/" },
    seoTitle: "High Tea & Dining Experiences in Johannesburg | Woman of Taste",
    seoDescription: "High tea, long lunches and dining experiences for women in Johannesburg, hosted by Woman of Taste. See dates and reserve your seat.",
  },
  {
    slug: "boutique-hotels",
    title: "Boutique Hotels",
    cardLine: "Hidden-gem stays with character, not cookie-cutter rooms.",
    searchPhrase: "boutique hotels and hidden gem stays South Africa",
    intro: "Small, considered hotels with a sense of place  -  the kind you tell a friend about. Personally visited by PashieB or shortlisted for their character, with honest notes on the vibe and value.",
    includes: ["Independently owned or design-led stays", "Hidden-gem locations with a sense of place", "Honest insight on vibe and value", "Direct booking link or hosted package details"],
    tags: ["weekend getaways", "date night", "girls' night out"],
    image: "/images/exp-stays.webp",
    standInPhoto: true,
    imageCredit: { label: "Stand-in photo: Woman of Taste", url: "https://www.womanoftaste.co.za/" },
    seoTitle: "Boutique Hotels & Hidden Gem Stays in South Africa | Woman of Taste",
    seoDescription: "Boutique hotels and hidden-gem stays in South Africa, personally visited or shortlisted by Woman of Taste. Find your next beautiful escape.",
  },
  {
    slug: "getaways",
    title: "Getaways",
    cardLine: "Weekends away for women, planned end to end.",
    searchPhrase: "girls' getaway South Africa",
    intro: "Weekend escapes planned with intention  -  from destination selection to itinerary. Come for the reset, stay for the community.",
    includes: ["Planned itinerary", "Accommodation and key experiences", "Hosted or guided group option", "Deposit and booking details when applicable"],
    tags: ["weekend getaways", "girls' night out"],
    image: "/images/exp-wellness.webp",
    standInPhoto: true,
    imageCredit: { label: "Stand-in photo: Woman of Taste", url: "https://www.womanoftaste.co.za/" },
    seoTitle: "Girls' Getaways in South Africa | Woman of Taste",
    seoDescription: "Girls' getaways and weekend escapes in South Africa, planned and hosted by Woman of Taste. See upcoming trips and book.",
  },
  {
    slug: "wine-tasting",
    title: "Wine Tasting",
    cardLine: "Intimate tastings, expert guidance and good company.",
    searchPhrase: "wine tasting events Johannesburg",
    intro: "Curated wine evenings for women who enjoy a beautiful glass and an even better conversation. South African wines, thoughtful food pairings and small groups in settings worth dressing for.",
    includes: ["Curated South African wine selection", "Guided tasting with a wine educator or sommelier", "Food pairings and small plates", "Intimate group in a beautiful venue"],
    tags: ["date night", "girls' night out", "birthday ideas", "things to do in johannesburg"],
    image: "/images/events/wine-food-festival.webp",
    standInPhoto: true,
    imageCredit: { label: "Stand-in photo: Woman of Taste", url: "https://www.womanoftaste.co.za/" },
    seoTitle: "Wine Tasting Events in Johannesburg | Woman of Taste",
    seoDescription: "Curated wine tasting events in Johannesburg for women  -  expert-guided tastings, food pairings and intimate groups. Join the wine waitlist.",
  },
];
