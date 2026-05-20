import { Testimonial } from '../types';

export const RATING_STATS = {
  average: 4.2,
  totalReviews: 1894,
  distribution: [
    { stars: 5, count: 1042, percentage: 55 },
    { stars: 4, count: 520, percentage: 27 },
    { stars: 3, count: 210, percentage: 11 },
    { stars: 2, count: 82, percentage: 4 },
    { stars: 1, count: 40, percentage: 3 }
  ],
  categories: [
    { name: 'Coffee & Drinks', score: 4.8 },
    { name: 'Ambiance', score: 4.6 },
    { name: 'Food Quality', score: 4.4 },
    { name: 'Service', score: 4.1 }
  ]
};

export const REVIEWS_DATA: Testimonial[] = [
  {
    id: 'r1',
    rating: 5,
    text: "The Saffron & Pistachio Latte is a masterpiece! Truly a premium experience in Akota. The ambiance is elegant and perfect for meetings or reading.",
    author: "Rohan Patel",
    authorSubtitle: "Local Guide • 42 reviews",
    date: "2 days ago"
  },
  {
    id: 'r2',
    rating: 5,
    text: "Absolutely stunning place. Their sourdough tartines are top notch and completely vegetarian-friendly, which is a massive plus here in Vadodara.",
    author: "Dr. Anjali Shah",
    authorSubtitle: "Akota Resident",
    date: "1 week ago"
  },
  {
    id: 'r3',
    rating: 4,
    text: "Consistent 4-star experience. Great coffee, the sea salt caramel cold brown foam is rich. Can get quite crowded during Sunday mornings, but service is still quick.",
    author: "Kabir Mehta",
    authorSubtitle: "Coffee Enthusiast",
    date: "2 weeks ago"
  },
  {
    id: 'r4',
    rating: 5,
    text: "Their Tres Leches cake are to die for. Premium packaging, fast service, and cozy interiors. Five stars all the way!",
    author: "Meera Chawla",
    authorSubtitle: "Verified Dine-in Guest",
    date: "3 weeks ago"
  },
  {
    id: 'r5',
    rating: 4,
    text: "Perfect location opposite D-Mart, Akota. Love sitting by the window tables with a fresh mint sparkler. Very accessible.",
    author: "Amit Solanki",
    authorSubtitle: "Local Guide",
    date: "1 month ago"
  }
];
