import { Property } from './property';
import { User } from './user';

export interface BookingEnquiry {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  specialRequests?: string;
  property: Property | string;
  propertyName: string;
  user?: User | string;
  status: 'pending' | 'approved' | 'rejected' | 'contacted' | 'completed' | 'cancelled';
  adminNotes?: string;
  nights: number;
  estimatedTotal: number;
  createdAt: string;
  updatedAt: string;
}

export interface PartnerApplication {
  _id: string;
  ownerName: string;
  email: string;
  phone: string;
  propertyName: string;
  propertyAddress: string;
  state: string;
  city: string;
  pincode?: string;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  pricePerNight: number;
  description: string;
  amenities: string[];
  googleMapsLink?: string;
  images: { url: string; publicId: string }[];
  additionalNotes?: string;
  status: 'pending' | 'approved' | 'rejected' | 'archived';
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}
