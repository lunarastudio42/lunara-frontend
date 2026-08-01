'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import Link from 'next/link';
import { CalendarClock, Heart, Bell, Settings } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-playfair font-bold mb-2">Welcome back, {user?.name}</h1>
        <p className="text-muted-foreground">Manage your bookings, wishlist, and account settings from your personal dashboard.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
        <Link href="/dashboard/bookings" className="group">
          <Card className="hover:border-gold-500 transition-colors h-full">
            <CardHeader className="pb-2">
              <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center text-blue-500 mb-2 group-hover:scale-110 transition-transform">
                <CalendarClock size={20} />
              </div>
              <CardTitle>My Bookings</CardTitle>
              <CardDescription>View your past and upcoming stays</CardDescription>
            </CardHeader>
          </Card>
        </Link>
        
        <Link href="/dashboard/wishlist" className="group">
          <Card className="hover:border-gold-500 transition-colors h-full">
            <CardHeader className="pb-2">
              <div className="w-10 h-10 rounded-full bg-red-50 dark:bg-red-950/30 flex items-center justify-center text-red-500 mb-2 group-hover:scale-110 transition-transform">
                <Heart size={20} />
              </div>
              <CardTitle>Wishlist</CardTitle>
              <CardDescription>View your saved luxury properties</CardDescription>
            </CardHeader>
          </Card>
        </Link>
        
        <Link href="/dashboard/notifications" className="group">
          <Card className="hover:border-gold-500 transition-colors h-full">
            <CardHeader className="pb-2">
              <div className="w-10 h-10 rounded-full bg-amber-50 dark:bg-amber-950/30 flex items-center justify-center text-amber-500 mb-2 group-hover:scale-110 transition-transform">
                <Bell size={20} />
              </div>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Updates on your booking enquiries</CardDescription>
            </CardHeader>
          </Card>
        </Link>
        
        <Link href="/dashboard/profile" className="group">
          <Card className="hover:border-gold-500 transition-colors h-full">
            <CardHeader className="pb-2">
              <div className="w-10 h-10 rounded-full bg-green-50 dark:bg-green-950/30 flex items-center justify-center text-green-500 mb-2 group-hover:scale-110 transition-transform">
                <Settings size={20} />
              </div>
              <CardTitle>Profile Settings</CardTitle>
              <CardDescription>Manage your personal information</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>

      <div className="bg-card rounded-xl border border-border p-6 md:p-8">
        <h2 className="text-xl font-playfair font-semibold mb-6">Recent Activity</h2>
        <div className="text-center py-12 text-muted-foreground">
          <p>No recent activity to show.</p>
          <p className="text-sm mt-2">When you make a booking enquiry or save a property, it will appear here.</p>
        </div>
      </div>
    </div>
  );
}
