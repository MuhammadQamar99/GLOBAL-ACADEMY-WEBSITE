
export interface Course {
  id: string;
  title: string;
  category: string;
  description: string;
  instructor: string;
  duration: string;
  rating: number;
  image: string;
  price: number;
}

export interface Faculty {
  id: string;
  name: string;
  position: string;
  department: string;
  bio: string;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum NavSection {
  Home = 'home',
  About = 'about',
  Courses = 'courses',
  Admissions = 'admissions',
  Dashboard = 'dashboard',
  Contact = 'contact'
}
