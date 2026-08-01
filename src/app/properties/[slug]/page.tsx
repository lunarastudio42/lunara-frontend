'use client';

import { useState, useEffect, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Users, BedDouble, Bath, ChevronLeft, Share, Heart, Check, Ruler } from 'lucide-react';
import { Property } from '@/types/property';
import api from '@/services/api';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import BookingEnquiryForm from '@/components/properties/BookingEnquiryForm';
import { amenitiesList } from '@/constants/amenities';
import { Skeleton } from '@/components/ui/skeleton';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { toggleWishlistItem } from '@/redux/slices/wishlistSlice';
import { toast } from 'sonner';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export default function PropertyDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [property, setProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.itemIds);
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const isWishlisted = property ? wishlistItems.includes(property._id) : false;

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const { data } = await api.get(`/properties/slug/${slug}`);
        if (!data.data) {
          setError(true);
        } else {
          setProperty(data.data);
        }
      } catch (err) {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchProperty();
  }, [slug]);

  const handleWishlistToggle = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to add properties to your wishlist');
      return;
    }

    if (!property) return;
    
    // Optimistic UI update
    dispatch(toggleWishlistItem(property._id));
    
    try {
      await api.post(`/users/wishlist/${property._id}`);
    } catch (error: any) {
      // Revert on failure
      dispatch(toggleWishlistItem(property._id));
      console.error('Failed to update wishlist', error);
      toast.error(error.response?.data?.message || 'Failed to update wishlist. Please try again.');
    }
  };

  if (isLoading) {
    return (
      <div className="pt-24 pb-16 min-h-screen container mx-auto px-4 space-y-8">
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-[50vh] w-full rounded-2xl" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-40 w-full" />
          </div>
          <div className="lg:col-span-1">
            <Skeleton className="h-[400px] w-full rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return notFound();
  }

  const allImages = [property.coverImage, ...(property.images || [])].filter(Boolean);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Breadcrumb & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <Link href="/properties" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            <ChevronLeft size={16} className="mr-1" /> Back to properties
          </Link>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="rounded-full gap-2">
              <Share size={16} />
              Share
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className={`rounded-full gap-2 ${isWishlisted ? 'border-red-200 bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-950/30' : ''}`}
              onClick={handleWishlistToggle}
            >
              <Heart size={16} className={isWishlisted ? "fill-red-500 text-red-500" : ""} />
              {isWishlisted ? 'Saved' : 'Save'}
            </Button>
          </div>
        </div>

        {/* Title & Location */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {property.isFeatured && (
              <Badge className="bg-gold-500 text-black hover:bg-gold-600 font-medium">Featured</Badge>
            )}
            <Badge variant="secondary" className="font-medium">{property.category}</Badge>
          </div>
          <h1 className="text-3xl md:text-5xl font-playfair font-bold mb-4">
            {property.title}
          </h1>
          <div className="flex items-center text-muted-foreground">
            <MapPin size={18} className="text-gold-500 mr-2" />
            <span>{property.address}, {property.city}, {property.state}</span>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="mb-12 rounded-2xl overflow-hidden group">
          <Carousel className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {allImages.map((image, index) => (
                <CarouselItem key={image.publicId || index}>
                  <div className="relative aspect-[16/9] md:aspect-[21/9] w-full">
                    <Image
                      src={image.url}
                      alt={`${property.title} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                      priority={index === 0}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="absolute bottom-6 right-16 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <CarouselPrevious className="static translate-y-0" />
              <CarouselNext className="static translate-y-0" />
            </div>
          </Carousel>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 py-6 border-y border-border">
              <div className="flex items-center gap-3">
                <Users className="text-gold-500" size={24} />
                <div>
                  <p className="text-sm text-muted-foreground">Guests</p>
                  <p className="font-medium">Up to {property.maxGuests}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <BedDouble className="text-gold-500" size={24} />
                <div>
                  <p className="text-sm text-muted-foreground">Bedrooms</p>
                  <p className="font-medium">{property.bedrooms}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Bath className="text-gold-500" size={24} />
                <div>
                  <p className="text-sm text-muted-foreground">Bathrooms</p>
                  <p className="font-medium">{property.bathrooms}</p>
                </div>
              </div>
              {property.area && (
                <div className="flex items-center gap-3">
                  <Ruler className="text-gold-500" size={24} />
                  <div>
                    <p className="text-sm text-muted-foreground">Area</p>
                    <p className="font-medium">{property.area} sq.ft</p>
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h2 className="font-playfair text-2xl font-bold mb-4">About this property</h2>
              <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground whitespace-pre-line">
                {property.description}
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="font-playfair text-2xl font-bold mb-6">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-6">
                {property.amenities.map(amenity => {
                  const amenityDetails = amenitiesList.find(a => a.label === amenity);
                  return (
                    <div key={amenity} className="flex items-center gap-3">
                      <Check size={18} className="text-gold-500 shrink-0" />
                      <span className="font-medium text-foreground/80">{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* House Rules */}
            <div>
              <h2 className="font-playfair text-2xl font-bold mb-4">House Rules & Policies</h2>
              <div className="bg-secondary/30 rounded-xl p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Check-in / Check-out</h4>
                    <p className="text-muted-foreground text-sm mb-1">Check-in: After {property.checkInTime}</p>
                    <p className="text-muted-foreground text-sm">Check-out: Before {property.checkOutTime}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Cancellation Policy</h4>
                    <p className="text-muted-foreground text-sm">{property.cancellationPolicy}</p>
                  </div>
                </div>
                
                {property.houseRules && property.houseRules.length > 0 && (
                  <div className="pt-4 border-t border-border">
                    <h4 className="font-semibold mb-3">Rules</h4>
                    <ul className="space-y-2">
                      {property.houseRules.map((rule, i) => (
                        <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                          <span className="text-gold-500 mt-0.5">•</span> {rule}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Location */}
            <div>
              <h2 className="font-playfair text-2xl font-bold mb-4">Location</h2>
              <p className="text-muted-foreground mb-6">{property.address}, {property.city}, {property.state}</p>
              
              {/* Fake Map representation since real Google Maps needs API key */}
              <div className="aspect-[21/9] w-full bg-muted rounded-xl flex items-center justify-center relative overflow-hidden">
                <Image 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200" 
                  alt="Map view" 
                  fill 
                  className="object-cover opacity-50 grayscale"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/40 backdrop-blur-sm">
                  <MapPin size={48} className="text-gold-500 mb-2 drop-shadow-md" />
                  <Button variant="secondary" className="mt-4 shadow-lg">View on Google Maps</Button>
                </div>
              </div>

              {property.nearbyAttractions && property.nearbyAttractions.length > 0 && (
                <div className="mt-8">
                  <h4 className="font-semibold mb-4">Nearby Attractions</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {property.nearbyAttractions.map((attr, i) => (
                      <div key={i} className="flex justify-between items-center pb-2 border-b border-border/50">
                        <span className="font-medium text-foreground/80">{attr.name}</span>
                        <span className="text-sm text-muted-foreground">{attr.distance}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <BookingEnquiryForm property={property} />
          </div>
        </div>
      </div>
    </div>
  );
}
