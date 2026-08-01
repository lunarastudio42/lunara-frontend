export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'user' | 'admin';
  avatar?: {
    url: string;
    publicId: string;
  };
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}
