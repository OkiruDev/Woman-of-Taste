export interface EventHighlight {
  icon: string;
  title: string;
  description: string;
}

export interface Event {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  startDateIso?: string;
  time?: string;
  location: string;
  locationDetail?: string;
  venueUrl?: string;
  externalUrl?: string;
  externalLabel?: string;
  host?: string;
  description: string;
  story: string;
  storyAct2?: string;
  type: "upcoming" | "private";
  category?: string;
  ctaLabel?: string;
  sold_out?: boolean;
  price?: number;
  ticketsLeft?: number;
  totalCapacity?: number;
  dressCode?: string;
  bookingOpen?: boolean;
  highlights: EventHighlight[];
  theme: {
    season: string;
    gradient: string;
    gradientDark: string;
    accent: string;
    accentDark: string;
    textLight: string;
  };
  cardTagline: string;
  partners?: { name: string; logoUrl: string }[];
  heroStyle?: "gradient" | "poster";
  heroTitleFont?: string;
  heroDateLabel?: string;
  heroTimeLabel?: string;
  heroCtaLabel?: string;
  heroBackgroundImage?: string;
}

export const events: Event[] = [
  {
    id: "taste-of-cape-town-2026",
    title: "Taste of Cape Town",
    subtitle: "A Food Festival Weekend",
    date: "28 November 2026",
    startDateIso: "2026-11-28T11:00:00+02:00",
    time: "Sat 11:00 - Sun 21:00",
    location: "Green Point Cricket Club, Cape Town",
    locationDetail: "111 Vlei Rd, Green Point, Cape Town",
    venueUrl: "https://maps.google.com/?q=Green+Point+Cricket+Club+Cape+Town",
    externalUrl: "https://tasteofcapetown.co/",
    externalLabel: "Visit Official Site",
    host: "Woman of Taste Pick",
    description: "Taste of Cape Town brings the city's most exciting restaurants, chefs and food lovers together for a two-day festival of flavour at Green Point Cricket Club.",
    story: `Cape Town knows how to set a table.\n\nTaste of Cape Town is a weekend for people who plan their days around good bites, beautiful settings and the pleasure of discovering something new. Set at Green Point Cricket Club, it gathers the city's most sought-after restaurants, celebrated chefs and passionate food lovers in one lively destination.`,
    storyAct2: `Why we like it: it's a polished, walkable way to taste the Cape's food culture at your own pace. Come hungry, bring friends, and make room for the unexpected dish you'll be talking about long after the weekend ends.\n\nWoman of Taste note: this is an external event. Please confirm dates, ticket tiers and programme details on the official Taste of Cape Town website before booking.`,
    type: "upcoming",
    category: "Food Festival",
    ctaLabel: "Get Tickets",
    bookingOpen: false,
    cardTagline: "Taste the Cape's best in one weekend",
    heroBackgroundImage: "/images/events/taste-cape-town.jpg",
    highlights: [
      { icon: "🍽️", title: "Top Restaurants", description: "Sample signature dishes from Cape Town's most sought-after restaurants and chefs." },
      { icon: "🌿", title: "Green Point Setting", description: "A relaxed outdoor festival atmosphere at Green Point Cricket Club." },
      { icon: "🥂", title: "Taste at Your Pace", description: "Explore, share, and discover the city's food culture across two days." },
      { icon: "🔗", title: "Official Tickets", description: "Book directly through the official Taste of Cape Town channels for latest details." },
    ],
    theme: {
      season: "summer",
      gradient: "linear-gradient(160deg, #1a3a3a 0%, #245a5a 35%, #3d8b7a 70%, #6bb39a 100%)",
      gradientDark: "linear-gradient(135deg, #1a3a3a 0%, #245a5a 100%)",
      accent: "hsl(160,45%,72%)",
      accentDark: "hsl(160,40%,55%)",
      textLight: "rgba(235,250,245,0.88)",
    },
  },
  {
    id: "once-upon-a-time-in-joburg-2026",
    title: "Once Upon A Time in Joburg",
    subtitle: "Lucky Daye, Smino & Baby Rose",
    date: "5 December 2026",
    startDateIso: "2026-12-05T12:00:00+02:00",
    time: "Daytime festival",
    location: "Johannesburg Botanical Gardens, Emmarentia",
    locationDetail: "Johannesburg Botanical Gardens, Emmarentia, Johannesburg",
    venueUrl: "https://maps.google.com/?q=Johannesburg+Botanical+Gardens+Emmarentia",
    externalUrl: "https://www.howler.co.za/events/once-upon-a-time-in-joburg-aa68",
    externalLabel: "Get Tickets on Howler",
    host: "Woman of Taste Pick",
    description: "A daytime R&B, soul and hip-hop festival in Emmarentia with Lucky Daye, Smino and Baby Rose  -  garden setting, good energy, and a lineup worth dressing up for.",
    story: `Some live music are loud. This one feels like a mood.\n\nOnce Upon A Time in Joburg brings Lucky Daye, Smino and Baby Rose to the Johannesburg Botanical Gardens for a daytime festival that blends R&B, soul and hip-hop with picnic-garden ease.`,
    storyAct2: `Why we like it: the lineup is sharp, the setting is beautiful, and the daytime format makes it perfect for a stylish group outing.\n\nWoman of Taste note: this is an external event. Tickets and details are managed by the official organisers on Howler.`,
    type: "upcoming",
    category: "Live Music",
    ctaLabel: "Get Tickets",
    bookingOpen: false,
    cardTagline: "Soul, R&B and garden-day energy",
    heroBackgroundImage: "/images/events/live-live music-crowd.jpg",
    highlights: [
      { icon: "🎶", title: "Standout Lineup", description: "Lucky Daye, Smino and Baby Rose headline a soulful daytime festival." },
      { icon: "🌿", title: "Botanical Gardens", description: "An outdoor Emmarentia setting made for picnic blankets and golden light." },
      { icon: "👗", title: "Dress-Up Friendly", description: "The kind of live music where the look is part of the experience." },
      { icon: "🔗", title: "Official Tickets", description: "Secure your spot through the official Howler event page." },
    ],
    theme: {
      season: "summer",
      gradient: "linear-gradient(160deg, #2a123a 0%, #4b1d5f 35%, #7a3b8f 70%, #b06ac4 100%)",
      gradientDark: "linear-gradient(135deg, #2a123a 0%, #4b1d5f 100%)",
      accent: "hsl(290,55%,75%)",
      accentDark: "hsl(290,45%,58%)",
      textLight: "rgba(250,240,255,0.88)",
    },
  },
  {
    id: "december-braai-farmhouse58-dec-2026",
    title: "The December Braai",
    subtitle: "A Summer Gathering at Farmhouse 58",
    date: "6 December 2026",
    startDateIso: "2026-12-06T17:00:00+02:00",
    time: "17:00  -  Sundown",
    location: "Farmhouse 58, Johannesburg",
    locationDetail: "Farmhouse 58, Johannesburg",
    description:
      "An elevated end-of-year braai at the beautiful Farmhouse 58  -  think wood smoke, warm Johannesburg sunshine, long tables, and a community of women celebrating everything the year has held.",
    story: `There is no better way to close a year than around a fire.\n\nDecember in Johannesburg is something specific  -  the air thick with heat and the smell of rain just done, the light golden and forgiving, the city finally exhaling. Everyone is softer in December. More present. More willing to sit a little longer.\n\nWoman of Taste is gathering her community for an end-of-year braai at Farmhouse 58  -  a venue that feels like stepping into someone's most beautiful idea of a country home, right in the heart of Johannesburg.`,
    storyAct2: `This is not a formal affair. This is a long afternoon with the women who made your year meaningful  -  or the women who are about to.\n\nExpect fire-kissed food crafted with care. Cold drinks sweating in the summer heat. Music that moves between background and foreground. Laughter that carries. Gratitude that settles somewhere in your chest and stays.\n\nBring your appetite. Bring your warmth. The year deserves to be celebrated  -  and so do you.`,
    type: "upcoming",
    category: "Braai & Gathering",
    ctaLabel: "Join the Gathering",
    price: 850,
    ticketsLeft: 50,
    dressCode: "Summer ease  -  linen, colour, and comfortable shoes",
    bookingOpen: false,
    cardTagline: "Close the year around a fire with your people",
    heroBackgroundImage: "/images/events/december-braai-sunset.jpeg",
    highlights: [
      { icon: "🔥", title: "The Braai", description: "A fire-crafted spread  -  meats, salads, sides, and all the good things" },
      { icon: "🌿", title: "Farmhouse 58", description: "A gorgeous Johannesburg venue that feels like an escape from the city" },
      { icon: "🎶", title: "Afternoon Vibes", description: "Curated music flowing from lunch through to the golden hour" },
      { icon: "🥂", title: "End-of-Year Toast", description: "A collective celebration of everything the year held  -  and what's coming" },
    ],
    theme: {
      season: "summer",
      gradient: "linear-gradient(160deg, #3a1a05 0%, #6b2f0a 30%, #c4601a 65%, #e8932a 100%)",
      gradientDark: "linear-gradient(135deg, #3a1a05 0%, #6b2f0a 100%)",
      accent: "hsl(35,90%,68%)",
      accentDark: "hsl(35,85%,52%)",
      textLight: "rgba(255,245,228,0.88)",
    },
  },
  {
    id: "j-cole-the-fall-off-tour-jhb-2026",
    title: "J. Cole  -  The Fall-Off Tour",
    subtitle: "FNB Stadium, Johannesburg",
    date: "12 December 2026",
    startDateIso: "2026-12-12T19:00:00+02:00",
    time: "Evening",
    location: "FNB Stadium, Johannesburg",
    locationDetail: "FNB Stadium, Nasrec, Johannesburg",
    venueUrl: "https://maps.google.com/?q=FNB+Stadium+Johannesburg",
    externalUrl: "https://www.ticketmaster.co.za/artist/j-cole-tickets/3967451",
    externalLabel: "Get Tickets on Ticketmaster",
    host: "Woman of Taste Pick",
    description: "J. Cole brings The Fall-Off Tour to FNB Stadium for one of Johannesburg's biggest December nights.",
    story: `Big stadium nights have their own electricity.\n\nJ. Cole's Fall-Off Tour lands at FNB Stadium for a December show that's set to be one of the city's major live music moments.`,
    storyAct2: `Why we like it: it's a landmark live music date for Joburg's summer calendar  -  the kind of night you plan with your people early.\n\nWoman of Taste note: ticket availability and pricing are managed by Ticketmaster and official promoters.`,
    type: "upcoming",
    category: "Live Music",
    ctaLabel: "Get Tickets",
    bookingOpen: false,
    cardTagline: "A major Joburg stadium night",
    heroBackgroundImage: "/images/events/festival-event.jpg",
    highlights: [
      { icon: "🎤", title: "Global Headliner", description: "J. Cole brings The Fall-Off Tour to Johannesburg." },
      { icon: "🏟️", title: "FNB Stadium", description: "A big-scale summer live music experience in Nasrec." },
      { icon: "🗓️", title: "December Plans", description: "A strong anchor event for festive-season calendars." },
      { icon: "🔗", title: "Official Tickets", description: "Book via Ticketmaster for official availability and updates." },
    ],
    theme: {
      season: "summer",
      gradient: "linear-gradient(160deg, #111827 0%, #1f2937 35%, #374151 70%, #6b7280 100%)",
      gradientDark: "linear-gradient(135deg, #111827 0%, #1f2937 100%)",
      accent: "hsl(38,45%,70%)",
      accentDark: "hsl(38,45%,55%)",
      textLight: "rgba(245,245,245,0.88)",
    },
  },
  {
    id: "kehlani-pretoria-2026",
    title: "Kehlani  -  Crash World Tour",
    subtitle: "SunBet Arena, Pretoria",
    date: "15 December 2026",
    startDateIso: "2026-12-15T19:00:00+02:00",
    time: "Evening",
    location: "SunBet Arena, Time Square, Pretoria",
    locationDetail: "SunBet Arena, Time Square, Menlyn Maine, Pretoria",
    venueUrl: "https://maps.google.com/?q=SunBet+Arena+Time+Square+Pretoria",
    externalUrl: "https://www.biglive music.co.za/kehlani-tickets-adp767163",
    externalLabel: "Get Tickets on Big Live Music",
    host: "Woman of Taste Pick",
    description: "Kehlani's Crash World Tour comes to Pretoria for an intimate-arena R&B night with serious style.",
    story: `Kehlani live is equal parts softness, power and presence.\n\nThe Crash World Tour stops at SunBet Arena in Pretoria, bringing a polished R&B night to Gauteng's December calendar.`,
    storyAct2: `Why we like it: it's a great date-night or girls-night live music  -  big vocals, strong atmosphere, and an easy Pretoria venue.\n\nWoman of Taste note: check Big Live Music for official ticket availability and event updates.`,
    type: "upcoming",
    category: "Live Music",
    ctaLabel: "Get Tickets",
    bookingOpen: false,
    cardTagline: "R&B, style and December energy",
    heroBackgroundImage: "/images/events/live-live music-crowd.jpg",
    highlights: [
      { icon: "🎵", title: "Kehlani Live", description: "Crash World Tour brings Kehlani's R&B catalogue to Pretoria." },
      { icon: "✨", title: "Arena Atmosphere", description: "SunBet Arena gives the show an intimate but electric feel." },
      { icon: "🖤", title: "Night-Out Ready", description: "Perfect for a dressed-up December evening with friends." },
      { icon: "🔗", title: "Official Tickets", description: "Tickets and updates are available via Big Live Music." },
    ],
    theme: {
      season: "summer",
      gradient: "linear-gradient(160deg, #2b1020 0%, #5b1f3b 35%, #8d3557 70%, #c45d84 100%)",
      gradientDark: "linear-gradient(135deg, #2b1020 0%, #5b1f3b 100%)",
      accent: "hsl(340,60%,75%)",
      accentDark: "hsl(340,50%,58%)",
      textLight: "rgba(255,240,245,0.88)",
    },
  },
  {
    id: "kaytranada-johannesburg-2026",
    title: "KAYTRANADA  -  Back to Nada",
    subtitle: "Johannesburg Day Party",
    date: "20 December 2026",
    startDateIso: "2026-12-20T14:00:00+02:00",
    time: "Day party",
    location: "Marks Park, Emmarentia, Johannesburg",
    locationDetail: "Marks Park Sports Club, Emmarentia, Johannesburg",
    venueUrl: "https://maps.google.com/?q=Marks+Park+Emmarentia+Johannesburg",
    externalUrl: "https://mcmw.howler.co.za/events/kaytranada-back-to-nada-dcf7",
    externalLabel: "Get Tickets on Howler",
    host: "Woman of Taste Pick",
    description: "KAYTRANADA's Back to Nada lands in Joburg for a summer day-party with global dance energy.",
    story: `Some events are for sitting beautifully. This one is for moving.\n\nKAYTRANADA brings Back to Nada to Marks Park for a Johannesburg day-party that promises groove, sunshine and a crowd that came to dance.`,
    storyAct2: `Why we like it: it's a high-energy summer pick for people who want music, movement and a festive outdoor atmosphere.\n\nWoman of Taste note: official tickets and event details are on Howler.`,
    type: "upcoming",
    category: "Live Music",
    ctaLabel: "Get Tickets",
    bookingOpen: false,
    cardTagline: "A summer dance day-party",
    heroBackgroundImage: "/images/events/festival-event.jpg",
    highlights: [
      { icon: "🎧", title: "KAYTRANADA Live", description: "Back to Nada brings global electronic and dance grooves to Joburg." },
      { icon: "☀️", title: "Day Party", description: "An outdoor summer format made for movement and social energy." },
      { icon: "🪩", title: "Festive Mood", description: "A perfect late-December outing before the year closes." },
      { icon: "🔗", title: "Official Tickets", description: "Book through the official Howler listing." },
    ],
    theme: {
      season: "summer",
      gradient: "linear-gradient(160deg, #102a43 0%, #1f4e79 35%, #2d7dd2 70%, #6bb6ff 100%)",
      gradientDark: "linear-gradient(135deg, #102a43 0%, #1f4e79 100%)",
      accent: "hsl(205,80%,75%)",
      accentDark: "hsl(205,65%,58%)",
      textLight: "rgba(240,248,255,0.88)",
    },
  },
  {
    id: "padkos-festival-2027",
    title: "PADKOS Festival",
    subtitle: "A Self-Drive Food Journey",
    date: "26 March 2027",
    startDateIso: "2027-03-26T09:00:00+02:00",
    time: "26 - 29 March 2027",
    location: "Overstrand & Greater Overberg, Western Cape",
    locationDetail: "Seven routes across Hermanus, Stanford, Gansbaai, Cape Agulhas and the Overberg",
    venueUrl: "https://maps.google.com/?q=Hermanus+Western+Cape",
    externalUrl: "https://www.restaurantssa.co.za/padkos/",
    externalLabel: "View Official Festival Info",
    host: "Woman of Taste Pick",
    description: "A four-day self-drive food and tourism experience across the Overstrand and Greater Overberg, built around local flavours, scenic stops and padkos worth travelling for.",
    story: `The best road trips start with something delicious in the passenger seat.\n\nPADKOS Festival is a relaxed, self-drive food journey across seven routes in the Overstrand and Greater Overberg. Instead of one crowded venue, the region becomes the festival  -  farm stalls, restaurants, bakeries, wine farms and local producers all offering their own take on padkos.`,
    storyAct2: `Why we like it: it turns a long weekend into a flavour-led adventure. You can build your own route, stop where the view is good, and support local makers along the way.\n\nWoman of Taste note: check the official Restaurants SA page for participating stops, route updates and final details before you travel.`,
    type: "upcoming",
    category: "Food Festival",
    ctaLabel: "Explore Festival",
    bookingOpen: false,
    cardTagline: "A road trip for food lovers",
    heroBackgroundImage: "/images/events/food-market-gathering.jpg",
    highlights: [
      { icon: "🚗", title: "Self-Drive Routes", description: "Seven routes across the Overstrand and Greater Overberg to explore at your own pace." },
      { icon: "🥪", title: "Local Padkos", description: "Distinctive local bites from farm stalls, bakeries, restaurants and producers." },
      { icon: "🌊", title: "Scenic Stops", description: "Pair food with coastal towns, mountain passes and beautiful picnic spots." },
      { icon: "🔗", title: "Official Info", description: "Use the official Restaurants SA page for route and participant updates." },
    ],
    theme: {
      season: "autumn",
      gradient: "linear-gradient(160deg, #3b2a1a 0%, #6b4a2d 35%, #b07a45 70%, #d9a76a 100%)",
      gradientDark: "linear-gradient(135deg, #3b2a1a 0%, #6b4a2d 100%)",
      accent: "hsl(35,70%,72%)",
      accentDark: "hsl(35,55%,55%)",
      textLight: "rgba(255,246,235,0.88)",
    },
  },
  {
    id: "gastrobeats-cape-town-2027",
    title: "GastroBeats Cape Town",
    subtitle: "Food, Music & Community",
    date: "9 April 2027",
    startDateIso: "2027-04-09T12:00:00+02:00",
    time: "9 - 11 April 2027",
    location: "Green Point Cricket Club, Cape Town",
    locationDetail: "Green Point Cricket Club, Cape Town",
    venueUrl: "https://maps.google.com/?q=Green+Point+Cricket+Club+Cape+Town",
    externalUrl: "https://gastrobeats.co.za/",
    externalLabel: "Visit Official Site",
    host: "Woman of Taste Pick",
    description: "GastroBeats brings its food, music and community festival format to Cape Town for a three-day celebration at Green Point Cricket Club.",
    story: `Food tastes better when there's a soundtrack.\n\nGastroBeats is planning its Cape Town edition at Green Point Cricket Club  -  a festival built around the simple formula of good food, live music and people coming together.`,
    storyAct2: `Why we like it: Green Point is a great festival setting, and the food-meets-music format makes it an easy pick for groups with different tastes.\n\nWoman of Taste note: ticket terms, hours and lineup details are still being finalised by the organisers. Check the official GastroBeats site before planning.`,
    type: "upcoming",
    category: "Food Festival",
    ctaLabel: "Visit Official Site",
    bookingOpen: false,
    cardTagline: "Where flavour meets the beat",
    heroBackgroundImage: "/images/events/food-festival-spread.jpg",
    highlights: [
      { icon: "🎶", title: "Music & Food", description: "A festival format that pairs live beats with diverse food experiences." },
      { icon: "📍", title: "Green Point", description: "A central Cape Town venue with easy weekend energy." },
      { icon: "👨‍👩‍👧‍👦", title: "Community Vibe", description: "Designed as a social, come-with-your-crew kind of outing." },
      { icon: "🔗", title: "Official Updates", description: "Follow the official site for ticket release and programme announcements." },
    ],
    theme: {
      season: "autumn",
      gradient: "linear-gradient(160deg, #1f2937 0%, #374151 35%, #6b7280 70%, #9ca3af 100%)",
      gradientDark: "linear-gradient(135deg, #1f2937 0%, #374151 100%)",
      accent: "hsl(38,55%,72%)",
      accentDark: "hsl(38,45%,56%)",
      textLight: "rgba(245,245,245,0.88)",
    },
  },
  {
    id: "absa-delicious-festival-2027",
    title: "Absa Delicious Festival",
    subtitle: "Food, Music & Culture",
    date: "10 April 2027",
    startDateIso: "2027-04-10T11:00:00+02:00",
    time: "10 - 11 April 2027",
    location: "Kyalami Grand Prix Circuit, Johannesburg",
    locationDetail: "Kyalami Grand Prix Circuit, Midrand, Johannesburg",
    venueUrl: "https://maps.google.com/?q=Kyalami+Grand+Prix+Circuit",
    externalUrl: "https://deliciousfestival.com/",
    externalLabel: "Visit Official Site",
    host: "Woman of Taste Pick",
    description: "The Absa Delicious Festival returns to Kyalami with a weekend of food, music, culture and style  -  one of Johannesburg's most anticipated lifestyle festivals.",
    story: `Delicious is more than a food festival. It's a full-sensory Joburg weekend.\n\nReturning to Kyalami Grand Prix Circuit, the Absa Delicious Festival brings together world-class entertainment, culinary experiences and a crowd that understands the assignment.`,
    storyAct2: `Why we like it: it's one of the city's biggest lifestyle calendar moments  -  great for friend groups who want food, fashion and music in one place.\n\nWoman of Taste note: lineup and ticket details will be announced by the organisers. Use the official Delicious Festival site for confirmed updates.`,
    type: "upcoming",
    category: "Food & Music Festival",
    ctaLabel: "Visit Official Site",
    bookingOpen: false,
    cardTagline: "Joburg's iconic food and music weekend",
    heroBackgroundImage: "/images/events/festival-event.jpg",
    highlights: [
      { icon: "🎤", title: "Music & Culture", description: "A signature Joburg weekend of live performances, style and energy." },
      { icon: "🍴", title: "Culinary Experiences", description: "Food vendors and curated tastes alongside the festival atmosphere." },
      { icon: "📍", title: "Kyalami", description: "The iconic Grand Prix Circuit hosts the festival's big-format experience." },
      { icon: "🔗", title: "Official Updates", description: "Check Delicious Festival for lineup, tickets and partner announcements." },
    ],
    theme: {
      season: "autumn",
      gradient: "linear-gradient(160deg, #1a120b 0%, #3d2a18 35%, #7a5330 70%, #b07a45 100%)",
      gradientDark: "linear-gradient(135deg, #1a120b 0%, #3d2a18 100%)",
      accent: "hsl(35,65%,70%)",
      accentDark: "hsl(35,55%,54%)",
      textLight: "rgba(255,246,235,0.88)",
    },
  },
  {
    id: "knysna-oyster-festival-2027",
    title: "Knysna Oyster Festival",
    subtitle: "A Coastal Feast of Family Fun",
    date: "2 July 2027",
    startDateIso: "2027-07-02T09:00:00+02:00",
    time: "2 - 11 July 2027",
    location: "Knysna, Western Cape",
    locationDetail: "Various venues across Knysna",
    venueUrl: "https://maps.google.com/?q=Knysna+Western+Cape",
    externalUrl: "https://www.knysnaoysterfestival.co.za/",
    externalLabel: "Visit Official Site",
    host: "Woman of Taste Pick",
    description: "Ten days of oysters, food, sport and winter-coast fun in Knysna  -  a classic South African festival worth planning a getaway around.",
    story: `Knysna in winter has its own kind of charm  -  crisp air, coastal views, and the promise of something warm and briny on your plate.\n\nThe Knysna Oyster Festival is a 10-day celebration of food, sport and family fun, with oysters at the heart of it all.`,
    storyAct2: `Why we like it: it's more than a meal; it's a reason to plan a Garden Route escape. Come for the oysters, stay for the atmosphere and the small-town winter magic.\n\nWoman of Taste note: event programme details are released by the official festival organisers closer to the date.`,
    type: "upcoming",
    category: "Food Festival",
    ctaLabel: "Visit Official Site",
    bookingOpen: false,
    cardTagline: "Oysters, coastlines and winter escape",
    heroBackgroundImage: "/images/events/food-lovers.jpg",
    highlights: [
      { icon: "🦪", title: "Oyster Hotspots", description: "Taste your way through Knysna's oyster-focused festival experiences." },
      { icon: "🌊", title: "Garden Route Escape", description: "A perfect excuse for a winter coastal getaway." },
      { icon: "🏃‍♀️", title: "More Than Food", description: "Sport, markets and family-friendly events fill the 10-day programme." },
      { icon: "🔗", title: "Official Programme", description: "Check the official festival site for dates, events and bookings." },
    ],
    theme: {
      season: "winter",
      gradient: "linear-gradient(160deg, #16324f 0%, #24507a 35%, #4f7cac 70%, #8fb8de 100%)",
      gradientDark: "linear-gradient(135deg, #16324f 0%, #24507a 100%)",
      accent: "hsl(205,55%,75%)",
      accentDark: "hsl(205,45%,58%)",
      textLight: "rgba(240,248,255,0.88)",
    },
  },
  {
    id: "standard-bank-winex-jhb-2027",
    title: "Standard Bank WineX",
    subtitle: "Sandton's Premier Wine Festival",
    date: "27 October 2027",
    startDateIso: "2027-10-27T17:00:00+02:00",
    time: "27 - 29 October 2027, 17:00 - 21:00",
    location: "Sandton Convention Centre, Johannesburg",
    locationDetail: "Sandton Convention Centre, Maude St, Sandton, Johannesburg",
    venueUrl: "https://maps.google.com/?q=Sandton+Convention+Centre+Johannesburg",
    externalUrl: "https://www.winex.co.za/",
    externalLabel: "Visit Official Site",
    host: "Woman of Taste Pick",
    description: "Three nights of wine discovery at Sandton Convention Centre, where South Africa's top producers pour, tell their stories and invite you to taste something new.",
    story: `WineX is for the curious palate.\n\nHeld at the Sandton Convention Centre, Standard Bank WineX brings together wineries, stories and tastings in a polished after-work format that makes discovering new favourites feel effortless.`,
    storyAct2: `Why we like it: it's one of Joburg's most established wine events  -  ideal for an elegant evening out with friends or clients.\n\nWoman of Taste note: confirm ticket releases, exhibitor lists and session times on the official WineX website before booking.`,
    type: "upcoming",
    category: "Food & Wine Festival",
    ctaLabel: "Visit Official Site",
    bookingOpen: false,
    cardTagline: "Sip, discover, and savour in Sandton",
    heroBackgroundImage: "/images/events/winex-wine.jpg",
    highlights: [
      { icon: "🍷", title: "Wine Discovery", description: "Meet producers and taste a wide range of South African wines." },
      { icon: "🏙️", title: "Sandton Nights", description: "A sleek after-work festival format in the heart of Sandton." },
      { icon: "🥂", title: "Social & Stylish", description: "Perfect for a refined evening with friends or a date night." },
      { icon: "🔗", title: "Official Tickets", description: "Use the official WineX site for ticketing and event details." },
    ],
    theme: {
      season: "spring",
      gradient: "linear-gradient(160deg, #2a0f14 0%, #5a1f2b 35%, #8b3a4a 70%, #c06c7b 100%)",
      gradientDark: "linear-gradient(135deg, #2a0f14 0%, #5a1f2b 100%)",
      accent: "hsl(350,55%,75%)",
      accentDark: "hsl(350,45%,58%)",
      textLight: "rgba(255,240,243,0.88)",
    },
  },
  {
    id: "restaurant-immersion-experience",
    title: "Restaurant Immersion Experience",
    subtitle: "A Private Dining Journey",
    date: "By Invitation Only",
    location: "Partner Restaurant  -  Johannesburg",
    description:
      "A private dining experience hosted in collaboration with one of our curated restaurant partners. Guests receive a behind-the-scenes perspective on hospitality excellence.",
    story: "An exclusive look behind the pass at one of Johannesburg's finest establishments.",
    type: "private",
    category: "Private Experience",
    ctaLabel: "Express Your Interest",
    cardTagline: "Behind the scenes of hospitality excellence",
    highlights: [],
    theme: {
      season: "private",
      gradient: "linear-gradient(135deg, hsl(225,50%,22%), hsl(225,42%,32%))",
      gradientDark: "linear-gradient(135deg, hsl(225,50%,22%), hsl(225,42%,32%))",
      accent: "hsl(38,45%,65%)",
      accentDark: "hsl(38,45%,55%)",
      textLight: "rgba(255,248,235,0.85)",
    },
  },
  {
    id: "wot-x-dinexp-sip-and-connect",
    title: "WOT × DineXP: Sip & Connect",
    subtitle: "A Community Gathering",
    date: "By Invitation Only",
    location: "Rotating Venues  -  Johannesburg & Cape Town",
    description:
      "A quarterly gathering of restaurant owners, hospitality professionals, and the Woman of Taste community around what it means to deliver truly exceptional dining experiences.",
    story: "An invitation-only evening of conversation and strategy for the hospitality community.",
    type: "private",
    category: "Community Gathering",
    ctaLabel: "Express Your Interest",
    cardTagline: "Where hospitality leaders connect",
    highlights: [],
    theme: {
      season: "private",
      gradient: "linear-gradient(135deg, hsl(225,50%,22%), hsl(225,42%,32%))",
      gradientDark: "linear-gradient(135deg, hsl(225,50%,22%), hsl(225,42%,32%))",
      accent: "hsl(38,45%,65%)",
      accentDark: "hsl(38,45%,55%)",
      textLight: "rgba(255,248,235,0.85)",
    },
  },
];

export const isEventPast = (event: Event): boolean =>
  event.startDateIso ? new Date(event.startDateIso).getTime() < Date.now() : false;

export const getUpcomingEvents = () => events.filter((e) => e.type === "upcoming" && !isEventPast(e));
export const getPastEvents = () =>
  events
    .filter((e) => e.type === "upcoming" && isEventPast(e))
    .sort((a, b) => new Date(b.startDateIso!).getTime() - new Date(a.startDateIso!).getTime());
export const getPrivateEvents = () => events.filter((e) => e.type === "private");
export const getEventById = (id: string) => events.find((e) => e.id === id);
