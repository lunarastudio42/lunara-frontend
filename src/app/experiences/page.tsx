import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Exclusive Experiences | Lunara Studio',
  description: 'Curated luxury experiences across India - Heritage Royalty, Wellness Retreats, Coastal Escapes, and Culinary Journeys.',
};

const fullExperiences = [
  {
    title: 'Heritage Royalty',
    tagline: 'Live Like Kings & Queens',
    description: 'Step back in time and live like royalty in our meticulously restored 200-year-old palaces and havelis across Rajasthan. Experience authentic court music, private rooftop dining, and bespoke heritage tours.',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1200',
    link: '/properties?category=Heritage Home',
    highlights: ['200+ Year Old Forts', 'Personal Butler Service', 'Private Royal Court Tours'],
  },
  {
    title: 'Wellness & Ayurvedic Retreats',
    tagline: 'Rejuvenate Mind, Body & Soul',
    description: 'Rejuvenate your senses at our exclusive Ayurvedic spa resorts nestled in the serene backwaters of Kerala and coffee plantations of Coorg. Customized wellness consultations and organic plant-based gastronomy.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200',
    link: '/properties?category=Resort',
    highlights: ['Doctor-Guided Ayurveda', 'Daily Sunrise Yoga', 'Organic Farm-to-Table Cuisine'],
  },
  {
    title: 'Coastal & Island Escapes',
    tagline: 'Sun, Sand & Private Infinity Pools',
    description: 'Wake up to the sound of crashing waves in our breathtaking beachfront villas with private infinity pools in Goa and the Andaman Islands. Sunset yacht cruises and private beach BBQs included.',
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1200',
    link: '/properties?category=Villa',
    highlights: ['Private Beach Access', 'Sunset Yacht Charter', 'Private Chef on Demand'],
  },
  {
    title: 'Himalayan Eco Glamping',
    tagline: 'Unspoiled High-Altitude Wilderness',
    description: 'Nestled among deodar forests and snow-capped peaks in Manali and Shimla, experience luxury treehouses and heated glass domes offering starry night views without sacrificing comfort.',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200',
    link: '/properties?category=Treehouse',
    highlights: ['Stargazing Glass Domes', 'Private Outdoor Hot Tubs', 'Guided Nature Trails'],
  },
];

export default function ExperiencesPage() {
  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 pt-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 text-gold-500 text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles size={14} /> Tailored Hospitality
          </div>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-6">
            Bespoke Luxury Experiences
          </h1>
          <p className="text-muted-foreground text-lg text-balance">
            Beyond accommodations, Lunara Studio curates immersive cultural, wellness, and adventure journeys tailored to your desires.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-16 max-w-6xl mx-auto">
          {fullExperiences.map((exp, idx) => (
            <div 
              key={exp.title}
              className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-12 items-center bg-card p-6 md:p-8 rounded-3xl border border-border/60 shadow-md`}
            >
              <div className="w-full lg:w-1/2 relative h-[350px] md:h-[400px] rounded-2xl overflow-hidden shrink-0">
                <Image
                  src={exp.image}
                  alt={exp.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="w-full lg:w-1/2 flex flex-col items-start">
                <span className="text-gold-500 font-medium text-sm tracking-widest uppercase mb-2">
                  {exp.tagline}
                </span>
                <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">
                  {exp.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {exp.description}
                </p>

                <div className="space-y-2 mb-8 w-full">
                  {exp.highlights.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-foreground/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <Button asChild className="bg-gold-500 hover:bg-gold-600 text-black font-semibold">
                  <Link href={exp.link} className="inline-flex items-center gap-2">
                    View Experience Properties <ArrowRight size={16} />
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
