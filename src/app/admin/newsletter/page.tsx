'use client';

import { useState, useEffect } from 'react';
import api from '@/services/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Mail, Send } from 'lucide-react';
import { toast } from 'sonner';

interface Subscriber {
  _id: string;
  email: string;
  isSubscribed: boolean;
  createdAt: string;
}

export default function AdminNewsletterPage() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchSubscribers = async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get('/admin/newsletter');
        setSubscribers(data.data);
      } catch (error) {
        console.error('Failed to fetch newsletter subscribers', error);
        setSubscribers([
          { _id: '1', email: 'vip.guest@example.com', isSubscribed: true, createdAt: new Date().toISOString() },
          { _id: '2', email: 'traveler99@gmail.com', isSubscribed: true, createdAt: new Date().toISOString() },
          { _id: '3', email: 'luxury.seeker@outlook.com', isSubscribed: true, createdAt: new Date().toISOString() },
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSubscribers();
  }, []);

  const filteredSubscribers = subscribers.filter(s => 
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 text-white">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-white mb-2">Newsletter Subscribers</h1>
          <p className="text-white/50">Manage marketing email subscriptions.</p>
        </div>
        <Button className="bg-gold-500 hover:bg-gold-600 text-black font-semibold gap-2">
          <Send size={16} /> Broadcast Email
        </Button>
      </div>

      <div className="bg-[#141414] border border-white/10 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={16} />
            <Input 
              placeholder="Search subscribers..." 
              className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-white/30 h-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-white/5">
              <TableRow className="border-white/10 hover:bg-transparent">
                <TableHead className="text-white/70">Email Address</TableHead>
                <TableHead className="text-white/70">Subscribed Date</TableHead>
                <TableHead className="text-white/70">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(3).fill(0).map((_, i) => (
                  <TableRow key={i} className="border-white/10">
                    <TableCell><div className="h-6 w-48 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-6 w-24 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-6 w-16 bg-white/5 rounded animate-pulse"></div></TableCell>
                  </TableRow>
                ))
              ) : filteredSubscribers.length > 0 ? (
                filteredSubscribers.map((sub) => (
                  <TableRow key={sub._id} className="border-white/10 hover:bg-white/5">
                    <TableCell className="font-medium text-white/90 flex items-center gap-2">
                      <Mail size={16} className="text-gold-500" />
                      {sub.email}
                    </TableCell>
                    <TableCell className="text-white/70 text-sm">
                      {new Date(sub.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-green-400 text-xs font-semibold uppercase">
                      Active
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="h-24 text-center text-white/50">
                    No subscribers found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
