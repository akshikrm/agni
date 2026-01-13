
export interface Book {
  id: number;
  title: string;
  author: string;
  coverImage: string;
  description: string;
  genre: string;
  year: number;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}
