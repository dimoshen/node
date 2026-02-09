export interface Product {
  id: number,
  name: string,
  price: number,
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface Post {
  id: number,
  userId: number,
  title: string,
  content: string,
  createdAt: string;
  updatedAt: string;
}
