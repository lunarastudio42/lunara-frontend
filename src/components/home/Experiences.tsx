'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const experiences = [
  {
    title: 'Heritage Royalty',
    description: 'Step back in time and live like royalty in our meticulously restored 200-year-old palaces and havelis across Rajasthan.',
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800', // Note: Using a nice architectural/heritage vibe image
    link: '/properties?category=Heritage Home',
  },
  {
    title: 'Wellness Retreats',
    description: 'Rejuvenate your mind, body, and soul at our exclusive Ayurvedic spa resorts nestled in the serene landscapes of Kerala.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800',
    link: '/properties?category=Resort',
  },
  {
    title: 'Coastal Escapes',
    description: 'Wake up to the sound of crashing waves in our breathtaking beachfront villas with private infinity pools in Goa and Andaman.',
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800',
    link: '/properties?category=Villa',
  },
];

export default function Experiences() {
  return (
    <section className="py-20 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm mb-3 block">
            Curated For You
          </span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-white">
            Exclusive Experiences
          </h2>
          <p className="text-primary-foreground/70 text-lg text-balance">
            Beyond just a place to stay, Lunara Studio offers carefully crafted experiences that immerse you in the authentic culture, wellness, and luxury of India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12">
          {experiences.map((exp, index) => (
            <div key={index} className="group flex flex-col">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full mb-8">
                <Image
                  src={exp.image}
                  alt={exp.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/20 transition-opacity duration-300 group-hover:bg-transparent" />
              </div>
              
              <div className="text-center px-4">
                <h3 className="font-playfair text-2xl font-semibold mb-4 text-gold-500">
                  {exp.title}
                </h3>
                <p className="text-primary-foreground/70 mb-6 line-clamp-3">
                  {exp.description}
                </p>
                <Link 
                  href={exp.link}
                  className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-white hover:text-gold-500 transition-colors"
                >
                  Explore <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
