export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export interface User {
  username: string;
  email: string;
  password: string;
  role: Role;
}
