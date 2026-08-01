import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Luxury Services | Lunara Studio',
  description: 'Elevate your stay with our bespoke luxury services, including private chefs, chauffeurs, and personalized concierge.',
};

const fullServices = [
  {
    title: 'Private Chef & Dining',
    tagline: 'Culinary Excellence',
    description: 'Experience gourmet dining in the comfort of your luxury property. Our world-class private chefs cater to your specific dietary preferences, crafting personalized menus using locally sourced, premium ingredients.',
    image: 'https://images.unsplash.com/photo-1577106263724-2c8e03bfe9cf?w=1200',
    link: '/properties',
    highlights: ['Personalized Menus', 'Wine Pairing', 'Farm-to-Table Ingredients'],
  },
  {
    title: 'Personalized Concierge',
    tagline: 'At Your Service',
    description: 'Our dedicated concierge team is available 24/7 to ensure your stay is seamless. From securing reservations at exclusive restaurants to arranging private tours and VIP access.',
    image: 'https://images.unsplash.com/photo-1562790351-d273a961e0e9?w=1200',
    link: '/contact',
    highlights: ['24/7 Support', 'VIP Event Access', 'Custom Itineraries'],
  },
  {
    title: 'Luxury Chauffeur',
    tagline: 'Travel in Style',
    description: 'Explore your destination with our premium chauffeur services. Choose from our fleet of luxury vehicles for airport transfers, city tours, or day trips, driven by professional and discreet chauffeurs.',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0be2?w=1200',
    link: '/contact',
    highlights: ['Premium Fleet', 'Airport Transfers', 'Discreet Professionals'],
  },
  {
    title: 'In-Villa Spa & Wellness',
    tagline: 'Relaxation Brought to You',
    description: 'Transform your property into a private sanctuary. Our certified therapists provide a range of holistic treatments, massages, and wellness rituals without you ever having to leave your room.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200',
    link: '/contact',
    highlights: ['Certified Therapists', 'Holistic Treatments', 'Customized Wellness'],
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 pt-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 text-gold-500 text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles size={14} /> Premium Offerings
          </div>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-6">
            Bespoke Luxury Services
          </h1>
          <p className="text-muted-foreground text-lg text-balance">
            Elevate your stay with our curated selection of premium services designed to provide the ultimate comfort and convenience.
          </p>
        </div>

        {/* Service Cards */}
        <div className="space-y-16 max-w-6xl mx-auto">
          {fullServices.map((service, idx) => (
            <div 
              key={service.title}
              className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-12 items-center bg-card p-6 md:p-8 rounded-3xl border border-border/60 shadow-md`}
            >
              <div className="w-full lg:w-1/2 relative h-[350px] md:h-[400px] rounded-2xl overflow-hidden shrink-0">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="w-full lg:w-1/2 flex flex-col items-start">
                <span className="text-gold-500 font-medium text-sm tracking-widest uppercase mb-2">
                  {service.tagline}
                </span>
                <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">
                  {service.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="space-y-2 mb-8 w-full">
                  {service.highlights.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-foreground/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <Button asChild className="bg-gold-500 hover:bg-gold-600 text-black font-semibold">
                  <Link href={service.link} className="inline-flex items-center gap-2">
                    Enquire Now <ArrowRight size={16} />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
