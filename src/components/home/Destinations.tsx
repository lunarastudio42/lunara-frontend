'use client';

import Link from 'next/link';
import Image from 'next/image';
import { popularDestinations } from '@/constants/locations';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Destinations() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm mb-3 block">
            Explore India
          </span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-6">
            Popular Destinations
          </h2>
          <p className="text-muted-foreground text-lg text-balance">
            From the sun-kissed beaches of Goa to the majestic palaces of Rajasthan, find your perfect luxury escape in India's most coveted locations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularDestinations.slice(0, 6).map((destination, index) => (
            <Link 
              key={destination.name} 
              href={`/properties?state=${destination.name}`}
              className={`group relative overflow-hidden rounded-2xl block ${
                index === 0 || index === 3 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="relative h-72 md:h-80 w-full">
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
                
                <div className="absolute bottom-0 left-0 w-full p-6 flex items-end justify-between">
                  <div>
                    <h3 className="text-white font-playfair text-2xl md:text-3xl font-semibold mb-1">
                      {destination.name}
                    </h3>
                    <p className="text-white/80 text-sm font-medium">
                      {destination.propertyCount} Properties
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white opacity-0 transform translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                    <ArrowRight size={18} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button asChild variant="outline" size="lg" className="rounded-full border-gold-500 text-gold-600 hover:bg-gold-500 hover:text-black">
            <Link href="/destinations">View All Destinations</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
