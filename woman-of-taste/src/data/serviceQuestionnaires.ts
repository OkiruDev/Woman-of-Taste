export type QuestionType = "text" | "textarea" | "select";

export interface QuestionnaireQuestion {
  label: string;
  type: QuestionType;
  placeholder?: string;
  hint?: string;
  options?: string[];
}

export interface ServiceQuestionnaire {
  slug: string;
  name: string;
  eyebrow: string;
  intro: string;
  meetingNote: string;
  questions: QuestionnaireQuestion[];
}

const timelines = ["As soon as possible", "Within 1 month", "1 to 3 months", "Just exploring"];

export const serviceQuestionnaires: Record<string, ServiceQuestionnaire> = {
  "brand-management": {
    slug: "brand-management",
    name: "Brand management",
    eyebrow: "Brand management enquiry",
    intro:
      "Tell us where your brand is today and where you want it to go. The questions are optional, but they help us arrive at the first meeting with useful ideas rather than generic ones.",
    meetingNote:
      "Brand and website work is quoted after the consultation. Planning and advice happen in the meeting; actioning comes at a separate charge.",
    questions: [
      { label: "Business or venue name", type: "text", placeholder: "The name people know you by" },
      { label: "Where are you based?", type: "text", placeholder: "City, suburb or region" },
      {
        label: "Where are you in the brand process?",
        type: "select",
        options: ["Starting out", "Refreshing what I have", "Launching something new", "Ready for a full rebuild", "Ongoing brand care"],
      },
      {
        label: "What is the main goal right now?",
        type: "select",
        options: ["Look more premium", "Get more bookings", "Launch or rebuild a website", "Get camera-ready", "Tell a clearer story", "Other"],
      },
      { label: "Who are you trying to reach?", type: "textarea", placeholder: "Age, lifestyle, spending habits, what they value" },
      {
        label: "What do you already have?",
        type: "textarea",
        hint: "Logo, colours, website, social pages, photography, tone of voice guide.",
      },
      {
        label: "What look and feel are you drawn to?",
        type: "textarea",
        hint: "Brands you admire, styles to avoid, or three words that describe the vibe.",
      },
      {
        label: "Where will the brand be used?",
        type: "textarea",
        hint: "Website, social, menus, signage, packaging, press or something else.",
      },
      { label: "Ideal timeline", type: "select", options: timelines },
      {
        label: "Budget range",
        type: "select",
        options: ["Not sure yet", "Under R10 000", "R10 000 - R25 000", "R25 000 - R50 000", "R50 000+"],
      },
      { label: "Who else is involved in the decision?", type: "text", placeholder: "Names or roles, if anyone" },
      { label: "Anything we should avoid?", type: "textarea", placeholder: "Styles, directions or assumptions that do not fit" },
    ],
  },

  "social-media-management": {
    slug: "social-media-management",
    name: "Social media management",
    eyebrow: "Social media enquiry",
    intro:
      "We manage social through Hey Teammate, but the strategy stays personal to your business. Share as much or as little as you like; we can fill the gaps in the meeting.",
    meetingNote:
      "Social media management is added to the monthly plan. Hey Teammate sets its own plan prices, starting from R699 per month.",
    questions: [
      { label: "Business or venue name", type: "text", placeholder: "The name people know you by" },
      {
        label: "Which platforms are you active on?",
        type: "textarea",
        hint: "Instagram, TikTok, Facebook, LinkedIn, Google reviews or other.",
      },
      {
        label: "How often do you post now?",
        type: "select",
        options: ["Daily", "A few times a week", "Weekly", "Rarely", "Not yet"],
      },
      { label: "Who handles social media now?", type: "text", placeholder: "Founder, team member, agency, no one yet" },
      {
        label: "What is the main goal?",
        type: "select",
        options: ["More bookings", "More enquiries", "Event attendance", "Brand awareness", "Community and replies", "Reviews and reputation"],
      },
      { label: "Who are you trying to reach?", type: "textarea", placeholder: "The people you most want to book, attend or enquire" },
      {
        label: "What content do you already have?",
        type: "textarea",
        hint: "Photos, videos, offers, events, menu updates, customer stories.",
      },
      {
        label: "What voice and look feel right?",
        type: "textarea",
        hint: "Formal, warm, playful, elegant, minimal, colourful, or accounts you admire.",
      },
      {
        label: "What is the biggest challenge?",
        type: "select",
        options: ["No time", "No content", "No strategy", "Low engagement", "Inconsistent posting", "Replying to messages", "Not sure"],
      },
      {
        label: "What should we measure?",
        type: "textarea",
        hint: "Bookings, enquiries, follows, reach, saves, replies or something else.",
      },
      { label: "Ideal start date", type: "select", options: timelines },
      {
        label: "Budget range",
        type: "select",
        options: ["Not sure yet", "Under R5 000 per month", "R5 000 - R15 000 per month", "R15 000 - R30 000 per month", "R30 000+ per month"],
      },
      { label: "How does approval work?", type: "text", placeholder: "Who needs to see posts before they go out?" },
    ],
  },

  "event-partnership": {
    slug: "event-partnership",
    name: "Event partnership",
    eyebrow: "Event partnership enquiry",
    intro:
      "Whether you have a venue, a brand or just the beginning of an idea, this helps us understand the room you want to create and how WOT can support it.",
    meetingNote:
      "Partnerships are scoped after the first conversation. Planning and advice happen in the meeting; delivery and activation are quoted separately.",
    questions: [
      { label: "Event name", type: "text", placeholder: "Working title is fine" },
      {
        label: "What type of event is it?",
        type: "select",
        options: ["Dinner or launch", "Festival or market", "Workshop or panel", "Brand activation", "Private screening", "Other"],
      },
      { label: "Proposed date or dates", type: "text", placeholder: "Exact dates or a window" },
      { label: "Venue and city", type: "text", placeholder: "Venue name, or 'still looking'" },
      {
        label: "Expected audience",
        type: "select",
        options: ["Under 50", "50 to 100", "100 to 250", "250+", "Not sure yet"],
      },
      { label: "Who should attend?", type: "textarea", placeholder: "Guests, customers, creators, press, partners" },
      {
        label: "What is the partnership goal?",
        type: "select",
        options: ["Fill the room", "Bookings and sales", "Awareness and content", "Host a WOT experience", "Co-create a programme", "Other"],
      },
      {
        label: "What do you need from WOT?",
        type: "textarea",
        hint: "Venue introductions, service providers, content creators, ticketing, guest list, photography, promotion.",
      },
      {
        label: "Have you run this before?",
        type: "select",
        options: ["First time", "Run it regularly", "Run a similar event", "Not sure"],
      },
      {
        label: "What is the look and feel?",
        type: "textarea",
        hint: "Elegant, relaxed, festive, intimate, editorial, or examples you admire.",
      },
      { label: "Current sponsors or partners", type: "textarea", placeholder: "Brands, venues or media already involved" },
      {
        label: "Budget or fee range",
        type: "select",
        options: ["Not sure yet", "Under R50 000", "R50 000 - R150 000", "R150 000+"],
      },
      { label: "Key deliverables", type: "textarea", placeholder: "What must be in place for this to feel like a success?" },
      { label: "Decision date", type: "text", placeholder: "When do you need to confirm?" },
    ],
  },
};

export function questionnaireFor(slug?: string): ServiceQuestionnaire | null {
  if (!slug) return null;
  return serviceQuestionnaires[slug] ?? null;
}
