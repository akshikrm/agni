
import { Book, Service, Testimonial } from './types';

export const BOOKS: Book[] = [
  {
    id: 1,
    title: "The Silent Echo",
    author: "Eleanor Vance",
    coverImage: "https://picsum.photos/seed/book1/400/600",
    description: "A haunting tale of mystery and discovery in a forgotten village.",
    genre: "Mystery",
    year: 2022
  },
  {
    id: 2,
    title: "Shadows of Midnight",
    author: "Julian Thorne",
    coverImage: "https://picsum.photos/seed/book2/400/600",
    description: "An urban fantasy where shadows come to life after the clock strikes twelve.",
    genre: "Fantasy",
    year: 2023
  },
  {
    id: 3,
    title: "Beyond the Horizon",
    author: "Clara M. Smith",
    coverImage: "https://picsum.photos/seed/book3/400/600",
    description: "A voyage across unknown seas to find a lost civilization.",
    genre: "Adventure",
    year: 2021
  },
  {
    id: 4,
    title: "Crimson Autumn",
    author: "Marcus Aurelius II",
    coverImage: "https://picsum.photos/seed/book4/400/600",
    description: "A deep dive into history and the fall of empires.",
    genre: "History",
    year: 2024
  },
  {
    id: 5,
    title: "Whispers in the Wind",
    author: "Sarah Jenkins",
    coverImage: "https://picsum.photos/seed/book5/400/600",
    description: "Poetry that captures the essence of change and growth.",
    genre: "Poetry",
    year: 2020
  }
];

export const GENRES = ["All Genres", "Mystery", "Fantasy", "Adventure", "History", "Poetry"];
export const YEARS = ["All Years", "2024", "2023", "2022", "2021", "2020"];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Professional Editing",
    description: "Meticulous copyediting and proofreading to ensure your voice shines through clearly.",
    iconName: "FileText"
  },
  {
    id: 2,
    title: "Bespoke Cover Design",
    description: "Our artists create stunning visuals that capture the soul of your manuscript.",
    iconName: "Palette"
  },
  {
    id: 3,
    title: "Global Distribution",
    description: "We handle the logistics of getting your book into bookstores and libraries worldwide.",
    iconName: "Globe"
  },
  {
    id: 4,
    title: "Author Marketing",
    description: "Targeted campaigns to help you build an audience and share your story with the world.",
    iconName: "TrendingUp"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Dr. Alice Rivers",
    role: "Bestselling Author",
    quote: "Crimson Page didn't just publish my book; they nurtured it. The attention to detail is unparalleled.",
    avatar: "https://picsum.photos/seed/person1/100/100"
  },
  {
    id: 2,
    name: "James Cooper",
    role: "Debut Novelist",
    quote: "I was overwhelmed by the process until I found this team. They made my dream a reality.",
    avatar: "https://picsum.photos/seed/person2/100/100"
  },
  {
    id: 3,
    name: "Elena Martinez",
    role: "Historical Biographer",
    quote: "A small company with a giant heart. Their passion for literature is evident in everything they do.",
    avatar: "https://picsum.photos/seed/person3/100/100"
  }
];
