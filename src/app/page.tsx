'use client';

import { useState } from 'react';
import Hero from '@/components/home/Hero';
import FeaturedProperties from '@/components/home/FeaturedProperties';
import Destinations from '@/components/home/Destinations';
import Experiences from '@/components/home/Experiences';
import { Button } from '@/components/ui/button';
import api from '@/services/api';
import { toast } from 'sonner';

export default function Home() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      await api.post('/newsletter/subscribe', { email });
      toast.success('Subscribed successfully! Welcome to Lunara Studio.');
      setEmail('');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Subscription failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Hero />
      <FeaturedProperties />
      <Destinations />
      <Experiences />
      
      {/* Newsletter / CTA Section */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gold-50/30 dark:bg-gold-950/20" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <h2 className="font-playfair text-3xl md:text-5xl font-bold mb-6">
            Join the Lunara Studio Elite
          </h2>
          <p className="text-muted-foreground text-lg mb-10 text-balance">
            Subscribe to our newsletter and be the first to know about new luxury properties, exclusive experiences, and special offers.
          </p>
          
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row max-w-lg mx-auto gap-3">
            <input 
              type="email" 
              placeholder="Your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 h-14 px-6 rounded-full border border-border bg-background focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all"
              required
            />
            <Button 
              type="submit" 
              size="lg" 
              disabled={isSubmitting}
              className="h-14 rounded-full bg-gold-500 hover:bg-gold-600 text-black font-semibold px-8 shrink-0"
            >
              {isSubmitting ? 'Subscribing...' : 'Subscribe'}
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-4">
            By subscribing, you agree to our Privacy Policy and consent to receive updates from our company.
          </p>
        </div>
      </section>
    </>
  );
}
