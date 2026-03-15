export type PlaceType = 'hotel' | 'restaurant' | 'attraction';

export interface Place {
  id: string;
  name: string;
  type: PlaceType;
  location: string;
  rating: number;
  reviewsCount: number;
  price: string;
  image: string;
  description: string;
  category: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
}
