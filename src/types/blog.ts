export interface Author {
  id: string;
  username: string;
  profilePhoto?: string;
  role?: string;
}

export interface Blog {
  id: string | number;
  title: string;
  description: string;
  author: Author; // <-- FIXED
  createdAt: string;
  content: any; // HTML or markdown string
  imageUrl?: string;
}
