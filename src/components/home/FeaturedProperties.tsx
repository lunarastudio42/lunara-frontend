'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Property } from '@/types/property';
import PropertyCard from '@/components/properties/PropertyCard';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

import api from '@/services/api';

export default function FeaturedProperties() {
  const [properties, setProperties] = useState<Partial<Property>[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/properties/featured');
        if (data?.data && data.data.length > 0) {
          setProperties(data.data);
        } else {
          setProperties(mockFeatured);
        }
      } catch (error) {
        console.error('Failed to fetch featured properties, using fallback', error);
        setProperties(mockFeatured);
      } finally {
        setIsLoading(false);
      }
    };

    const mockFeatured: Partial<Property>[] = [
      {
        _id: '1',
        title: 'The Majestic Cliff Villa',
        slug: 'the-majestic-cliff-villa',
        category: 'Villa',
        state: 'Goa',
        city: 'Panjim',
        price: 45000,
        bedrooms: 5,
        bathrooms: 6,
        maxGuests: 12,
        isFeatured: true,
        coverImage: { url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800', publicId: '1' }
      },
      {
        _id: '2',
        title: 'Royal Heritage Haveli',
        slug: 'royal-heritage-haveli',
        category: 'Heritage Home',
        state: 'Rajasthan',
        city: 'Jaipur',
        price: 35000,
        bedrooms: 8,
        bathrooms: 8,
        maxGuests: 16,
        isFeatured: true,
        coverImage: { url: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800', publicId: '2' }
      },
      {
        _id: '3',
        title: 'Tropical Paradise Resort',
        slug: 'tropical-paradise-resort',
        category: 'Resort',
        state: 'Kerala',
        city: 'Kovalam',
        price: 28000,
        bedrooms: 4,
        bathrooms: 4,
        maxGuests: 8,
        isFeatured: true,
        coverImage: { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800', publicId: '3' }
      },
      {
        _id: '4',
        title: 'The Glass Penthouse',
        slug: 'the-glass-penthouse',
        category: 'Penthouse',
        state: 'Maharashtra',
        city: 'Mumbai',
        price: 65000,
        bedrooms: 4,
        bathrooms: 5,
        maxGuests: 8,
        isFeatured: true,
        coverImage: { url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800', publicId: '4' }
      },
    ];

    fetchFeatured();
  }, []);

  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm mb-3 block">
              Handpicked Selection
            </span>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
              Featured Properties
            </h2>
            <p className="text-muted-foreground text-lg text-balance">
              Discover our most sought-after luxury homes, offering unparalleled comfort, stunning locations, and exceptional service.
            </p>
          </div>
          <Button asChild variant="outline" className="hidden md:flex shrink-0">
            <Link href="/properties">View All Properties</Link>
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[450px] bg-muted animate-pulse rounded-xl" />
            ))}
          </div>
        ) : (
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {properties.map((property) => (
                <CarouselItem key={property._id} className="pl-4 md:pl-6 md:basis-1/2 lg:basis-1/3">
                  <PropertyCard property={property} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex items-center justify-end gap-4 mt-8">
              <CarouselPrevious className="position-static transform-none" />
              <CarouselNext className="position-static transform-none" />
            </div>
          </Carousel>
        )}

        <Button asChild variant="outline" className="w-full mt-8 md:hidden">
          <Link href="/properties">View All Properties</Link>
        </Button>
      </div>
    </section>
  );
}
