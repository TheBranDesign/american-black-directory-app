export interface Product {
  id: number;
  name: string;
  brand: string;
  category: 'dr-fresh' | 'book' | 'membership' | 'listing-plan';
  price: number;
  priceLabel: string;
  badge?: string;
  description: string;
  images: string[];
  externalUrl: string;
  amazonUrl?: string;
}

export interface BroadcastEpisode {
  id: string;
  title: string;
  day: string;
  date: string;
  audioUrl: string;
  coverImage: string;
  description: string;
}

export interface DigitalServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
}

export const DR_FRESH_FEATURED = [
  {
    id: 'pecans',
    name: 'Pecans (Out of Shell)',
    subtitle: 'A1 Grade Pecan Nuts Fresh Out of the Shell.',
    price: 30.0,
    packInfo: '4oz, 12-pack',
    images: [
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/inner-shell.jpg',
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/outer-shell-1.jpg',
    ],
    url: 'https://americanblackdirectory.com/product/out-of-shell-pecans/',
  },
  {
    id: 'butter-popcorn',
    name: 'Butter Popcorn',
    subtitle:
      'The Classic Sideshow snack, now available at the click of a button! Grab a bag of Dr. Fresh Deliciously Crafted Butter Popcorn for all your snackin needs!',
    price: 25.0,
    packInfo: '2oz, 12-pack',
    images: [
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/popcorn-1.jpg',
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/popcorn-2.jpg',
    ],
    url: 'https://americanblackdirectory.com/product/gourmet-butter-popcorn/',
  },
  {
    id: 'chicken-cracklins',
    name: 'Chicken Cracklins',
    subtitle: 'Includes 12 bags (1.5oz each)',
    price: 25.0,
    packInfo: '1.5oz, 12 bags',
    images: [
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/chicken-1.jpg',
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/chicken-2.jpg',
    ],
    url: 'https://americanblackdirectory.com/abd-marketplace/',
  },
];

export const MARKETPLACE_PRODUCTS: Product[] = [
  {
    id: 3371,
    name: 'Out of Shell Pecans (4oz, 12-pack)',
    brand: 'Dr. Fresh Foods, LLC',
    category: 'dr-fresh',
    price: 30.0,
    priceLabel: '$30.00',
    badge: 'A1 Grade',
    description: 'A1 Grade Pecan Nuts Fresh Out of the Shell. 4oz, 12-pack from Dr. Fresh Foods, LLC in Saint Louis, Missouri.',
    images: [
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/inner-shell.jpg',
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/outer-shell-1.jpg',
    ],
    externalUrl: 'https://americanblackdirectory.com/product/out-of-shell-pecans/',
  },
  {
    id: 3343,
    name: 'Gourmet Mixed Popcorn – Dr Fresh',
    brand: 'Dr. Fresh Foods, LLC',
    category: 'dr-fresh',
    price: 25.0,
    priceLabel: '$25.00',
    badge: 'Classic Snack',
    description: 'The Classic Sideshow snack, now available at the click of a button! Grab a bag of Dr. Fresh Deliciously Crafted Butter Popcorn for all your snackin needs!',
    images: [
      'https://americanblackdirectory.com/wp-content/uploads/2026/02/5ccf8d_dff0a323d7c142d88a3099ff1254f2acmv2.jpg',
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/popcorn-1.jpg',
    ],
    externalUrl: 'https://americanblackdirectory.com/product/gourmet-butter-popcorn/',
  },
  {
    id: 3361,
    name: 'Gourmet Mixed Popcorn – Butter & Caramel (2oz, 12-pack)',
    brand: 'Dr. Fresh Foods, LLC',
    category: 'dr-fresh',
    price: 25.0,
    priceLabel: '$25.00',
    badge: '12-Pack',
    description: 'Deliciously crafted Butter & Caramel Gourmet Mixed Popcorn (2oz, 12-pack) by Dr. Fresh Foods.',
    images: [
      'https://americanblackdirectory.com/wp-content/uploads/2026/02/5ccf8d_5663dbcd9a40435390ed3a71bda45249mv2.jpg',
      'https://americanblackdirectory.com/wp-content/uploads/2026/02/5ccf8d_e741a86a14c740a6a696ca0d3aba7a80mv2.jpg',
    ],
    externalUrl: 'https://americanblackdirectory.com/product/gourmet-mixed-popcorn-butter-caramel/',
  },
  {
    id: 3399,
    name: 'Chicken Cracklins (1.5oz, 12 bags)',
    brand: 'Dr. Fresh Foods, LLC',
    category: 'dr-fresh',
    price: 25.0,
    priceLabel: '$25.00',
    badge: '12 Bags',
    description: 'Crispy, savory Chicken Cracklins from Dr. Fresh Foods, LLC. Includes 12 bags (1.5oz each).',
    images: [
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/chicken-1.jpg',
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/chicken-2.jpg',
    ],
    externalUrl: 'https://americanblackdirectory.com/abd-marketplace/',
  },
  {
    id: 3381,
    name: 'Almonds (4oz, 12-pack)',
    brand: 'Dr. Fresh Foods, LLC',
    category: 'dr-fresh',
    price: 30.0,
    priceLabel: '$30.00',
    badge: '12-Pack',
    description: 'Fresh, wholesome Almonds (4oz, 12-pack) by Dr. Fresh Foods, LLC.',
    images: [
      'https://americanblackdirectory.com/wp-content/uploads/2026/02/pile-almonds-top-view-scaled.jpg',
      'https://americanblackdirectory.com/wp-content/uploads/2026/02/almonds-nut-with-copy-space-scaled.jpg',
    ],
    externalUrl: 'https://americanblackdirectory.com/product/almonds/',
  },
  {
    id: 4015,
    name: 'Taking It Back',
    brand: 'Lesly Gatheright',
    category: 'book',
    price: 9.99,
    priceLabel: '$9.99 PDF',
    badge: 'Digital Library',
    description: 'Taking It Back earmarks and pinpoints the huge economic disparity within the black community in America by Lesly Gatheright.',
    images: [
      'https://americanblackdirectory.com/wp-content/uploads/2026/05/Taking-It-Back_-Building-Our-Future.png',
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/Taking-It-Back.jpeg',
    ],
    externalUrl: 'https://americanblackdirectory.com/product/taking-it-back-lg/',
    amazonUrl: 'https://americanblackdirectory.com/books-and-seminar/',
  },
  {
    id: 4014,
    name: 'Surviving The US Prison System',
    brand: 'Lesly Gatheright',
    category: 'book',
    price: 9.99,
    priceLabel: '$9.99 PDF',
    badge: 'Digital Library',
    description: 'The Criminal Justice Prison Industrial Complex by Lesly Gatheright.',
    images: [
      'https://americanblackdirectory.com/wp-content/uploads/2026/05/Strength-Through-Adversity.png',
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/Surviving-the-US-Prison-System.jpeg',
    ],
    externalUrl: 'https://americanblackdirectory.com/product/surviving-the-us-prison-system-lg/',
    amazonUrl: 'https://americanblackdirectory.com/books-and-seminar/',
  },
  {
    id: 4013,
    name: 'Mississippi Courtroom Lynching: Year 2010',
    brand: 'Lesly Gatheright',
    category: 'book',
    price: 9.99,
    priceLabel: '$9.99 PDF',
    badge: 'True Story',
    description: 'Mississippi CRL is based on a true story by Lesly Gatheright.',
    images: [
      'https://americanblackdirectory.com/wp-content/uploads/2026/05/Mississppi-Court-House-Cover-Final_page-0001-scaled.jpg',
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/Mississippi-Courtroom-Lynching-Year-2010.jpeg',
    ],
    externalUrl: 'https://americanblackdirectory.com/product/mississippi-courtroom-lynching-lg/',
    amazonUrl: 'https://americanblackdirectory.com/books-and-seminar/',
  },
  {
    id: 4012,
    name: 'Copping A Plea',
    brand: 'Lesly Gatheright',
    category: 'book',
    price: 9.99,
    priceLabel: '$9.99 PDF',
    badge: 'Digital Library',
    description: 'Copping out is an integral part of the American Criminal Justice System by Lesly Gatheright.',
    images: [
      'https://americanblackdirectory.com/wp-content/uploads/2026/05/Copping_-A-Plea-for-Truth.png',
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/Copping-A-Plea.jpeg',
    ],
    externalUrl: 'https://americanblackdirectory.com/product/copping-a-plea-lg/',
    amazonUrl: 'https://americanblackdirectory.com/books-and-seminar/',
  },
  {
    id: 4011,
    name: 'Building Blocks To Grow A Business',
    brand: 'Lesly Gatheright',
    category: 'book',
    price: 9.99,
    priceLabel: '$9.99 PDF',
    badge: 'Digital Library',
    description: 'Building Blocks to Grow a Business by Lesly Gatheright.',
    images: [
      'https://americanblackdirectory.com/wp-content/uploads/2026/05/Building-Blocks.png',
      'https://americanblackdirectory.com/wp-content/uploads/2025/12/Building-Blocks-to-Grow-a-Business.jpeg',
    ],
    externalUrl: 'https://americanblackdirectory.com/product/building-blocks-to-grow-a-business-lg/',
    amazonUrl: 'https://americanblackdirectory.com/books-and-seminar/',
  },
  {
    id: 2667,
    name: 'Discover Black America Travel Club — Yearly Membership',
    brand: 'American Black Directory',
    category: 'membership',
    price: 50.0,
    priceLabel: '$50.00 / yr',
    badge: 'Annual Pass',
    description: 'Join as a recurring subscriber for $50 a year to gain ongoing access to curated cultural travel experiences, exclusive deals, and perks across every 2026 tour destination.',
    images: ['https://americanblackdirectory.com/wp-content/uploads/2026/01/7-07.png'],
    externalUrl: 'https://americanblackdirectory.com/product/yearly-membership/',
  },
  {
    id: 2143,
    name: 'Business Listing – 3 Months',
    brand: 'American Black Directory',
    category: 'listing-plan',
    price: 100.0,
    priceLabel: '$100.00',
    badge: 'Starter',
    description: 'Active Business Listing valid for 3 Months. Website Listing Add-on: $35.',
    images: ['https://americanblackdirectory.com/wp-content/uploads/2025/12/month-06.png'],
    externalUrl: 'https://americanblackdirectory.com/product/3-months/',
  },
  {
    id: 2158,
    name: 'Business Listing – 6 Months',
    brand: 'American Black Directory',
    category: 'listing-plan',
    price: 200.0,
    priceLabel: '$200.00',
    badge: 'Growth',
    description: 'Active Business Listing valid for 6 Months. Website Listing Add-on: $70.',
    images: ['https://americanblackdirectory.com/wp-content/uploads/2025/12/month-05.png'],
    externalUrl: 'https://americanblackdirectory.com/product/business-listing-6-months/',
  },
  {
    id: 2159,
    name: 'Business Listing – 9 Months',
    brand: 'American Black Directory',
    category: 'listing-plan',
    price: 300.0,
    priceLabel: '$300.00',
    badge: 'Popular',
    description: 'Active Business Listing valid for 9 Months. Website Listing Add-on: $105.',
    images: ['https://americanblackdirectory.com/wp-content/uploads/2025/12/month-04.png'],
    externalUrl: 'https://americanblackdirectory.com/product/business-listing-9-months/',
  },
  {
    id: 2160,
    name: 'Business Listing – Yearly',
    brand: 'American Black Directory',
    category: 'listing-plan',
    price: 400.0,
    priceLabel: '$400.00',
    badge: 'Best Value',
    description: 'Active Business Listing valid for 12 Months. Website Listing Add-on: $140.',
    images: ['https://americanblackdirectory.com/wp-content/uploads/2025/12/month-03.png'],
    externalUrl: 'https://americanblackdirectory.com/product/business-listing-yearly/',
  },
];

export const BROADCAST_EPISODES: BroadcastEpisode[] = [
  {
    id: 'dba-1',
    title: '1st DBA Broadcast',
    day: 'Friday',
    date: 'April 3, 2026',
    audioUrl: 'https://americanblackdirectory.com/wp-content/uploads/2026/04/First-DBA-Broadcast.mp3',
    coverImage: 'https://americanblackdirectory.com/wp-content/uploads/2026/03/27c84f41334516d53c14c7523027232c-1-4.png',
    description: 'Inaugural Discover Black America Broadcast featuring Founder Lesly Gatheright.',
  },
  {
    id: 'dba-2',
    title: '2nd DBA Broadcast',
    day: 'Sunday',
    date: 'May 3, 2026',
    audioUrl: 'https://americanblackdirectory.com/wp-content/uploads/2026/05/Broadcast-2.aacer_01.mp3-Edit-File.mp3',
    coverImage: 'https://americanblackdirectory.com/wp-content/uploads/2026/03/27c84f41334516d53c14c7523027232c-1-4.png',
    description: 'Second Discover Black America Broadcast discussing community empowerment and Black entrepreneurship.',
  },
  {
    id: 'dba-3',
    title: '3rd DBA Broadcast',
    day: 'Friday',
    date: 'May 29, 2026',
    audioUrl: 'https://americanblackdirectory.com/wp-content/uploads/2026/05/Broadcast-3_01.mp3-Edit.mp3',
    coverImage: 'https://americanblackdirectory.com/wp-content/uploads/2026/03/27c84f41334516d53c14c7523027232c-1-4.png',
    description: 'Third Discover Black America Broadcast with live community updates and advocacy calls.',
  },
];

export const TRAVEL_CLUB_2026_TOURS = [
  { city: 'Oakland / San Francisco', date: 'March 2026', highlight: 'Bay Area Black History & Entrepreneurs' },
  { city: 'Las Vegas', date: 'April 2026', highlight: 'Historic Moulin Rouge Legacy & Dining' },
  { city: 'Atlanta', date: 'June 2026', highlight: 'Civil Rights Landmarks & Local Businesses' },
  { city: 'Chicago', date: 'July 2026', highlight: 'South Side Heritage & Cultural Tour' },
  { city: 'Washington, D.C.', date: 'August 2026', highlight: 'National Landmarks & Black-Owned Venues' },
  { city: 'New York', date: 'September 2026', highlight: 'Harlem Renaissance & Community Dining' },
  { city: 'New Orleans', date: 'October 2026', highlight: 'Tremé Heritage, Jazz & Culinary Tour' },
  { city: 'Miami, FL', date: 'November 2026', highlight: 'Overtown Culture & Coastal Experiences' },
];

export const DIGITAL_SERVICES: DigitalServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Web Development Services',
    subtitle: 'Full-Stack Websites & E-Commerce',
    description:
      'Building and maintaining modern websites and web applications using HTML, CSS, JavaScript, Python, React, and Angular—from simple sites to complex e-commerce platforms.',
    highlights: ['Custom Responsive UI', 'E-Commerce Integration', 'Database & Backend Management'],
    image: 'https://americanblackdirectory.com/wp-content/uploads/2026/01/23-02-scaled.png',
  },
  {
    id: 'marketing',
    title: 'SEO, Social Media, PPC & Email',
    subtitle: 'Manage Your Socials Like a Pro',
    description:
      'Comprehensive digital growth covering Search Engine Optimization (SEO), Social Media Marketing (SMM), Pay-Per-Click (PPC), and targeted Email Marketing.',
    highlights: ['Organic Search Visibility', 'Facebook, Instagram & LinkedIn', 'Monthly Growth Tracking'],
    image: 'https://americanblackdirectory.com/wp-content/uploads/2026/01/23-03-scaled.png',
  },
  {
    id: 'branding',
    title: 'Logo Design & Branding',
    subtitle: 'Inspire Confidence & Build Trust',
    description:
      'Creating a clear, consistent visual identity through simple, memorable logos, cohesive color palettes, typography, and brand messaging.',
    highlights: ['Distinctive Logo Identity', 'Consistent Brand System', 'Cross-Platform Versatility'],
    image: 'https://americanblackdirectory.com/wp-content/uploads/2026/01/img-1.png',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Application Services',
    subtitle: 'User-Friendly, Fast & Scalable',
    description:
      'High-performance, secure, and intuitive mobile apps designed for smooth navigation, quick load times, and scalable business growth.',
    highlights: ['User-Friendly Interface', 'High Performance & Reliability', 'Secure & Scalable Architecture'],
    image: 'https://americanblackdirectory.com/wp-content/uploads/2026/01/new-Iphone-12-Pro.png',
  },
];

export const DIGITAL_SERVICES_FAQ = [
  {
    q: 'Why is a professional logo important?',
    a: "A logo is your brand's first impression; it visually displays your core message in one appealing and compact image so you aren't overlooked.",
  },
  {
    q: 'How do you ensure the design is unique?',
    a: 'We combine your objectives with our creative expertise to generate designs that are one-of-a-kind and truly unique to your brand.',
  },
  {
    q: 'Why focus so much on visual appeal?',
    a: 'In a world of large data consumption, the written word is often ignored; captivating images are required to catch and hold attention.',
  },
  {
    q: 'What is your Branding goal?',
    a: "Our goal is to blend your brand's image and objectives creatively, ensuring your message is visually displayed effectively.",
  },
];
