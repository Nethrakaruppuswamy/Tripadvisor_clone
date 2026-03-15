import { Place } from '../types';

// NOTE: In a real project, you would import local images like this:
// import hotel1 from '../assets/images/hotels/hotel1.jpg';
// For this demo, we use high-quality placeholder URLs that look like the requested structure.

export const places: Place[] = [
  {
    id: "1",
    name: "Ocean View Luxury Resort",
    type: "hotel",
    location: "Maldives",
    rating: 4.9,
    reviewsCount: 2450,
    price: "$450 / night",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80",
    description: "Experience ultimate luxury with private overwater villas and crystal clear lagoons.",
    category: "Luxury"
  },
  {
    id: "2",
    name: "The Grand Parisienne",
    type: "hotel",
    location: "Paris, France",
    rating: 4.7,
    reviewsCount: 1800,
    price: "$320 / night",
    image: "https://images.unsplash.com/photo-1551882547-ff43c63efe81?auto=format&fit=crop&w=800&q=80",
    description: "Classic French elegance in the heart of the city of lights.",
    category: "Boutique"
  },
  {
    id: "3",
    name: "Le Petit Bistro",
    type: "restaurant",
    location: "Paris, France",
    rating: 4.8,
    reviewsCount: 950,
    price: "$$ - $$$",
    image: "https://images.unsplash.com/photo-1550966842-2849a2830a28?auto=format&fit=crop&w=800&q=80",
    description: "Authentic French cuisine with a modern twist and cozy atmosphere.",
    category: "French"
  },
  {
    id: "4",
    name: "Sakura Sushi Bar",
    type: "restaurant",
    location: "Tokyo, Japan",
    rating: 4.9,
    reviewsCount: 3200,
    price: "$$$",
    image: "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?auto=format&fit=crop&w=800&q=80",
    description: "World-class sushi prepared by master chefs using the freshest ingredients.",
    category: "Japanese"
  },
  {
    id: "5",
    name: "Ancient Colosseum Tour",
    type: "attraction",
    location: "Rome, Italy",
    rating: 4.8,
    reviewsCount: 15400,
    price: "$35",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80",
    description: "Walk through history in the world's most famous amphitheater.",
    category: "History"
  },
  {
    id: "6",
    name: "Grand Canyon Helicopter Tour",
    type: "attraction",
    location: "Arizona, USA",
    rating: 4.9,
    reviewsCount: 8700,
    price: "$299",
    image: "https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=800&q=80",
    description: "Breathtaking aerial views of one of the world's natural wonders.",
    category: "Adventure"
  },
  {
    id: "7",
    name: "Alpine Ski Lodge",
    type: "hotel",
    location: "Swiss Alps",
    rating: 4.6,
    reviewsCount: 1200,
    price: "$280 / night",
    image: "https://images.unsplash.com/photo-1518733057094-95b53143d2a7?auto=format&fit=crop&w=800&q=80",
    description: "Cozy mountain retreat with direct access to world-class ski slopes.",
    category: "Resort"
  },
  {
    id: "8",
    name: "Trattoria Romana",
    type: "restaurant",
    location: "Rome, Italy",
    rating: 4.7,
    reviewsCount: 2100,
    price: "$$",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    description: "Traditional Roman pasta dishes served in a family-run trattoria.",
    category: "Italian"
  }
];
