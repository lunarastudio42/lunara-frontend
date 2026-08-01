import Image from 'next/image';
import Link from 'next/link';
import { popularDestinations } from '@/constants/locations';
import { ArrowRight, MapPin } from 'lucide-react';

export const metadata = {
  title: 'Luxury Destinations | Lunara Studio',
  description: 'Explore breathtaking luxury destinations across India, from beach villas in Goa to heritage havelis in Rajasthan.',
};

export default function DestinationsPage() {
  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
          <span className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm mb-3 block">
            Subcontinent Escapes
          </span>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-6">
            Curated Luxury Destinations
          </h1>
          <p className="text-muted-foreground text-lg text-balance">
            Discover handpicked luxury properties across India's most coveted and picturesque landscapes.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularDestinations.map((dest) => (
            <Link
              key={dest.name}
              href={`/properties?state=${encodeURIComponent(dest.name)}`}
              className="group relative h-[400px] rounded-3xl overflow-hidden shadow-lg border border-border/50 block"
            >
              <Image
                src={dest.image}
                alt={dest.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 flex items-end justify-between">
                <div>
                  <div className="flex items-center gap-2 text-gold-400 text-sm font-medium mb-1">
                    <MapPin size={16} />
                    <span>{dest.propertyCount} Exclusive Properties</span>
                  </div>
                  <h3 className="font-playfair text-3xl font-bold text-white group-hover:text-gold-300 transition-colors">
                    {dest.name}
                  </h3>
                </div>

                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-gold-500 group-hover:text-black group-hover:border-gold-500 transition-all duration-300 transform group-hover:translate-x-1">
                  <ArrowRight size={20} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
