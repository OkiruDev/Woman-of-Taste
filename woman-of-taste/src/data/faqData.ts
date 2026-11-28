import servicePages from "./servicePages.json";

export interface FAQItem {
  q: string;
  a: string;
}

export const faqsByPage: Record<string, FAQItem[]> = {
  home: [
    {
      q: "What are the best things to do in Johannesburg this weekend?",
      a: "Johannesburg has no shortage of great plans  -  from curated dining experiences to markets, pop-ups and lifestyle events. Woman of Taste brings the best of it together on our What's On page, with WOT-hosted events and handpicked picks around the city. Check What's On for dates, venues and ticket links.",
    },
    {
      q: "Where can I find upcoming events and experiences in Johannesburg?",
      a: "You can find upcoming events on the Woman of Taste What's On page. We list our own curated gatherings, plus selected experiences around Johannesburg and South Africa, including dining experiences and cultural moments worth planning for.",
    },
    {
      q: "Where can I find restaurant recommendations in Johannesburg?",
      a: "Our [Explore guide](/explore) lists restaurants and experiences that PashieB has personally visited, with honest notes on the vibe and who each place suits. Follow @pashieb_the_wot on TikTok and Instagram for new finds.",
    },
    {
      q: "What are the best things to do in Cape Town for food, culture and experiences?",
      a: "Cape Town is packed with standout experiences  -  from the V&A Waterfront, Camps Bay and Constantia wine farms to markets and fine dining. Woman of Taste features Cape Town picks on What's On and Experiences when they're worth planning for, and we're expanding our city guides to help you find the best things to do in Cape Town.",
    },
    {
      q: "How do I book tickets for events in Johannesburg?",
      a: "Open the event on our Events or What's On page, choose your ticket option, and complete checkout on the event page. For external partner experiences we list as WOT Picks, we link you directly to the official ticket seller so you can book safely.",
    },
    {
      q: "What are good girls' night out and date night ideas in Johannesburg?",
      a: "Try a curated dining experience, high tea, a private screening, a sip-and-connect evening or a hidden-gem restaurant booking. Our [Experiences](/experiences) pages group ideas by mood, so you can find something that suits the occasion and your budget.",
    },
    {
      q: "How do I find hidden gem restaurants in Johannesburg?",
      a: "Start with Woman of Taste Explore, where we share restaurants and experiences personally visited and featured by PashieB. We look beyond hype  -  focusing on places with great atmosphere, service, food and a reason to go. You can also follow @pashieb_the_wot on TikTok and Instagram for real-time finds.",
    },
    {
      q: "Are there fun things to do in Johannesburg, Cape Town or Durban for adults?",
      a: "Yes. Johannesburg offers fine dining, rooftop bars and curated events; Cape Town has wine farms, beaches, markets and live shows; Durban brings beachfront dining, cultural experiences and warm-weather getaways. Woman of Taste highlights experiences across major South African cities so you can book with confidence.",
    },
    {
      q: "How do I promote my restaurant, event or brand to more people?",
      a: "Be clear on what you offer and who it is for, make it easy to find and book, and show what it feels like with good photos and short videos. Working with creators and partners who already reach your audience helps. See how we can help with [brand management](/services/brand-management), [event partnership](/services/event-partnership) and [social media management](/services/social-media-management).",
    },
  ],

  about: [
    {
      q: "What is Woman of Taste?",
      a: "Woman of Taste is a Johannesburg-based lifestyle and hospitality platform founded by Patience Bwanya, also known as PashieB. We curate events, restaurant discoveries, experiences and content for people who want to eat well, go out well and live intentionally.",
    },
    {
      q: "Who is PashieB?",
      a: "PashieB is the founder and curator behind Woman of Taste. She shares restaurant finds, experiences and lifestyle content on TikTok and Instagram at @pashieb_the_wot, helping her community discover where to go and what's worth booking.",
    },
    {
      q: "Is Woman of Taste only for women?",
      a: "No. Woman of Taste is for everyone who appreciates good food, culture and intentional living, and our services work for people and businesses of every kind. Some experiences are designed with women in mind. Each event listing will note who it's for, so check the event details before booking.",
    },
    {
      q: "What kind of events does Woman of Taste host and partner on?",
      a: "We host curated experiences like private screenings, high tea, sip-and-connect gatherings, dining events and seasonal celebrations. We also highlight selected experiences around South Africa that fit the Woman of Taste vibe.",
    },
    {
      q: "Where is Woman of Taste based?",
      a: "Woman of Taste is based in Johannesburg, South Africa. Most of our hosted events are in Johannesburg and Gauteng, while our guides, picks and content also cover experiences across South Africa.",
    },
    {
      q: "How do I collaborate with a food and lifestyle brand or content creator in South Africa?",
      a: "Brands, restaurants, venues and creators can reach out through our [Contact page](/contact) or read about [partnerships](/partnerships). Share what you are offering, your audience, and what kind of collaboration you have in mind. We look for partnerships that align with quality, experience and audience fit.",
    },
  ],

  events: [
    {
      q: "What events are happening in Johannesburg this weekend?",
      a: "Johannesburg has a packed weekend calendar  -  from food markets and comedy to rooftop sundowners, festivals and pop-up dining. Check listings like our What's On page, local venue calendars, and ticket platforms for up-to-date dates. For a curated shortlist, Woman of Taste highlights events worth planning for across Joburg.",
    },
    {
      q: "What are the best things to do in Cape Town?",
      a: "Top things to do in Cape Town include visiting the V&A Waterfront, Table Mountain, Camps Bay, Kirstenbosch Gardens, the Cape Winelands, and the Old Biscuit Mill. For experiences, look out for food festivals, sunset cruises, wine tastings and markets. Always check weather and booking availability, especially in peak season.",
    },
    {
      q: "Where can I find food festivals and markets in South Africa?",
      a: "South Africa has great food festivals year-round, including Taste of Cape Town, Knysna Oyster Festival, local night markets, wine-and-food weekends and regional food fairs. Look for official event websites and trusted ticket sellers for dates and prices. Woman of Taste also curates food festival picks on our Events and What's On pages.",
    },
    {
      q: "How do I find events and experiences near me in South Africa?",
      a: "Search by city and date on official ticket platforms like Ticketmaster, Howler, Webtickets or Quicket, and check venue pages for lineups. In Johannesburg, Cape Town, Durban and Pretoria, major arenas, theatres and outdoor venues post calendars early. For curated picks, browse Woman of Taste's event listings and official ticket links.",
    },
    {
      q: "What are fun things to do in Durban or Pretoria for adults?",
      a: "In Durban, popular options include beachfront dining, uShaka Marine World, Florida Road nightlife, markets and local events. In Pretoria, try the Pretoria National Botanical Garden, Hazel Food Market, Menlyn Maine and restaurant experiences. Check local event calendars for weekend-specific festivals and pop-ups.",
    },
    {
      q: "How do I buy tickets safely for events in South Africa?",
      a: "Buy tickets from official event websites or trusted ticket sellers like Ticketmaster, Howler, Webtickets, Quicket or Computicket. Avoid social media DMs, screenshots of tickets, or deals that seem too cheap. Check the event date, venue, refund policy and ticket transfer rules before paying. Woman of Taste links to official ticket sources for external events we feature.",
    },
    {
      q: "How do I promote my event in South Africa?",
      a: "Be clear on who the event is for, the date, the price and how to book, and give people one booking link. Announce early and work with creators and partners who already reach your audience. We partner with you and bring service providers, content creators and attendees. See our [event partnership](/services/event-partnership) process.",
    },
  ],

  whatsOn: [
    {
      q: "What events are happening in Johannesburg this month?",
      a: "Our What's On page is the quickest place to see upcoming events in Johannesburg and nearby. We include Woman of Taste hosted experiences and selected WOT Picks like dining moments, food festivals and cultural events, with dates, venues and ticket links.",
    },
    {
      q: "How do I find events in Cape Town, Durban or Pretoria?",
      a: "Use What's On to browse verified picks by city and date. We cover major South African cities including Johannesburg, Cape Town, Durban and Pretoria, with venue details, why we like it, and official ticket links so you can book directly with trusted sellers.",
    },
    {
      q: "How do I find events in South Africa in December 2026?",
      a: "Check our What's On page and Events calendar. We list verified December 2026 picks with the date, city, venue, price-from when available, why we like it, and a link to the official ticket page.",
    },
    {
      q: "Where can I buy tickets for events in South Africa without getting scammed?",
      a: "Use the official ticket links on our What's On and Events pages. We only link to official sellers or trusted ticketing partners so you can avoid fake listings. Check the date, venue and refund policy before you pay.",
    },
    {
      q: "What is a WOT Pick, and how is it different from an event Woman of Taste hosts?",
      a: "Some events are Woman of Taste experiences, and others are WOT Picks: external events we have selected because they fit our community. We clearly label WOT Picks and link you to the official event or ticket page for booking.",
    },
    {
      q: "Where can I find an up-to-date list of events in South Africa?",
      a: "We update What's On as new events open and as we verify new experiences worth sharing. For fast-moving popular events, always confirm final details on the official ticket page before booking.",
    },
    {
      q: "How do I get my event listed or featured?",
      a: "If you have an event, restaurant experience or pop-up that fits our audience, send it through our [Contact page](/contact) with the event name, date, venue, ticket link, images and why it is a good fit. For a full promotion plan, see [event partnership](/services/event-partnership).",
    },
  ],

  experiences: [
    {
      q: "What are unique date ideas in Johannesburg?",
      a: "Try something beyond dinner and a movie  -  a curated tasting experience, outdoor cinema, art-and-food outing, or a hidden-gem restaurant booking. Our Experiences pages group ideas by mood so you can find something memorable for date night.",
    },
    {
      q: "Where can I find girls' night out ideas in Johannesburg?",
      a: "Woman of Taste Experiences includes girls' night out ideas like high tea, sip-and-connect events, food experiences and stylish social outings. Browse by category to find something that matches your vibe, budget and schedule.",
    },
    {
      q: "What are the best things to do in Cape Town, Durban or the Winelands?",
      a: "Cape Town is great for wine farms, V&A Waterfront outings, beach days and live shows; Durban for beachfront dining and warm-weather experiences; and Stellenbosch/Franschhoek for wine tastings and scenic weekend escapes. We feature verified picks across these tourist hotspots as WOT Picks when they fit our audience.",
    },
    {
      q: "What are the best curated experiences in South Africa?",
      a: "Our Experiences categories highlight moments worth planning for, from intimate gatherings to major seasonal events. We include date, city, venue, ticket links and why we think it's worth your time.",
    },
    {
      q: "How do I plan a special birthday experience in Johannesburg?",
      a: "Start with the kind of experience you want  -  dining, outdoor activity, or a private curated event. Then check What's On and Experiences for options, or contact Woman of Taste for help planning a more personal or group celebration.",
    },
    {
      q: "Are Woman of Taste experiences only in Johannesburg?",
      a: "Many experiences are in Johannesburg and Gauteng, but we also feature standout picks across South Africa, including Cape Town, Durban, Pretoria, Stellenbosch and other travel-worthy destinations. Each listing includes the city and venue so you can plan easily.",
    },
    {
      q: "How do I know if an experience is worth booking?",
      a: "We look for experiences with strong atmosphere, good service, clear value and something memorable. Where it's a WOT Pick, we explain why we like it and link to the official source. For hosted WOT events, you'll see inclusions, dress code and booking details upfront.",
    },
    {
      q: "What are good networking events for women in Johannesburg?",
      a: "Look for small, well-hosted evenings where conversation is easy and the guest list is thoughtful, rather than large mixers. Our [networking experiences](/experiences/networking) bring together women from across industries.",
    },
    {
      q: "How do I plan a private dining experience for a group?",
      a: "Agree the date, guest count, budget range and the kind of evening you want, then choose a venue that suits the group. Our [private dining experiences](/experiences/private-dining) are one option, and you can contact us for help planning a more personal or group celebration.",
    },
  ],

  services: servicePages.servicesFaq,

  explore: [
    {
      q: "Where are the best restaurants to try in Johannesburg?",
      a: "The best restaurant depends on your mood  -  date night, brunch, group dinner, or a hidden gem. Woman of Taste Explore highlights places personally visited and featured by PashieB, with practical insight on what to expect, the vibe, and why it's worth going.",
    },
    {
      q: "What are the best places to eat in Cape Town, Durban or Pretoria?",
      a: "Each city has its own flavour: Cape Town for waterfront dining and Winelands day trips, Durban for curry and beachfront spots, Pretoria for relaxed neighbourhood gems. We're expanding Explore beyond Johannesburg with verified city guides  -  in the meantime, check What's On for curated picks in major cities and tourist areas.",
    },
    {
      q: "What are the best hidden gem restaurants in Johannesburg?",
      a: "Hidden gems are usually the places with great food, atmosphere and personality that haven't been overhyped yet. On Explore, we feature spots PashieB has actually visited, so you get real insight before you book.",
    },
    {
      q: "Where should I go for a birthday dinner in Johannesburg?",
      a: "For a birthday dinner, look for a venue with great ambience, shareable food, good service and space for your group. Use Explore to find restaurants by vibe, or check What's On for special experiences happening around your date.",
    },
    {
      q: "What are the best date night restaurants in Johannesburg?",
      a: "A great date night spot needs atmosphere, good pacing, and food worth talking about. Browse Woman of Taste Explore for curated picks, from intimate restaurants to lively spots that turn dinner into a full night out.",
    },
    {
      q: "What are top tourist spots in South Africa to pair with great food experiences?",
      a: "Popular tourist spots include the V&A Waterfront and Table Mountain in Cape Town, the Kruger National Park area for getaway dining, Stellenbosch and Franschhoek Winelands, Durban's Golden Mile, and Sandton/Rosebank in Johannesburg. Woman of Taste pairs destination inspiration with food, events and experiences worth booking.",
    },
    {
      q: "How do I know if a restaurant review is honest or sponsored?",
      a: "Look for a clear label on paid partnerships and for reviews that describe the real experience, not just praise. Here, a paid partnership is always labelled, and the places in Explore are ones PashieB has visited herself.",
    },
    {
      q: "How do I get my restaurant reviewed or featured by a food creator?",
      a: "Send the place name, location, social links and what makes the experience special through our [Contact page](/contact). We love discovering new spots, especially hidden gems and experience-led venues. To work with us on a full plan, see [brand management](/services/brand-management) and [social media management](/services/social-media-management).",
    },
  ],

  restaurants: [
    {
      q: "What are the best restaurants in Johannesburg right now?",
      a: "Johannesburg's best restaurants change by mood and occasion  -  fine dining, casual gems, date night spots and group-friendly venues all shine differently. Woman of Taste Explore features places PashieB has personally visited, with honest insight on vibe, what to expect and why it's worth booking.",
    },
    {
      q: "Where can I find romantic restaurants in Johannesburg?",
      a: "Look for places with intimate lighting, good acoustics, attentive service and a menu made for lingering. Our Explore picks highlight romantic spots for anniversaries, date nights and special celebrations, with practical notes on atmosphere and booking.",
    },
    {
      q: "What are good restaurants for a birthday dinner in Johannesburg?",
      a: "The best birthday restaurants have great energy, group-friendly seating, memorable food and a setting that feels special. Browse Explore for vibe-led picks, and contact the venue ahead for cake, decor or group booking policies.",
    },
    {
      q: "Which Johannesburg restaurants are good for groups?",
      a: "Group-friendly restaurants should have flexible seating, a menu that suits different tastes, and easy booking. Woman of Taste highlights spots that work well for celebrations, girls' nights and social dinners  -  check each listing for the vibe and occasion fit.",
    },
    {
      q: "How do I find new restaurants to try in Johannesburg?",
      a: "Follow @pashieb_the_wot for fresh finds and check Woman of Taste Explore for curated picks. We focus on places worth your time, not just what's trending, so you can discover new restaurants with confidence.",
    },
    {
      q: "Where can I find restaurant reviews that go beyond star ratings?",
      a: "We share experience-led insight rather than traditional star ratings. Our features focus on what it felt like to be there  -  the atmosphere, service, food, crowd and whether it's right for a date night, celebration or casual outing.",
    },
  ],

  partnerships: [
    {
      q: "How do I get more customers for my restaurant?",
      a: "Make it easy to find and easy to book, with a good website, accurate listings, clear photos and a steady social presence. Features, creators and events that show what it feels like to be there help people decide. We help restaurants reach people actively looking for where to go next. The strongest results come from venues with a clear vibe, good service and a bookable experience.",
    },
    {
      q: "How do I promote my guesthouse, stay or venue online?",
      a: "Start with a website that shows the place well and answers the questions guests ask, then add search basics, reviews and a steady social presence. Creators who visit and share the experience can reach new guests. See our [brand management](/services/brand-management) and [social media management](/services/social-media-management).",
    },
    {
      q: "How do I get food influencers or content creators to feature my business?",
      a: "Be specific about what you are offering and who it is for, and make it easy for a creator to say yes. Send a short brief with the place, what is special and what you would like them to share. We can match creators from our network to your goals.",
    },
    {
      q: "How do I start working with brands and restaurants as a content creator or service provider?",
      a: "Show your best work in one place, with your audience details and contact email, and reach out with a specific idea for how you would help. Our network includes content creators and service providers, so tell us about your work through our [Contact page](/contact).",
    },
    {
      q: "How do I partner with a restaurant or brand on an event?",
      a: "Agree the date, capacity, format, who sells tickets and who promotes what, and write it down. We partner with you and bring a network of service providers, content creators and attendees. See [event partnership](/services/event-partnership).",
    },
    {
      q: "How much does an influencer or brand partnership cost in South Africa?",
      a: "Costs depend on scope, deliverables, timeline and usage. A social feature, event listing, content package or full campaign will be priced differently. Reach out with your objective and we will propose the best-fit option. Additional costs may apply beyond a meeting, and if things need to be actioned, they come at a separate charge.",
    },
    {
      q: "How do I get my venue featured on a restaurant guide or events list?",
      a: "Send your venue or event details through our [Contact page](/contact). Include location, images, links, pricing or ticket info and why it fits. We prioritise experiences that are genuinely useful and exciting for our audience.",
    },
  ],

  contact: [
    {
      q: "How do I contact Woman of Taste?",
      a: "You can reach us through the contact form on this page or by emailing info@womanoftaste.co.za. For quick questions about events, experiences or partnerships, you can also use Aura, our site assistant.",
    },
    {
      q: "How do I get my event or restaurant featured?",
      a: "Send the details through the contact form: the name, location, date or opening hours, website or ticket link, social media, and why it fits our audience. If it is time-sensitive, add the deadline in your message.",
    },
    {
      q: "How do I enquire about tickets or bookings?",
      a: "For Woman of Taste-hosted events, use the event page or contact form and include the event name and date. For external WOT Picks, the official ticket link on the listing is the best place to book, as those tickets are sold by the event organiser.",
    },
    {
      q: "How long does it take to get a reply?",
      a: "We aim to respond within 48 to 72 business hours. If your enquiry is urgent, like a same-week event, press deadline or partnership launch, mention the date in your message so we can prioritise it.",
    },
    {
      q: "Can I book a private or corporate experience in Johannesburg?",
      a: "Yes. Share your event type, preferred date, city, number of guests, budget range and the vibe you're after. We'll advise on the best experience format, whether it's a private dining moment, group outing or brand event.",
    },
    {
      q: "Where can I follow Woman of Taste for updates?",
      a: "Follow @pashieb_the_wot on TikTok and Instagram for restaurant finds, events and experiences. You can also subscribe to our newsletter for early ticket drops, curated picks and What's On updates.",
    },
  ],

  journal: [
    {
      q: "Where can I read about dining culture and restaurant stories in South Africa?",
      a: "The Journal publishes essays, restaurant guides and lifestyle writing from Woman of Taste, with a focus on dining culture, intentional living and curated Johannesburg life.",
    },
    {
      q: "Where can I find honest restaurant reviews in Johannesburg?",
      a: "Our [Explore guide](/explore) lists places PashieB has personally visited, and the Journal adds longer stories behind them.",
    },
    {
      q: "How do I get featured in an article or guide?",
      a: "Share your venue or story through our [Contact page](/contact) with the name, location, images and what makes it worth writing about.",
    },
  ],
};
