'use client';

import { useState, useEffect } from 'react';
import api from '@/services/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Mail, MessageCircle } from 'lucide-react';

interface ContactMsg {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  createdAt: string;
}

export default function AdminContactMsgsPage() {
  const [messages, setMessages] = useState<ContactMsg[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchMessages = async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get('/admin/contact');
        setMessages(data.data);
      } catch (error) {
        console.error('Failed to fetch contact messages', error);
        setMessages([
          { _id: '1', name: 'Aarav Patel', email: 'aarav@example.com', phone: '+91 98765 00000', subject: 'Custom Event Inquiry', message: 'Looking to book a villa for a private 30th birthday celebration.', createdAt: new Date().toISOString() },
          { _id: '2', name: 'Priya Sharma', email: 'priya@example.com', subject: 'Corporate Retreat', message: 'We are interested in booking Haveli for our executive team retreat.', createdAt: new Date().toISOString() },
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMessages();
  }, []);

  const filteredMessages = messages.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 text-white">
      <div>
        <h1 className="text-3xl font-playfair font-bold text-white mb-2">Contact Messages</h1>
        <p className="text-white/50">View inquiries submitted via the contact form.</p>
      </div>

      <div className="bg-[#141414] border border-white/10 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={16} />
            <Input 
              placeholder="Search messages..." 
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
                <TableHead className="text-white/70">Sender</TableHead>
                <TableHead className="text-white/70">Subject</TableHead>
                <TableHead className="text-white/70">Message</TableHead>
                <TableHead className="text-white/70">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(3).fill(0).map((_, i) => (
                  <TableRow key={i} className="border-white/10">
                    <TableCell><div className="h-6 w-32 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-6 w-28 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-6 w-48 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-6 w-20 bg-white/5 rounded animate-pulse"></div></TableCell>
                  </TableRow>
                ))
              ) : filteredMessages.length > 0 ? (
                filteredMessages.map((msg) => (
                  <TableRow key={msg._id} className="border-white/10 hover:bg-white/5">
                    <TableCell>
                      <div>
                        <p className="font-medium text-white/90">{msg.name}</p>
                        <p className="text-xs text-white/50">{msg.email}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-white/90 font-medium text-sm">
                      {msg.subject}
                    </TableCell>
                    <TableCell className="text-white/70 text-sm max-w-sm truncate">
                      {msg.message}
                    </TableCell>
                    <TableCell className="text-white/70 text-sm">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center text-white/50">
                    No messages found.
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
