'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.scrollY;
        // Parallax effect on the background image
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.4}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative h-screen min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0" ref={parallaxRef} style={{ top: '-10%', height: '120%' }}>
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920"
          alt="Luxury Property Background"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80 z-10" />
      </div>

      {/* Content */}
      <div className="w-full max-w-7xl relative z-20 mx-auto px-4 text-center mt-20">
        <span className="inline-block text-gold-500 font-medium tracking-[0.3em] uppercase text-xs sm:text-sm mb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
          Welcome to
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-white mb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
          Lunara Studio
        </h1>
        <p className="text-white/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 opacity-0 animate-fade-in-up text-balance" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
          Experience India's most extraordinary luxury properties. Curated for the discerning traveler.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
          <Button asChild size="lg" className="w-full sm:w-auto bg-gold-500 hover:bg-gold-600 text-black text-base font-semibold px-8 h-14 rounded-full">
            <Link href="/properties">Explore Properties</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto text-white border-white/30 hover:bg-white/10 hover:text-white text-base font-semibold px-8 h-14 rounded-full bg-transparent">
            <Link href="/destinations">View Destinations</Link>
          </Button>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <button
        onClick={scrollToContent}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50 hover:text-white transition-colors flex flex-col items-center gap-2 opacity-0 animate-fade-in-up"
        style={{ animationDelay: '1s', animationFillMode: 'forwards' }}
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown size={24} className="animate-bounce" />
      </button>
    </section>
  );
}
