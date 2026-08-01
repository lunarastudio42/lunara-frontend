import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] sm:h-[60vh] min-h-[350px] sm:min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1542314831-c53cd3816002?w=1920"
            alt="Luxury Hotel"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
            Our Story
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-playfair font-bold text-white mb-6">
            Redefining Luxury Hospitality in India
          </h1>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 md:py-32 container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-playfair font-bold mb-6">
              Our Philosophy
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed text-balance">
              At Lunara Studio, we believe that true luxury is not just about opulent surroundings, but about exclusive experiences, impeccable service, and a deep connection to the local culture. 
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed text-balance">
              Founded in 2024, our mission is to curate the most extraordinary properties across India—from the serene backwaters of Kerala to the majestic palaces of Rajasthan. Every property in our collection is handpicked and rigorously vetted to meet our uncompromising standards.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Handpicked Exclusive Properties',
                'Uncompromising Quality Standards',
                'Bespoke Personalized Experiences',
                '24/7 Dedicated Concierge Service'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                  <CheckCircle2 className="text-gold-500" size={20} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-square lg:aspect-auto lg:h-[600px] rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800"
              alt="Luxury Interior"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground text-center px-4">
        <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6 text-white">
          Experience the Extraordinary
        </h2>
        <p className="text-primary-foreground/70 text-lg mb-10 max-w-2xl mx-auto">
          Ready to embark on an unforgettable journey? Explore our collection of luxury properties and find your perfect escape.
        </p>
        <Button asChild size="lg" className="bg-gold-500 hover:bg-gold-600 text-black font-semibold rounded-full px-8">
          <Link href="/properties">Explore Collection</Link>
        </Button>
      </section>
    </div>
  );
}
