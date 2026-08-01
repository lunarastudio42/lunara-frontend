'use client';

import { useState, useEffect } from 'react';
import { BookingEnquiry } from '@/types/booking';
import api from '@/services/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, Search, CheckCircle, Mail, XCircle, Clock } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<BookingEnquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchEnquiries = async () => {
    setIsLoading(true);
    try {
      const { data } = await api.get('/admin/bookings'); // Ensure this route returns all enquiries
      setEnquiries(data.data);
    } catch (error) {
      console.error('Failed to fetch enquiries', error);
      toast.error('Failed to load booking enquiries');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    try {
      await api.patch(`/admin/bookings/${id}/status`, { status });
      toast.success(`Enquiry marked as ${status}`);
      fetchEnquiries();
    } catch (error) {
      toast.error('Failed to update enquiry status');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-amber-500/20 text-amber-400';
      case 'approved': return 'bg-blue-500/20 text-blue-400';
      case 'contacted': return 'bg-purple-500/20 text-purple-400';
      case 'completed': return 'bg-green-500/20 text-green-400';
      case 'rejected':
      case 'cancelled': return 'bg-red-500/20 text-red-400';
      default: return 'bg-white/10 text-white/50';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const filteredEnquiries = enquiries.filter(e => 
    e.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.propertyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 text-white">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-white mb-2">Booking Enquiries</h1>
          <p className="text-white/50">Manage customer booking requests.</p>
        </div>
      </div>

      <div className="bg-[#141414] border border-white/10 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={16} />
            <Input 
              placeholder="Search by name, email or property..." 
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
                <TableHead className="text-white/70">Client</TableHead>
                <TableHead className="text-white/70">Property</TableHead>
                <TableHead className="text-white/70">Dates</TableHead>
                <TableHead className="text-white/70">Status</TableHead>
                <TableHead className="text-right text-white/70">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(5).fill(0).map((_, i) => (
                  <TableRow key={i} className="border-white/10">
                    <TableCell><div className="h-10 w-48 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-4 w-32 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-4 w-32 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-6 w-20 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-8 w-8 bg-white/5 rounded ml-auto animate-pulse"></div></TableCell>
                  </TableRow>
                ))
              ) : filteredEnquiries.length > 0 ? (
                filteredEnquiries.map((enquiry) => (
                  <TableRow key={enquiry._id} className="border-white/10 hover:bg-white/5">
                    <TableCell>
                      <div>
                        <p className="font-medium text-white/90">{enquiry.fullName}</p>
                        <p className="text-xs text-white/50">{enquiry.email}</p>
                        <p className="text-xs text-white/50">{enquiry.phone}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-white/90">{enquiry.propertyName}</p>
                        <p className="text-xs text-white/50 text-gold-400">{formatCurrency(enquiry.estimatedTotal)}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm text-white/90">{formatDate(enquiry.checkIn)} - {formatDate(enquiry.checkOut)}</p>
                        <p className="text-xs text-white/50">{enquiry.nights} Nights • {enquiry.adults} Adults, {enquiry.children} Children</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={`uppercase text-[10px] tracking-wider border-none ${getStatusColor(enquiry.status)}`}>
                        {enquiry.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 text-white/70 hover:text-white hover:bg-white/10">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-[#1a1a1a] border-white/10 text-white min-w-[160px]">
                          <DropdownMenuLabel>Update Status</DropdownMenuLabel>
                          <DropdownMenuSeparator className="bg-white/10" />
                          
                          <DropdownMenuItem 
                            className="hover:bg-white/10 focus:bg-white/10 cursor-pointer"
                            onClick={() => updateStatus(enquiry._id, 'approved')}
                          >
                            <CheckCircle className="mr-2 h-4 w-4 text-blue-400" /> Approve
                          </DropdownMenuItem>
                          
                          <DropdownMenuItem 
                            className="hover:bg-white/10 focus:bg-white/10 cursor-pointer"
                            onClick={() => updateStatus(enquiry._id, 'contacted')}
                          >
                            <Mail className="mr-2 h-4 w-4 text-purple-400" /> Mark Contacted
                          </DropdownMenuItem>
                          
                          <DropdownMenuItem 
                            className="hover:bg-white/10 focus:bg-white/10 cursor-pointer"
                            onClick={() => updateStatus(enquiry._id, 'completed')}
                          >
                            <CheckCircle className="mr-2 h-4 w-4 text-green-400" /> Mark Completed
                          </DropdownMenuItem>
                          
                          <DropdownMenuSeparator className="bg-white/10" />
                          
                          <DropdownMenuItem 
                            className="hover:bg-red-400/10 focus:bg-red-400/10 cursor-pointer text-red-400"
                            onClick={() => updateStatus(enquiry._id, 'rejected')}
                          >
                            <XCircle className="mr-2 h-4 w-4" /> Reject
                          </DropdownMenuItem>
                          
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-white/50">
                    No enquiries found.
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
