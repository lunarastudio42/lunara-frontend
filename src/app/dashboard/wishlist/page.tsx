'use client';

import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { Property } from '@/types/property';
import api from '@/services/api';
import PropertyCard from '@/components/properties/PropertyCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Heart } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function WishlistPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const wishlistItems = useSelector((state: RootState) => state.wishlist.itemIds);

  useEffect(() => {
    const fetchWishlistProperties = async () => {
      setIsLoading(true);
      try {
        if (wishlistItems.length === 0) {
          setProperties([]);
          setIsLoading(false);
          return;
        }

        // Ideally the backend has an endpoint for this: GET /users/wishlist
        // Assuming we created this in Phase 1
        const { data } = await api.get('/users/wishlist');
        setProperties(data.data);
      } catch (error) {
        console.error('Failed to fetch wishlist', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchWishlistProperties();
  }, [wishlistItems.length]); // Re-fetch if length changes

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-playfair font-bold mb-2">My Wishlist</h1>
        <p className="text-muted-foreground">Properties you've saved for future stays.</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex flex-col space-y-3">
              <Skeleton className="h-[250px] w-full rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : properties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <div key={property._id} className="h-full">
              <PropertyCard property={property} />
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-card rounded-xl border border-border p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-red-950/30 flex items-center justify-center mx-auto mb-4 text-red-500">
            <Heart size={32} />
          </div>
          <h2 className="text-xl font-playfair font-semibold mb-2">Your wishlist is empty</h2>
          <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
            You haven't saved any properties yet. Start exploring our luxury collection and save your favorites.
          </p>
          <Button asChild className="bg-gold-500 hover:bg-gold-600 text-black">
            <Link href="/properties">Explore Properties</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
