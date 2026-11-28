/**
 * Recurring food markets across South Africa. Every fact here was read from the market's own website on
 * 28 November 2026. Hours change, so each card tells people to check before they go.
 * Pictures are stand-ins (tagged on the page) until we have the markets' permission to use their own.
 */
export interface FoodMarket {
  slug: string;
  name: string;
  city: string;
  province: string;
  area: string;
  address: string;
  /** one line per trading period */
  hours: string[];
  /** festive-season notes that the market itself states */
  festiveNote?: string;
  about: string;
  website: string;
  image: string;
}

export const foodMarkets: FoodMarket[] = [
  {
    slug: "neighbourgoods-market-woodstock",
    name: "Neighbourgoods Market",
    city: "Cape Town",
    province: "Western Cape",
    area: "Woodstock",
    address: "375 Albert Road, Woodstock, Cape Town",
    hours: ["Saturday 9am to 6pm", "Sunday 10am to 4pm"],
    about: "Food, music, fashion and people in one place, every weekend, rain or shine.",
    website: "https://www.neighbourgoodsmarket.co.za/",
    image: "/images/events/food-market-gathering.jpg",
  },
  {
    slug: "oranjezicht-city-farm-market",
    name: "Oranjezicht City Farm Market",
    city: "Cape Town",
    province: "Western Cape",
    area: "V&A Waterfront",
    address: "Corner of Granger Bay Boulevard and Dock Road, V&A Waterfront, Cape Town",
    hours: ["Saturday 8am to 2.30pm", "Sunday 8.30am to 2.30pm", "Wednesday Night Market 4pm to 9.30pm (closed June and July)"],
    about: "A farmers market with local farmers and artisanal food traders, run by a non-profit urban farm. It moved to a new market space on 6 December 2025.",
    website: "https://ozcf.co.za/ozcfmarket/",
    image: "/images/events/food-lovers.jpg",
  },
  {
    slug: "bay-harbour-market-hout-bay",
    name: "The Bay Harbour Market",
    city: "Cape Town",
    province: "Western Cape",
    area: "Hout Bay",
    address: "31 Harbour Road, Hout Bay, Cape Town",
    hours: ["Friday 9.30am to 9pm", "Saturday and Sunday 9.30am to 5pm", "Public holidays 9.30am to 5pm"],
    festiveNote: "Closed on Christmas Day.",
    about: "Art, craft, jewellery and fashion stalls by the harbour, with food to tempt you along the way.",
    website: "https://www.bayharbour.co.za/",
    image: "/images/events/food-festival-spread.jpg",
  },
  {
    slug: "rosebank-sunday-market",
    name: "Rosebank Sunday Market",
    city: "Johannesburg",
    province: "Gauteng",
    area: "Rosebank",
    address: "Rosebank Mall Rooftop, 50 Bath Avenue, Rosebank, Johannesburg",
    hours: ["Every Sunday (the market does not list its hours on its website)"],
    about: "A rooftop market with food, entertainment and stalls, open every Sunday.",
    website: "https://www.rosebanksundaymarket.co.za/",
    image: "/images/events/food-market-gathering.jpg",
  },
  {
    slug: "pretoria-boeremark",
    name: "Pretoria Boeremark",
    city: "Pretoria",
    province: "Gauteng",
    area: "Silverton",
    address: "665 Moreleta Street, Silverton, Pretoria",
    hours: ["Every Saturday morning, 5.30am to 9.30am"],
    festiveNote: "Closed on Christian holidays, including 16 and 25 December.",
    about: "Fresh vegetables and fruit, breads and pastries, meat and biltong, dairy, coffee and ready-to-eat food, early on Saturday mornings. It was founded in 1992 and describes itself as the first of its kind in South Africa.",
    website: "https://www.pretoriaboeremark.co.za/",
    image: "/images/events/food-festival-spread.jpg",
  },
  {
    slug: "victoria-street-market-durban",
    name: "Victoria Street Market",
    city: "Durban",
    province: "KwaZulu-Natal",
    area: "Durban Central",
    address: "151/155 Bertha Mkhize Street, Durban Central",
    hours: ["Monday to Friday 8am to 5pm", "Saturday 8am to 4pm", "Sunday 9am to 3pm"],
    about: "Durban's oldest market, with more than 200 stalls selling Indian spices, seafood and meat alongside traditional art, brassware and clothing.",
    website: "https://victoriastreetmarket.co.za/",
    image: "/images/events/food-lovers.jpg",
  },
];
