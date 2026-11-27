export interface BusinessCategory {
  id: number;
  name: string;
  slug: string;
  count: number;
  link: string;
}

export interface BusinessLocation {
  id: number;
  name: string;
  slug: string;
  count: number;
  link: string;
  image: string | null;
}

export interface BusinessListing {
  id: number;
  slug: string;
  name: string;
  url: string;
  categories: string[];
  locations: string[];
  city: string;
  phone: string;
  email: string;
  address: string;
  website: string;
  image: string;
  description: string;
}

export const BUSINESS_CATEGORIES: BusinessCategory[] = [
  {
    "id": 168,
    "name": "Arts & Pictures",
    "slug": "arts-pictures",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-category/arts-pictures/"
  },
  {
    "id": 134,
    "name": "Attorney at Law",
    "slug": "attorney-at-law",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-category/attorney-at-law/"
  },
  {
    "id": 152,
    "name": "Auto Repair Services",
    "slug": "auto-repair-services",
    "count": 4,
    "link": "https://americanblackdirectory.com/single-category/auto-repair-services/"
  },
  {
    "id": 232,
    "name": "Automotive Industry",
    "slug": "automotive-industry",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-category/automotive-industry/"
  },
  {
    "id": 166,
    "name": "Barbeque Restaurants",
    "slug": "barbeque-restaurants",
    "count": 5,
    "link": "https://americanblackdirectory.com/single-category/barbeque-restaurants/"
  },
  {
    "id": 149,
    "name": "Barbershops",
    "slug": "barbershops",
    "count": 15,
    "link": "https://americanblackdirectory.com/single-category/barbershops/"
  },
  {
    "id": 151,
    "name": "Beauty Salons",
    "slug": "beauty-salons",
    "count": 11,
    "link": "https://americanblackdirectory.com/single-category/beauty-salons/"
  },
  {
    "id": 154,
    "name": "Bookstores",
    "slug": "bookstores",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-category/bookstores/"
  },
  {
    "id": 196,
    "name": "Catering",
    "slug": "catering",
    "count": 2,
    "link": "https://americanblackdirectory.com/single-category/catering/"
  },
  {
    "id": 164,
    "name": "Clubs/Cocktail Lounges",
    "slug": "clubs-cocktail-lounges",
    "count": 8,
    "link": "https://americanblackdirectory.com/single-category/clubs-cocktail-lounges/"
  },
  {
    "id": 111,
    "name": "Cocktail Lounges/ Nightclubs/sports bars",
    "slug": "cocktail-lounges-nightclubs-sports-bars",
    "count": 8,
    "link": "https://americanblackdirectory.com/single-category/cocktail-lounges-nightclubs-sports-bars/"
  },
  {
    "id": 195,
    "name": "Fashions",
    "slug": "fashions",
    "count": 0,
    "link": "https://americanblackdirectory.com/single-category/fashions/"
  },
  {
    "id": 159,
    "name": "Fashions for Men",
    "slug": "fashions-for-men",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-category/fashions-for-men/"
  },
  {
    "id": 198,
    "name": "Flea Market",
    "slug": "flea-market",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-category/flea-market/"
  },
  {
    "id": 142,
    "name": "Hardware Stores",
    "slug": "hardware-stores",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-category/hardware-stores/"
  },
  {
    "id": 105,
    "name": "Health Foods",
    "slug": "health-foods",
    "count": 0,
    "link": "https://americanblackdirectory.com/single-category/health-foods/"
  },
  {
    "id": 144,
    "name": "Insurance Agencies",
    "slug": "insurance-agencies",
    "count": 3,
    "link": "https://americanblackdirectory.com/single-category/insurance-agencies/"
  },
  {
    "id": 201,
    "name": "Pawn Shops",
    "slug": "pawn-shops",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-category/pawn-shops/"
  },
  {
    "id": 129,
    "name": "Realtors",
    "slug": "realtors",
    "count": 0,
    "link": "https://americanblackdirectory.com/single-category/realtors/"
  },
  {
    "id": 146,
    "name": "Restaurants",
    "slug": "restaurants",
    "count": 21,
    "link": "https://americanblackdirectory.com/single-category/restaurants/"
  },
  {
    "id": 167,
    "name": "Restaurants & Food Service",
    "slug": "restaurants-food-service",
    "count": 8,
    "link": "https://americanblackdirectory.com/single-category/restaurants-food-service/"
  },
  {
    "id": 165,
    "name": "Soul Food Restaurants",
    "slug": "soul-food-restaurants",
    "count": 0,
    "link": "https://americanblackdirectory.com/single-category/soul-food-restaurants/"
  },
  {
    "id": 243,
    "name": "Trades & Discounts",
    "slug": "trades-discounts",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-category/trades-discounts/"
  },
  {
    "id": 200,
    "name": "Wines & Spirits",
    "slug": "wines-spirits",
    "count": 0,
    "link": "https://americanblackdirectory.com/single-category/wines-spirits/"
  },
  {
    "id": 199,
    "name": "Women’s Retail Clothing",
    "slug": "womens-retail-clothing",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-category/womens-retail-clothing/"
  }
];

export const BUSINESS_LOCATIONS: BusinessLocation[] = [
  {
    "id": 119,
    "name": "Atlanta",
    "slug": "atlanta",
    "count": 4,
    "link": "https://americanblackdirectory.com/single-location/atlanta/",
    "image": null
  },
  {
    "id": 147,
    "name": "Birmingham",
    "slug": "birmingham",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-location/birmingham/",
    "image": null
  },
  {
    "id": 109,
    "name": "Chicago",
    "slug": "chicago",
    "count": 4,
    "link": "https://americanblackdirectory.com/single-location/chicago/",
    "image": null
  },
  {
    "id": 145,
    "name": "Dallas",
    "slug": "dallas",
    "count": 2,
    "link": "https://americanblackdirectory.com/single-location/dallas/",
    "image": null
  },
  {
    "id": 113,
    "name": "Jackson",
    "slug": "jackson",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-location/jackson/",
    "image": null
  },
  {
    "id": 143,
    "name": "Kansas City",
    "slug": "kansas-city",
    "count": 2,
    "link": "https://americanblackdirectory.com/single-location/kansas-city/",
    "image": null
  },
  {
    "id": 141,
    "name": "Las Vegas",
    "slug": "las-vegas",
    "count": 2,
    "link": "https://americanblackdirectory.com/single-location/las-vegas/",
    "image": null
  },
  {
    "id": 116,
    "name": "Los Angeles",
    "slug": "los-angeles",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-location/los-angeles/",
    "image": null
  },
  {
    "id": 157,
    "name": "Louisville",
    "slug": "louisville",
    "count": 0,
    "link": "https://americanblackdirectory.com/single-location/louisville/",
    "image": null
  },
  {
    "id": 158,
    "name": "Memphis",
    "slug": "memphis",
    "count": 10,
    "link": "https://americanblackdirectory.com/single-location/memphis/",
    "image": null
  },
  {
    "id": 137,
    "name": "Miami",
    "slug": "miami",
    "count": 4,
    "link": "https://americanblackdirectory.com/single-location/miami/",
    "image": null
  },
  {
    "id": 218,
    "name": "Nashville",
    "slug": "nashville",
    "count": 3,
    "link": "https://americanblackdirectory.com/single-location/nashville/",
    "image": "https://americanblackdirectory.com/wp-content/uploads/2026/01/unnamed.jpg"
  },
  {
    "id": 197,
    "name": "New Orleans",
    "slug": "new-orleans",
    "count": 2,
    "link": "https://americanblackdirectory.com/single-location/new-orleans/",
    "image": "https://americanblackdirectory.com/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-27-at-3.02.21-AM.jpeg"
  },
  {
    "id": 169,
    "name": "New York City",
    "slug": "ny",
    "count": 2,
    "link": "https://americanblackdirectory.com/single-location/ny/",
    "image": null
  },
  {
    "id": 106,
    "name": "Norfolk",
    "slug": "norfolk",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-location/norfolk/",
    "image": null
  },
  {
    "id": 126,
    "name": "Oakland",
    "slug": "oakland",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-location/oakland/",
    "image": null
  },
  {
    "id": 124,
    "name": "Philadelphia",
    "slug": "philadelphia",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-location/philadelphia/",
    "image": null
  },
  {
    "id": 191,
    "name": "Pittsburgh",
    "slug": "pittsburgh",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-location/pittsburgh/",
    "image": null
  },
  {
    "id": 192,
    "name": "Saint Louis",
    "slug": "saint-louis",
    "count": 17,
    "link": "https://americanblackdirectory.com/single-location/saint-louis/",
    "image": "https://americanblackdirectory.com/wp-content/uploads/2026/01/WhatsApp-Image-2026-01-06-at-12.03.18-AM.jpeg"
  },
  {
    "id": 139,
    "name": "San Francisco",
    "slug": "san-francisco",
    "count": 0,
    "link": "https://americanblackdirectory.com/single-location/san-francisco/",
    "image": null
  },
  {
    "id": 193,
    "name": "Tulsa",
    "slug": "tulsa",
    "count": 3,
    "link": "https://americanblackdirectory.com/single-location/tulsa/",
    "image": "https://americanblackdirectory.com/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-27-at-3.10.32-AM.jpeg"
  },
  {
    "id": 122,
    "name": "Washington, DC",
    "slug": "washington-dc",
    "count": 0,
    "link": "https://americanblackdirectory.com/single-location/washington-dc/",
    "image": null
  },
  {
    "id": 160,
    "name": "Wichita",
    "slug": "wichita",
    "count": 1,
    "link": "https://americanblackdirectory.com/single-location/wichita/",
    "image": null
  }
];

export const BUSINESS_LISTINGS: BusinessListing[] = [
  {
    "id": 4252,
    "slug": "strecthyoodollar-com",
    "name": "www.StrecthYooDollar.com",
    "url": "https://americanblackdirectory.com/directory/business/strecthyoodollar-com/",
    "categories": [
      "Trades & Discounts"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "3144881161",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": "www.StretchYooDollar.com is your new home to find deals on your favorite places and products. After securing your membership you will gain access to special members-only deals on various local products and establishments in your area!  Sign-Up today by visiting our website or text 314-488-1161 and a representative can assist you with signing up or provide you with more information!\n\nLet's Stretch Yoo Dollar!!"
  },
  {
    "id": 3989,
    "slug": "jadens-diner",
    "name": "Jadens Diner",
    "url": "https://americanblackdirectory.com/directory/business/jadens-diner/",
    "categories": [
      "Barbeque Restaurants",
      "Catering",
      "Restaurants",
      "Restaurants & Food Service"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "3145323512",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 3988,
    "slug": "kennys-automotive",
    "name": "Kenny's Automotive",
    "url": "https://americanblackdirectory.com/directory/business/kennys-automotive/",
    "categories": [
      "Auto Repair Services",
      "Automotive Industry"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "3144365393",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 3657,
    "slug": "dellwood-lounge",
    "name": "Dellwood Lounge",
    "url": "https://americanblackdirectory.com/directory/business/dellwood-lounge/",
    "categories": [
      "Clubs/Cocktail Lounges",
      "Cocktail Lounges/ Nightclubs/sports bars"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "3147551838",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 3656,
    "slug": "sadies-lounge",
    "name": "Sadie's Lounge",
    "url": "https://americanblackdirectory.com/directory/business/sadies-lounge/",
    "categories": [
      "Clubs/Cocktail Lounges",
      "Cocktail Lounges/ Nightclubs/sports bars"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "3143212522",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 3453,
    "slug": "gates-bar-b-q",
    "name": "Gates Bar-B-Q",
    "url": "https://americanblackdirectory.com/directory/business/gates-bar-b-q/",
    "categories": [
      "Barbeque Restaurants"
    ],
    "locations": [
      "Kansas City"
    ],
    "city": "Kansas City",
    "phone": "8165317522",
    "email": "n/a@email.com",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 3329,
    "slug": "two-of-a-kind",
    "name": "Two Of A Kind",
    "url": "https://americanblackdirectory.com/directory/business/two-of-a-kind/",
    "categories": [
      "Clubs/Cocktail Lounges",
      "Cocktail Lounges/ Nightclubs/sports bars"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "3143135185",
    "email": "n/a@gmail.com",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2794,
    "slug": "sweet-georgia-brown",
    "name": "Sweet Georgia Brown",
    "url": "https://americanblackdirectory.com/directory/business/sweet-georgia-brown/",
    "categories": [
      "Restaurants"
    ],
    "locations": [
      "Dallas"
    ],
    "city": "Dallas",
    "phone": "+12143752020",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2791,
    "slug": "swetts-restaurant",
    "name": "Swett’s Restaurant",
    "url": "https://americanblackdirectory.com/directory/business/swetts-restaurant/",
    "categories": [
      "Restaurants"
    ],
    "locations": [
      "Nashville"
    ],
    "city": "Nashville",
    "phone": "+16153294418",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2055,
    "slug": "busy-bee",
    "name": "Busy Bee",
    "url": "https://americanblackdirectory.com/directory/business/busy-bee/",
    "categories": [
      "Restaurants"
    ],
    "locations": [
      "Atlanta"
    ],
    "city": "Atlanta",
    "phone": "+14045259212",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2054,
    "slug": "admas-barber-shop",
    "name": "Adam’s Barbershop",
    "url": "https://americanblackdirectory.com/directory/business/admas-barber-shop/",
    "categories": [
      "Barbershops"
    ],
    "locations": [
      "Chicago"
    ],
    "city": "Chicago",
    "phone": "7732619758",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2053,
    "slug": "longfellow-barbershop",
    "name": "Johns Hardware & Bicycle Shop",
    "url": "https://americanblackdirectory.com/directory/business/longfellow-barbershop/",
    "categories": [
      "Hardware Stores"
    ],
    "locations": [
      "Chicago"
    ],
    "city": "Chicago",
    "phone": "7734837443",
    "email": "n/a@mail.com",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2051,
    "slug": "robinsons-barbeque-restaurant",
    "name": "Robinson’s Barbeque Restaurant",
    "url": "https://americanblackdirectory.com/directory/business/robinsons-barbeque-restaurant/",
    "categories": [
      "Restaurants"
    ],
    "locations": [
      "Chicago"
    ],
    "city": "Chicago",
    "phone": "7083831333",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2050,
    "slug": "ais-lounge",
    "name": "Al’s Lounge",
    "url": "https://americanblackdirectory.com/directory/business/ais-lounge/",
    "categories": [
      "Clubs/Cocktail Lounges",
      "Restaurants"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "+13144960095",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2049,
    "slug": "fadeaways-barbershop-and-beauty-shop",
    "name": "Fadeaways Barbershop and Beauty Shop",
    "url": "https://americanblackdirectory.com/directory/business/fadeaways-barbershop-and-beauty-shop/",
    "categories": [
      "Barbershops",
      "Beauty Salons"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "3143834006",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2048,
    "slug": "epiphany-boutique",
    "name": "Epiphany Boutique",
    "url": "https://americanblackdirectory.com/directory/business/epiphany-boutique/",
    "categories": [
      "Women’s Retail Clothing"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "3142495384",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2047,
    "slug": "williams-flea-market",
    "name": "William’s Flea Market",
    "url": "https://americanblackdirectory.com/directory/business/williams-flea-market/",
    "categories": [
      "Flea Market"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "3143825044",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2046,
    "slug": "monroe",
    "name": "@Monroe",
    "url": "https://americanblackdirectory.com/directory/business/monroe/",
    "categories": [
      "Clubs/Cocktail Lounges",
      "Cocktail Lounges/ Nightclubs/sports bars"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "3146260825",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2045,
    "slug": "moms-soul-food-kitchen-catering",
    "name": "Mom's Soul Food Kitchen & Catering",
    "url": "https://americanblackdirectory.com/directory/business/moms-soul-food-kitchen-catering/",
    "categories": [
      "Restaurants",
      "Restaurants & Food Service"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "+13143890916",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2044,
    "slug": "womacks-full-service-barber-beauty-shop",
    "name": "Womacks Full Service Barber/Beauty Shop",
    "url": "https://americanblackdirectory.com/directory/business/womacks-full-service-barber-beauty-shop/",
    "categories": [
      "Barbershops",
      "Beauty Salons"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "3148687470",
    "email": "n/a@email.com",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2043,
    "slug": "phylliss-beauty-shop",
    "name": "Phyllis’s Beauty Shop",
    "url": "https://americanblackdirectory.com/directory/business/phylliss-beauty-shop/",
    "categories": [
      "Barbershops",
      "Beauty Salons"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "3143825044",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2042,
    "slug": "sportsmens-barbershop",
    "name": "Sportsmen’s Barbershop",
    "url": "https://americanblackdirectory.com/directory/business/sportsmens-barbershop/",
    "categories": [
      "Barbershops",
      "Beauty Salons"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "3143838439",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2041,
    "slug": "image-of-hair-and-nails",
    "name": "Image of Hair and Nails",
    "url": "https://americanblackdirectory.com/directory/business/image-of-hair-and-nails/",
    "categories": [
      "Barbershops",
      "Beauty Salons"
    ],
    "locations": [
      "Tulsa"
    ],
    "city": "Tulsa",
    "phone": "4055282031",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2040,
    "slug": "murrys-auto-body",
    "name": "Murry's Auto Body",
    "url": "https://americanblackdirectory.com/directory/business/murrys-auto-body/",
    "categories": [
      "Auto Repair Services"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "+13143827565",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2039,
    "slug": "fix-a-dent-auto-body",
    "name": "Fix-A-Dent Auto Body",
    "url": "https://americanblackdirectory.com/directory/business/fix-a-dent-auto-body/",
    "categories": [
      "Auto Repair Services"
    ],
    "locations": [
      "Saint Louis"
    ],
    "city": "Saint Louis",
    "phone": "+13145887325",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2038,
    "slug": "leos-barbeque-and-catering",
    "name": "Leon's Smokeshack Barbeque",
    "url": "https://americanblackdirectory.com/directory/business/leos-barbeque-and-catering/",
    "categories": [
      "Restaurants"
    ],
    "locations": [
      "Tulsa"
    ],
    "city": "Tulsa",
    "phone": "9187987907",
    "email": "n/a@mail.com",
    "address": "",
    "website": "",
    "image": "",
    "description": "Home Of The Slap!"
  },
  {
    "id": 2037,
    "slug": "too-sweet-lounge",
    "name": "Too Sweet Lounge",
    "url": "https://americanblackdirectory.com/directory/business/too-sweet-lounge/",
    "categories": [
      "Clubs/Cocktail Lounges",
      "Cocktail Lounges/ Nightclubs/sports bars"
    ],
    "locations": [
      "Pittsburgh"
    ],
    "city": "Pittsburgh",
    "phone": "",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2034,
    "slug": "marvins-barbershop",
    "name": "Marvin’s Barbershop & Salon",
    "url": "https://americanblackdirectory.com/directory/business/marvins-barbershop/",
    "categories": [
      "Barbershops"
    ],
    "locations": [
      "Philadelphia"
    ],
    "city": "Philadelphia",
    "phone": "2154719731",
    "email": "n/a@email.com",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2028,
    "slug": "sports-page-club",
    "name": "Sports Page Club",
    "url": "https://americanblackdirectory.com/directory/business/sports-page-club/",
    "categories": [
      "Clubs/Cocktail Lounges",
      "Restaurants"
    ],
    "locations": [
      "Oakland"
    ],
    "city": "Oakland",
    "phone": "+15106327447",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2025,
    "slug": "square-deal-barbershop",
    "name": "Square Deal Barbershop",
    "url": "https://americanblackdirectory.com/directory/business/square-deal-barbershop/",
    "categories": [
      "Barbershops"
    ],
    "locations": [
      "Norfolk"
    ],
    "city": "Norfolk",
    "phone": "6265241108",
    "email": "cuts@squaredealbarber.com",
    "address": "",
    "website": "",
    "image": "",
    "description": "In 1935, inspired by President Teddy Roosevelt’s Square Deal platform, William Halminski opened Square Deal Barber Shop. He wanted what Teddy wanted: a square deal for hard working Americans. William’s son Edward, after serving the United States in WWII, found himself drawn to the red, white and blue of his father’s barber pole. He picked up the shears in 1953.\n\nWhile the name changed over the years, the values and principles stayed as rock solid as the foundation upon which the building was built. In 2018, John Halminski, grandson of the original founder, decided to usher in a new look with a nod to the past; a new take on the classic barber shop. So while the looks may have changed, the original barber pole from 1935 is still here. Please come inside, take a load off, grab a shave and haircut. It may not be two bits anymore, but the experience and communal feel of the barbershop remain the same. And you will always get a “Square Deal”."
  },
  {
    "id": 2024,
    "slug": "2024",
    "name": "Sylvia’s Restaurant and Lounge",
    "url": "https://americanblackdirectory.com/directory/business/2024/",
    "categories": [
      "Restaurants",
      "Restaurants & Food Service"
    ],
    "locations": [
      "New York City"
    ],
    "city": "New York City",
    "phone": "2129960660",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": "Sylvia’s Restaurant, the “The Queen of Soul Food”, was founded by Sylvia Woods, in 1962. Established in the historic village of Harlem, Sylvia’s is a community favorite, known as the world’s kitchen. Serving authentic soul food for over 55 years, this icon remains a culinary must-visit for foodies. Gospel brunch Sundays, Live Music Wednesdays, and Daily Specials scream home-style cooking, within an at-home environment. Come visit for yourself, and experience why Presidents, celebrities, and Harlemites alike call Sylvia’s home.Owned & Operated by The Woods Family.\n\nSunday – Tuesday:\n\n11:00 am – 8:00 pm\n\nWednesday – Saturday:\n\n11:00 am – 10:00 pm"
  },
  {
    "id": 2021,
    "slug": "wootens-barbershop",
    "name": "Wooten’s Barbershop",
    "url": "https://americanblackdirectory.com/directory/business/wootens-barbershop/",
    "categories": [
      "Barbershops"
    ],
    "locations": [
      "New York City"
    ],
    "city": "New York City",
    "phone": "",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 2020,
    "slug": "julius-e-kimbroughs-prime-example",
    "name": "Julius E. Kimbrough’s Prime Example",
    "url": "https://americanblackdirectory.com/directory/business/julius-e-kimbroughs-prime-example/",
    "categories": [
      "Clubs/Cocktail Lounges",
      "Cocktail Lounges/ Nightclubs/sports bars"
    ],
    "locations": [
      "New Orleans"
    ],
    "city": "New Orleans",
    "phone": "50470190075049440904",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1746,
    "slug": "bullets-sport-bar",
    "name": "Bullet’s Sport Bar",
    "url": "https://americanblackdirectory.com/directory/business/bullets-sport-bar/",
    "categories": [
      "Cocktail Lounges/ Nightclubs/sports bars"
    ],
    "locations": [
      "New Orleans"
    ],
    "city": "New Orleans",
    "phone": "5046694494",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1745,
    "slug": "1745",
    "name": "Legacy",
    "url": "https://americanblackdirectory.com/directory/business/1745/",
    "categories": [
      "Restaurants"
    ],
    "locations": [
      "Miami"
    ],
    "city": "Miami",
    "phone": "61589148836158914989",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1744,
    "slug": "1744",
    "name": "Woodcuts",
    "url": "https://americanblackdirectory.com/directory/business/1744/",
    "categories": [
      "Arts & Pictures"
    ],
    "locations": [
      "Nashville"
    ],
    "city": "Nashville",
    "phone": "+16153294418",
    "email": "woodcutsartgallery@gmail.com",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1742,
    "slug": "princes-pit-barbeque",
    "name": "Prince’s Pit Barbeque",
    "url": "https://americanblackdirectory.com/directory/business/princes-pit-barbeque/",
    "categories": [
      "Barbeque Restaurants",
      "Restaurants"
    ],
    "locations": [
      "Miami"
    ],
    "city": "Miami",
    "phone": "",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1741,
    "slug": "curleys-beauty-salon",
    "name": "Curley’s Beauty Salon",
    "url": "https://americanblackdirectory.com/directory/business/curleys-beauty-salon/",
    "categories": [
      "Barbershops",
      "Beauty Salons"
    ],
    "locations": [
      "Miami"
    ],
    "city": "Miami",
    "phone": "",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1740,
    "slug": "hairstyles-by-mr-ralph",
    "name": "Hairstyles by Mr. Ralph",
    "url": "https://americanblackdirectory.com/directory/business/hairstyles-by-mr-ralph/",
    "categories": [
      "Barbershops",
      "Beauty Salons"
    ],
    "locations": [
      "Miami"
    ],
    "city": "Miami",
    "phone": "3145356322",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1737,
    "slug": "the-four-way-soul-food-restaurant",
    "name": "The Four Way Soul Food Restaurant",
    "url": "https://americanblackdirectory.com/directory/business/the-four-way-soul-food-restaurant/",
    "categories": [
      "Restaurants",
      "Restaurants & Food Service"
    ],
    "locations": [
      "Memphis"
    ],
    "city": "Memphis",
    "phone": "+19015071519",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1734,
    "slug": "chop-suey-house",
    "name": "Chop Suey House",
    "url": "https://americanblackdirectory.com/directory/business/chop-suey-house/",
    "categories": [
      "Restaurants",
      "Restaurants & Food Service"
    ],
    "locations": [
      "Memphis"
    ],
    "city": "Memphis",
    "phone": "+19019474023",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1733,
    "slug": "ar-bar-b-que",
    "name": "A&R Bar-B-Que",
    "url": "https://americanblackdirectory.com/directory/business/ar-bar-b-que/",
    "categories": [
      "Restaurants",
      "Restaurants & Food Service"
    ],
    "locations": [
      "Memphis"
    ],
    "city": "Memphis",
    "phone": "+19017747444",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1732,
    "slug": "davis-fred-l-insurance-agency",
    "name": "Davis Fred L Insurance Agency",
    "url": "https://americanblackdirectory.com/directory/business/davis-fred-l-insurance-agency/",
    "categories": [
      "Insurance Agencies"
    ],
    "locations": [
      "Memphis"
    ],
    "city": "Memphis",
    "phone": "+19014522144",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1731,
    "slug": "nationwide-insurance-clarence-mosley-jr",
    "name": "Nationwide Insurance: Clarence Mosley, Jr.",
    "url": "https://americanblackdirectory.com/directory/business/nationwide-insurance-clarence-mosley-jr/",
    "categories": [
      "Insurance Agencies"
    ],
    "locations": [
      "Memphis"
    ],
    "city": "Memphis",
    "phone": "+15615323322",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1729,
    "slug": "sanders-catering",
    "name": "Sanders Catering",
    "url": "https://americanblackdirectory.com/directory/business/sanders-catering/",
    "categories": [
      "Catering",
      "Restaurants & Food Service"
    ],
    "locations": [
      "Memphis"
    ],
    "city": "Memphis",
    "phone": "+19013722631",
    "email": "info@sanderscatering.com",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1728,
    "slug": "abd-dr-fresh-hot-meals",
    "name": "ABD DR. Fresh Hot Meals",
    "url": "https://americanblackdirectory.com/directory/business/abd-dr-fresh-hot-meals/",
    "categories": [
      "Restaurants",
      "Restaurants & Food Service"
    ],
    "locations": [
      "Memphis"
    ],
    "city": "Memphis",
    "phone": "9015029005",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": "Specialized in afterschool meal/dinners"
  },
  {
    "id": 1726,
    "slug": "enchantment-beauty-salon",
    "name": "Enchantment Beauty Salon",
    "url": "https://americanblackdirectory.com/directory/business/enchantment-beauty-salon/",
    "categories": [
      "Beauty Salons"
    ],
    "locations": [
      "Memphis"
    ],
    "city": "Memphis",
    "phone": "9018717022",
    "email": "weavequeen63@gmail.com",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1724,
    "slug": "richards-barbershop",
    "name": "Richard's Barbershop",
    "url": "https://americanblackdirectory.com/directory/business/richards-barbershop/",
    "categories": [
      "Barbershops"
    ],
    "locations": [
      "Memphis"
    ],
    "city": "Memphis",
    "phone": "9017894194",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1723,
    "slug": "threatt-auto-repair",
    "name": "Threatt Auto Repair",
    "url": "https://americanblackdirectory.com/directory/business/threatt-auto-repair/",
    "categories": [
      "Auto Repair Services"
    ],
    "locations": [
      "Memphis"
    ],
    "city": "Memphis",
    "phone": "",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1717,
    "slug": "charles-lloyd-2",
    "name": "Charles Lloyd",
    "url": "https://americanblackdirectory.com/directory/business/charles-lloyd-2/",
    "categories": [
      "Attorney at Law"
    ],
    "locations": [
      "Los Angeles"
    ],
    "city": "Los Angeles",
    "phone": "2136170801",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1713,
    "slug": "hair-unlimited",
    "name": "Hair Unlimited",
    "url": "https://americanblackdirectory.com/directory/business/hair-unlimited/",
    "categories": [
      "Barbershops",
      "Beauty Salons"
    ],
    "locations": [
      "Las Vegas"
    ],
    "city": "Las Vegas",
    "phone": "+17026489500",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1710,
    "slug": "arthur-bryants-barbeque",
    "name": "Arthur Bryant’s Barbeque",
    "url": "https://americanblackdirectory.com/directory/business/arthur-bryants-barbeque/",
    "categories": [
      "Barbeque Restaurants"
    ],
    "locations": [
      "Kansas City"
    ],
    "city": "Kansas City",
    "phone": "8162311123",
    "email": "contact@arthurbryantsbbq.com",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1358,
    "slug": "alkebu-ian-images",
    "name": "Alkebu-Ian Images",
    "url": "https://americanblackdirectory.com/directory/business/alkebu-ian-images/",
    "categories": [
      "Bookstores"
    ],
    "locations": [
      "Nashville"
    ],
    "city": "Nashville",
    "phone": "6153214111",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1355,
    "slug": "toler-realty",
    "name": "Toler Realty",
    "url": "https://americanblackdirectory.com/directory/business/toler-realty/",
    "categories": [
      "Barbershops",
      "Beauty Salons"
    ],
    "locations": [
      "Las Vegas"
    ],
    "city": "Las Vegas",
    "phone": "7026460539",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1354,
    "slug": "perry-paige-nationwide-insurance-agent",
    "name": "Perry Paige (Nationwide Insurance Agent)",
    "url": "https://americanblackdirectory.com/directory/business/perry-paige-nationwide-insurance-agent/",
    "categories": [
      "Insurance Agencies"
    ],
    "locations": [
      "Jackson"
    ],
    "city": "Jackson",
    "phone": "6019482857",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1351,
    "slug": "roberts-ready-to-wear",
    "name": "Robert’s Ready to Wear",
    "url": "https://americanblackdirectory.com/directory/business/roberts-ready-to-wear/",
    "categories": [
      "Fashions for Men"
    ],
    "locations": [
      "Dallas"
    ],
    "city": "Dallas",
    "phone": "5706006150",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1349,
    "slug": "st-rest-2-country-kitchen",
    "name": "St. Rest #2, Country Kitchen",
    "url": "https://americanblackdirectory.com/directory/business/st-rest-2-country-kitchen/",
    "categories": [
      "Restaurants"
    ],
    "locations": [
      "Chicago"
    ],
    "city": "Chicago",
    "phone": "7739620700",
    "email": "info@strest2countrykitchen.com",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1348,
    "slug": "woodys-sports-bar-grill",
    "name": "Woody’s Sports Bar & Grill",
    "url": "https://americanblackdirectory.com/directory/business/woodys-sports-bar-grill/",
    "categories": [
      "Cocktail Lounges/ Nightclubs/sports bars",
      "Restaurants"
    ],
    "locations": [
      "Tulsa"
    ],
    "city": "Tulsa",
    "phone": "4055148866",
    "email": "oldlafae@msn.com",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1344,
    "slug": "dreamland-barbeque",
    "name": "Dreamland Barbeque",
    "url": "https://americanblackdirectory.com/directory/business/dreamland-barbeque/",
    "categories": [
      "Barbeque Restaurants",
      "Restaurants"
    ],
    "locations": [
      "Birmingham"
    ],
    "city": "Birmingham",
    "phone": "2057588135",
    "email": "tuscaloosa@dreamlandbbq.com",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1343,
    "slug": "paschals-restaurant",
    "name": "Paschal's Restaurant & Bar",
    "url": "https://americanblackdirectory.com/directory/business/paschals-restaurant/",
    "categories": [
      "Restaurants"
    ],
    "locations": [
      "Atlanta"
    ],
    "city": "Atlanta",
    "phone": "4045252023",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1307,
    "slug": "lucky-7-pawn-shop-2",
    "name": "Lucky 7 Pawn Shop",
    "url": "https://americanblackdirectory.com/directory/business/lucky-7-pawn-shop-2/",
    "categories": [
      "Pawn Shops"
    ],
    "locations": [
      "Wichita"
    ],
    "city": "Wichita",
    "phone": "3166847702",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1305,
    "slug": "the-beautiful-restaurant",
    "name": "The Beautiful Restaurant",
    "url": "https://americanblackdirectory.com/directory/business/the-beautiful-restaurant/",
    "categories": [
      "Restaurants"
    ],
    "locations": [
      "Atlanta"
    ],
    "city": "Atlanta",
    "phone": "40475259314043993627",
    "email": "xxx@gmail.com",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  },
  {
    "id": 1216,
    "slug": "mall-of-america",
    "name": "Next Level Hair Salon",
    "url": "https://americanblackdirectory.com/directory//mall-of-america/",
    "categories": [
      "Barbershops",
      "Beauty Salons"
    ],
    "locations": [
      "Atlanta"
    ],
    "city": "Atlanta",
    "phone": "",
    "email": "",
    "address": "",
    "website": "",
    "image": "",
    "description": ""
  }
];
