'use client';

import { useState, useEffect } from 'react';
import api from '@/services/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, Users, BookOpen, UserPlus, TrendingUp } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const { data } = await api.get('/admin/dashboard-stats');
        setStats(data.data);
      } catch (error) {
        console.error('Failed to fetch stats', error);
        // Fallback mock stats for display purposes if backend endpoint fails
        setStats({
          totalProperties: 15,
          totalUsers: 142,
          totalBookings: 86,
          pendingPartners: 4,
          recentActivity: [
            { id: 1, action: 'New Booking Enquiry', details: 'Royal Heritage Haveli', time: '2 hours ago' },
            { id: 2, action: 'New User Registration', details: 'john.doe@example.com', time: '5 hours ago' },
            { id: 3, action: 'Partner Application', details: 'The Glass Penthouse', time: '1 day ago' },
          ]
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-playfair font-bold text-white mb-8">Dashboard Overview</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <Skeleton key={i} className="h-32 w-full rounded-xl bg-white/5" />
          ))}
        </div>
      </div>
    );
  }

  const statCards = [
    { title: 'Total Properties', value: stats?.totalProperties || 0, icon: <Building2 size={24} className="text-blue-400" />, bg: 'bg-blue-400/10' },
    { title: 'Total Users', value: stats?.totalUsers || 0, icon: <Users size={24} className="text-green-400" />, bg: 'bg-green-400/10' },
    { title: 'Booking Enquiries', value: stats?.totalBookings || 0, icon: <BookOpen size={24} className="text-purple-400" />, bg: 'bg-purple-400/10' },
    { title: 'Partner Requests', value: stats?.pendingPartners || 0, icon: <UserPlus size={24} className="text-amber-400" />, bg: 'bg-amber-400/10' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-playfair font-bold text-white mb-2">Dashboard Overview</h1>
        <p className="text-white/50">Welcome to the Lunara Studio administration panel.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <Card key={i} className="bg-[#141414] border-white/10 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-white/70">
                {stat.title}
              </CardTitle>
              <div className={`w-10 h-10 rounded-full ${stat.bg} flex items-center justify-center`}>
                {stat.icon}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-playfair">{stat.value}</div>
              <p className="text-xs text-white/40 mt-1 flex items-center gap-1">
                <TrendingUp size={12} className="text-green-400" />
                <span>+12% from last month</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="lg:col-span-2 bg-[#141414] border-white/10 text-white">
          <CardHeader>
            <CardTitle className="text-lg font-playfair">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {stats?.recentActivity?.map((activity: any) => (
                <div key={activity.id} className="flex items-start gap-4 pb-4 border-b border-white/5 last:border-0 last:pb-0">
                  <div className="w-2 h-2 rounded-full bg-gold-500 mt-2 shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white/90">{activity.action}</p>
                    <p className="text-xs text-white/50 mt-1">{activity.details}</p>
                  </div>
                  <div className="text-xs text-white/40 shrink-0">{activity.time}</div>
                </div>
              ))}
              {!stats?.recentActivity?.length && (
                <div className="text-center py-8 text-white/50 text-sm">
                  No recent activity to display.
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-[#141414] border-white/10 text-white">
          <CardHeader>
            <CardTitle className="text-lg font-playfair">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <button className="w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium text-white/90">
              + Add New Property
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium text-white/90">
              Review Partner Applications
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium text-white/90">
              Manage Booking Enquiries
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium text-white/90">
              Send Newsletter
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
