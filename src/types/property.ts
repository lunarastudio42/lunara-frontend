export interface Image {
  url: string;
  publicId: string;
  order?: number;
  caption?: string;
  _id?: string;
}

export interface NearbyAttraction {
  name: string;
  distance: string;
  _id?: string;
}

export interface Property {
  _id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  state: string;
  city: string;
  address: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
  googleMapsLink?: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  area?: number;
  amenities: string[];
  houseRules: string[];
  cancellationPolicy: string;
  checkInTime: string;
  checkOutTime: string;
  nearbyAttractions: NearbyAttraction[];
  coverImage: Image;
  images: Image[];
  isPublished: boolean;
  isArchived: boolean;
  isFeatured: boolean;
  metaTitle?: string;
  metaDescription?: string;
  viewCount: number;
  averageRating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}
