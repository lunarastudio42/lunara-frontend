'use client';

import { useState, useEffect } from 'react';
import { BookingEnquiry } from '@/types/booking';
import api from '@/services/api';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { CalendarClock, MapPin, Users, Info } from 'lucide-react';
import Link from 'next/link';
import { formatCurrency } from '@/lib/utils';
import { Property } from '@/types/property';

export default function BookingsPage() {
  const [bookings, setBookings] = useState<BookingEnquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await api.get('/bookings/my-enquiries');
        setBookings(data.data);
      } catch (error) {
        console.error('Failed to fetch bookings', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400';
      case 'approved': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'contacted': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'rejected':
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-playfair font-bold mb-2">My Bookings</h1>
        <p className="text-muted-foreground">View the status of your booking enquiries.</p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <Skeleton key={i} className="h-40 w-full rounded-xl" />
          ))}
        </div>
      ) : bookings.length > 0 ? (
        <div className="space-y-4">
          {bookings.map((booking) => {
            const property = booking.property as Property;
            return (
              <Card key={booking._id} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    {/* Property Image Thumbnail */}
                    <div className="w-full md:w-48 h-48 md:h-auto bg-muted relative">
                      {property?.coverImage?.url ? (
                        <img 
                          src={property.coverImage.url} 
                          alt={booking.propertyName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          <MapPin size={24} />
                        </div>
                      )}
                    </div>
                    
                    {/* Details */}
                    <div className="flex-1 p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-playfair font-semibold mb-1">
                            {booking.propertyName}
                          </h3>
                          <div className="text-sm text-muted-foreground">
                            Enquiry ID: #{booking._id.slice(-8).toUpperCase()}
                          </div>
                        </div>
                        <Badge className={`uppercase tracking-wider text-xs ${getStatusColor(booking.status)} border-none`}>
                          {booking.status}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Check-in</div>
                          <div className="font-medium text-sm">{formatDate(booking.checkIn)}</div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Check-out</div>
                          <div className="font-medium text-sm">{formatDate(booking.checkOut)}</div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Guests</div>
                          <div className="font-medium text-sm">{booking.adults} Adults, {booking.children} Children</div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Estimated Total</div>
                          <div className="font-medium text-sm text-gold-600 dark:text-gold-400">
                            {formatCurrency(booking.estimatedTotal)}
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-border flex items-center justify-between">
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Info size={14} className="mr-1" />
                          Requested on {formatDate(booking.createdAt)}
                        </div>
                        {property?.slug && (
                          <Link href={`/properties/${property.slug}`} className="text-sm text-gold-600 hover:text-gold-700 font-medium">
                            View Property &rarr;
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="bg-card rounded-xl border border-border p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center mx-auto mb-4 text-blue-500">
            <CalendarClock size={32} />
          </div>
          <h2 className="text-xl font-playfair font-semibold mb-2">No bookings yet</h2>
          <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
            You haven't made any booking enquiries. Find your perfect luxury stay today.
          </p>
          <Link href="/properties" className="inline-flex h-10 items-center justify-center rounded-md bg-gold-500 px-8 text-sm font-medium text-black hover:bg-gold-600">
            Explore Properties
          </Link>
        </div>
      )}
    </div>
  );
}
