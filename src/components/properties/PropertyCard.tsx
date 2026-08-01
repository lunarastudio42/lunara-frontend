'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart, MapPin, BedDouble, Bath, Users } from 'lucide-react';
import { Property } from '@/types/property';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { toggleWishlistItem } from '@/redux/slices/wishlistSlice';
import api from '@/services/api';

interface PropertyCardProps {
  property: Partial<Property>;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.itemIds);
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const isWishlisted = property._id ? wishlistItems.includes(property._id) : false;

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      toast.error('Please login to add properties to your wishlist');
      return;
    }

    if (!property._id) return;
    
    // Optimistic UI update
    dispatch(toggleWishlistItem(property._id));
    
    try {
      await api.post(`/users/wishlist/${property._id}`);
    } catch (error: any) {
      // Revert on failure
      dispatch(toggleWishlistItem(property._id));
      console.error('Failed to update wishlist', error);
      toast.error(error.response?.data?.message || 'Failed to update wishlist. Please try again.');
    }
  };

  return (
    <Link href={`/properties/${property.slug}`} className="group block h-full">
      <div className="bg-card rounded-xl overflow-hidden border border-border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full flex flex-col">
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={property.coverImage?.url || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800'}
            alt={property.title || 'Property'}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* Overlays */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {property.isFeatured && (
              <Badge className="bg-gold-500 text-black hover:bg-gold-600 font-medium">
                Featured
              </Badge>
            )}
            <Badge variant="secondary" className="bg-black/50 text-white backdrop-blur-md border-none font-medium">
              {property.category}
            </Badge>
          </div>

          <button
            onClick={handleWishlist}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-colors hover:bg-white hover:text-red-500 z-10"
          >
            <Heart size={20} className={isWishlisted ? "fill-red-500 text-red-500" : ""} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-grow">
          <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-2">
            <MapPin size={14} className="text-gold-500" />
            <span>{property.city}, {property.state}</span>
          </div>
          
          <h3 className="font-playfair text-xl font-semibold mb-3 line-clamp-1 group-hover:text-gold-500 transition-colors">
            {property.title}
          </h3>

          <div className="flex flex-wrap items-center justify-between gap-y-2 mb-4 py-4 border-y border-border/50 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5 min-w-0">
              <BedDouble size={16} className="shrink-0" />
              <span className="truncate">{property.bedrooms} Beds</span>
            </div>
            <div className="flex items-center gap-1.5 min-w-0 px-3 border-x border-border/50">
              <Bath size={16} className="shrink-0" />
              <span className="truncate">{property.bathrooms} Baths</span>
            </div>
            <div className="flex items-center gap-1.5 min-w-0">
              <Users size={16} className="shrink-0" />
              <span className="truncate">Up to {property.maxGuests}</span>
            </div>
          </div>

          <div className="mt-auto flex items-end justify-between">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">From</p>
              <p className="font-semibold text-lg">
                {property.price ? formatCurrency(property.price) : 'Contact'}
                <span className="text-sm font-normal text-muted-foreground"> / night</span>
              </p>
            </div>
            <Button variant="ghost" className="text-gold-500 hover:text-gold-600 hover:bg-gold-50 dark:hover:bg-gold-950 p-0 h-auto font-medium">
              View Details &rarr;
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}
