export type Role = 'admin' | 'user';

export interface User {
  id?: string;
  username: string;
  email: string;
  password?: string;
  role?: Role;
}

export interface Product {
  id?: string;
  title: string;
  description?: string;
  createdAt?: string;
  price: number;
  availableInStock: number;
  imageLink?: string;
  genre?: string;
  platform?: string;
}
