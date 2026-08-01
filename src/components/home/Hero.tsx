'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Calendar, Users, ChevronDown, Plus, Minus, Globe, Home as HomeIcon, Compass, Bell } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { popularDestinations } from '@/constants/locations';
import { cn } from '@/lib/utils';

export default function Hero() {
  const router = useRouter();
  const parallaxRef = useRef<HTMLDivElement>(null);

  // Search States
  const [activeCategory, setActiveCategory] = useState<'all' | 'homes' | 'experiences' | 'services'>('all');
  const [selectedWhere, setSelectedWhere] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);

  // Popover open states
  const [whereOpen, setWhereOpen] = useState(false);
  const [whenOpen, setWhenOpen] = useState(false);
  const [whoOpen, setWhoOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.scrollY;
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.35}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalGuests = adults + children;

  const handleSearch = () => {
    const query = new URLSearchParams();
    if (selectedWhere) query.set('location', selectedWhere);
    if (checkInDate) query.set('checkIn', checkInDate);
    if (checkOutDate) query.set('checkOut', checkOutDate);
    if (totalGuests > 0) query.set('guests', totalGuests.toString());
    if (activeCategory !== 'all') query.set('category', activeCategory);

    router.push(`/properties?${query.toString()}`);
  };

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  const categories = [
    { id: 'all', label: 'All', icon: Globe, emoji: '🌐' },
    { id: 'homes', label: 'Homes', icon: HomeIcon, emoji: '🏡' },
    { id: 'experiences', label: 'Experiences', icon: Compass, emoji: '🎈' },
    { id: 'services', label: 'Services', icon: Bell, emoji: '🛎️' },
  ] as const;

  return (
    <section className="relative h-screen min-h-[750px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0" ref={parallaxRef} style={{ top: '-10%', height: '120%' }}>
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920"
          alt="Luxury Property Background"
          fill
          priority
          className="object-cover object-center scale-105 transition-transform duration-1000"
          sizes="100vw"
        />
        {/* Dark luxury gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/85 z-10" />
      </div>

      {/* Hero Central Content Container */}
      <div className="w-full max-w-5xl relative z-20 mx-auto px-4 text-center mt-12 sm:mt-16 flex flex-col items-center">
        {/* Header Tagline */}
        <span className="inline-block text-gold-500 font-semibold tracking-[0.35em] uppercase text-xs sm:text-sm mb-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
          Welcome to
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-playfair font-bold text-white mb-4 opacity-0 animate-fade-in-up tracking-tight drop-shadow-md" style={{ animationDelay: '0.25s', animationFillMode: 'forwards' }}>
          Lunara Studio
        </h1>
        <p className="text-white/85 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 font-light opacity-0 animate-fade-in-up text-balance" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
          Experience India's most extraordinary luxury properties. Curated for the discerning traveler.
        </p>

        {/* Categories Bar & Partner Link (Matching User Reference Image) */}
        <div className="w-full max-w-3xl mb-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.55s', animationFillMode: 'forwards' }}>
          <div className="flex items-center justify-between sm:justify-center relative px-2 py-1">
            {/* Category Tabs */}
            <div className="flex items-center justify-center gap-4 sm:gap-8 mx-auto">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={cn(
                      "flex items-center gap-2 pb-2 px-1 text-sm font-medium transition-all relative group cursor-pointer",
                      isActive ? "text-white font-semibold" : "text-white/70 hover:text-white"
                    )}
                  >
                    <span className="text-lg sm:text-xl transition-transform group-hover:scale-110 duration-200">
                      {cat.emoji}
                    </span>
                    <span className="text-sm sm:text-base tracking-wide">{cat.label}</span>
                    {/* Active Underline Indicator */}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white sm:bg-gold-500 rounded-full shadow-[0_0_10px_rgba(234,179,8,0.8)] transition-all duration-300" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* "Become a host / Partner" link optional right side */}
            <Link
              href="/partner"
              className="hidden lg:inline-flex items-center text-xs text-white/80 hover:text-gold-400 font-medium transition-colors absolute right-0 bottom-3 gap-1 hover:underline"
            >
              Partner with us
            </Link>
          </div>
        </div>

        {/* Capsule Floating Search Bar (Exact Layout matching the screenshot) */}
        <div className="w-full max-w-4xl opacity-0 animate-fade-in-up" style={{ animationDelay: '0.7s', animationFillMode: 'forwards' }}>
          <div className="bg-white/95 backdrop-blur-md text-neutral-900 rounded-full p-2 sm:p-2.5 shadow-2xl shadow-black/50 border border-white/40 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-1 md:gap-0 transition-all duration-300">

            {/* Section 1: Where */}
            <Popover open={whereOpen} onOpenChange={setWhereOpen}>
              <PopoverTrigger className="flex-1 text-left px-5 py-2.5 sm:py-3 rounded-full hover:bg-neutral-100/80 transition-all cursor-pointer group outline-none">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-900">Where</span>
                <span className="block text-sm text-neutral-500 truncate font-normal group-hover:text-neutral-900">
                  {selectedWhere || 'Search destinations'}
                </span>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-4 bg-white/95 backdrop-blur-xl border border-neutral-200 text-neutral-900 shadow-2xl rounded-2xl">
                <div className="mb-2 pb-2 border-b border-neutral-100 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Popular Destinations</span>
                  {selectedWhere && (
                    <button
                      onClick={() => setSelectedWhere('')}
                      className="text-xs text-gold-600 hover:underline font-medium"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-1 max-h-60 overflow-y-auto pr-1">
                  {popularDestinations.map((dest) => (
                    <button
                      key={dest.name}
                      onClick={() => {
                        setSelectedWhere(dest.name);
                        setWhereOpen(false);
                      }}
                      className={cn(
                        "flex items-center gap-3 p-2.5 rounded-xl text-left transition-colors hover:bg-neutral-100",
                        selectedWhere === dest.name && "bg-neutral-100 font-semibold text-gold-600"
                      )}
                    >
                      <div className="w-8 h-8 rounded-lg overflow-hidden relative shrink-0">
                        <Image src={dest.image} alt={dest.name} fill className="object-cover" />
                      </div>
                      <div>
                        <span className="block text-sm font-medium">{dest.name}</span>
                        <span className="block text-xs text-neutral-500">{dest.propertyCount} properties</span>
                      </div>
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>

            {/* Vertical Divider 1 */}
            <div className="hidden md:block w-px h-8 bg-neutral-200" />

            {/* Section 2: When */}
            <Popover open={whenOpen} onOpenChange={setWhenOpen}>
              <PopoverTrigger className="flex-1 text-left px-5 py-2.5 sm:py-3 rounded-full hover:bg-neutral-100/80 transition-all cursor-pointer group outline-none">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-900">When</span>
                <span className="block text-sm text-neutral-500 truncate font-normal group-hover:text-neutral-900">
                  {checkInDate && checkOutDate 
                    ? `${checkInDate} - ${checkOutDate}` 
                    : checkInDate 
                    ? `From ${checkInDate}` 
                    : 'Add dates'}
                </span>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-4 bg-white/95 backdrop-blur-xl border border-neutral-200 text-neutral-900 shadow-2xl rounded-2xl">
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1">Select Stay Dates</span>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-neutral-700">Check-in Date</label>
                    <input
                      type="date"
                      value={checkInDate}
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-neutral-700">Check-out Date</label>
                    <input
                      type="date"
                      value={checkOutDate}
                      onChange={(e) => setCheckOutDate(e.target.value)}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                  {(checkInDate || checkOutDate) && (
                    <button
                      onClick={() => {
                        setCheckInDate('');
                        setCheckOutDate('');
                      }}
                      className="text-xs text-gold-600 hover:underline font-medium text-right mt-1"
                    >
                      Clear dates
                    </button>
                  )}
                </div>
              </PopoverContent>
            </Popover>

            {/* Vertical Divider 2 */}
            <div className="hidden md:block w-px h-8 bg-neutral-200" />

            {/* Section 3: Who */}
            <Popover open={whoOpen} onOpenChange={setWhoOpen}>
              <PopoverTrigger className="flex-1 text-left px-5 py-2.5 sm:py-3 rounded-full hover:bg-neutral-100/80 transition-all cursor-pointer group outline-none">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-900">Who</span>
                <span className="block text-sm text-neutral-500 truncate font-normal group-hover:text-neutral-900">
                  {totalGuests > 0 ? `${totalGuests} guest${totalGuests > 1 ? 's' : ''}` : 'Add guests'}
                </span>
              </PopoverTrigger>
              <PopoverContent className="w-72 p-4 bg-white/95 backdrop-blur-xl border border-neutral-200 text-neutral-900 shadow-2xl rounded-2xl">
                <div className="flex flex-col gap-4">
                  {/* Adults */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="block text-sm font-semibold">Adults</span>
                      <span className="block text-xs text-neutral-500">Ages 13 or above</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setAdults(Math.max(1, adults - 1))}
                        disabled={adults <= 1}
                        className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center hover:border-neutral-900 disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-semibold w-4 text-center">{adults}</span>
                      <button
                        onClick={() => setAdults(adults + 1)}
                        className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center hover:border-neutral-900"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="flex items-center justify-between border-t border-neutral-100 pt-3">
                    <div>
                      <span className="block text-sm font-semibold">Children</span>
                      <span className="block text-xs text-neutral-500">Ages 2–12</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setChildren(Math.max(0, children - 1))}
                        disabled={children <= 0}
                        className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center hover:border-neutral-900 disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-semibold w-4 text-center">{children}</span>
                      <button
                        onClick={() => setChildren(children + 1)}
                        className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center hover:border-neutral-900"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            {/* Circular Search Action Button (Exact Rose/Red Pinkish accent from screenshot or Luxury Gold) */}
            <div className="p-1 shrink-0 flex items-center justify-end">
              <button
                onClick={handleSearch}
                aria-label="Search"
                className="w-12 h-12 rounded-full bg-[#e61e4e] hover:bg-[#d70466] text-white flex items-center justify-center transition-all duration-300 shadow-md hover:scale-105 active:scale-95 group cursor-pointer"
              >
                <Search size={20} className="stroke-[2.5] transition-transform group-hover:scale-110" />
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <button
        onClick={scrollToContent}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-white/50 hover:text-white transition-colors flex flex-col items-center gap-1.5 opacity-0 animate-fade-in-up"
        style={{ animationDelay: '0.9s', animationFillMode: 'forwards' }}
      >
        <span className="text-[10px] uppercase tracking-widest font-medium">Scroll</span>
        <ChevronDown size={20} className="animate-bounce" />
      </button>
    </section>
  );
}
