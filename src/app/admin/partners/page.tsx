'use client';

import { useState, useEffect } from 'react';
import { PartnerApplication } from '@/types/booking';
import api from '@/services/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, Search, CheckCircle, XCircle, Eye, Archive } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

export default function AdminPartnersPage() {
  const [applications, setApplications] = useState<PartnerApplication[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchApplications = async () => {
    setIsLoading(true);
    try {
      const { data } = await api.get('/admin/partners');
      setApplications(data.data);
    } catch (error) {
      console.error('Failed to fetch partner applications', error);
      toast.error('Failed to load partner applications');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    try {
      await api.patch(`/admin/partners/${id}/status`, { status });
      toast.success(`Application marked as ${status}`);
      fetchApplications();
    } catch (error) {
      toast.error('Failed to update application status');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-amber-500/20 text-amber-400';
      case 'approved': return 'bg-green-500/20 text-green-400';
      case 'rejected': return 'bg-red-500/20 text-red-400';
      case 'archived': return 'bg-gray-500/20 text-gray-400';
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

  const filteredApplications = applications.filter(a => 
    a.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    a.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.propertyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 text-white">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-white mb-2">Partner Applications</h1>
          <p className="text-white/50">Review and manage property owner partnership requests.</p>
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
                <TableHead className="text-white/70">Applicant</TableHead>
                <TableHead className="text-white/70">Property Details</TableHead>
                <TableHead className="text-white/70">Expected Price</TableHead>
                <TableHead className="text-white/70">Date</TableHead>
                <TableHead className="text-white/70">Status</TableHead>
                <TableHead className="text-right text-white/70">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(5).fill(0).map((_, i) => (
                  <TableRow key={i} className="border-white/10">
                    <TableCell><div className="h-10 w-48 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-10 w-48 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-4 w-20 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-4 w-24 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-6 w-20 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-8 w-8 bg-white/5 rounded ml-auto animate-pulse"></div></TableCell>
                  </TableRow>
                ))
              ) : filteredApplications.length > 0 ? (
                filteredApplications.map((app) => (
                  <TableRow key={app._id} className="border-white/10 hover:bg-white/5">
                    <TableCell>
                      <div>
                        <p className="font-medium text-white/90">{app.ownerName}</p>
                        <p className="text-xs text-white/50">{app.email}</p>
                        <p className="text-xs text-white/50">{app.phone}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-white/90">{app.propertyName}</p>
                        <p className="text-xs text-white/50">{app.city}, {app.state}</p>
                        <p className="text-xs text-white/50">{app.propertyType} • {app.bedrooms} Beds</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-white/70">
                      {formatCurrency(app.pricePerNight)}<span className="text-xs text-white/40">/night</span>
                    </TableCell>
                    <TableCell className="text-white/70 text-sm">
                      {formatDate(app.createdAt)}
                    </TableCell>
                    <TableCell>
                      <Badge className={`uppercase text-[10px] tracking-wider border-none ${getStatusColor(app.status)}`}>
                        {app.status}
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
                          <DropdownMenuLabel>Manage Request</DropdownMenuLabel>
                          <DropdownMenuSeparator className="bg-white/10" />
                          
                          <DropdownMenuItem className="hover:bg-white/10 focus:bg-white/10 cursor-pointer">
                            <Eye className="mr-2 h-4 w-4 text-white/70" /> View Details
                          </DropdownMenuItem>
                          
                          {app.status === 'pending' && (
                            <>
                              <DropdownMenuItem 
                                className="hover:bg-white/10 focus:bg-white/10 cursor-pointer"
                                onClick={() => updateStatus(app._id, 'approved')}
                              >
                                <CheckCircle className="mr-2 h-4 w-4 text-green-400" /> Approve
                              </DropdownMenuItem>
                              
                              <DropdownMenuItem 
                                className="hover:bg-red-400/10 focus:bg-red-400/10 cursor-pointer text-red-400"
                                onClick={() => updateStatus(app._id, 'rejected')}
                              >
                                <XCircle className="mr-2 h-4 w-4" /> Reject
                              </DropdownMenuItem>
                            </>
                          )}

                          {app.status !== 'archived' && (
                            <DropdownMenuItem 
                              className="hover:bg-white/10 focus:bg-white/10 cursor-pointer"
                              onClick={() => updateStatus(app._id, 'archived')}
                            >
                              <Archive className="mr-2 h-4 w-4 text-white/50" /> Archive
                            </DropdownMenuItem>
                          )}
                          
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-white/50">
                    No partner applications found.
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
