'use client';

import { useState, useEffect } from 'react';
import { Property } from '@/types/property';
import api from '@/services/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, Plus, Search, Edit, Trash2, Eye, EyeOff, CheckCircle } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchProperties = async () => {
    setIsLoading(true);
    try {
      const { data } = await api.get('/properties?limit=100'); // Fetch more for admin list
      setProperties(data.data.properties);
    } catch (error) {
      console.error('Failed to fetch properties', error);
      toast.error('Failed to load properties');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleTogglePublish = async (id: string, currentStatus: boolean) => {
    try {
      await api.patch(`/admin/properties/${id}`, { isPublished: !currentStatus });
      toast.success(`Property ${currentStatus ? 'unpublished' : 'published'} successfully`);
      fetchProperties();
    } catch (error) {
      toast.error('Failed to update property status');
    }
  };

  const handleToggleFeature = async (id: string, currentStatus: boolean) => {
    try {
      await api.patch(`/admin/properties/${id}`, { isFeatured: !currentStatus });
      toast.success(`Property feature status updated`);
      fetchProperties();
    } catch (error) {
      toast.error('Failed to update property feature status');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this property? This action cannot be undone.')) {
      try {
        await api.delete(`/admin/properties/${id}`);
        toast.success('Property deleted successfully');
        fetchProperties();
      } catch (error) {
        toast.error('Failed to delete property');
      }
    }
  };

  const filteredProperties = properties.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 text-white">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-white mb-2">Properties</h1>
          <p className="text-white/50">Manage your luxury property listings.</p>
        </div>
        <Button className="bg-gold-500 hover:bg-gold-600 text-black font-semibold gap-2">
          <Plus size={16} />
          Add Property
        </Button>
      </div>

      <div className="bg-[#141414] border border-white/10 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={16} />
            <Input 
              placeholder="Search properties..." 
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
                <TableHead className="text-white/70">Property</TableHead>
                <TableHead className="text-white/70">Location</TableHead>
                <TableHead className="text-white/70">Price</TableHead>
                <TableHead className="text-white/70">Status</TableHead>
                <TableHead className="text-white/70">Featured</TableHead>
                <TableHead className="text-right text-white/70">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(5).fill(0).map((_, i) => (
                  <TableRow key={i} className="border-white/10">
                    <TableCell><div className="h-10 w-48 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-4 w-24 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-4 w-20 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-6 w-16 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-6 w-16 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-8 w-8 bg-white/5 rounded ml-auto animate-pulse"></div></TableCell>
                  </TableRow>
                ))
              ) : filteredProperties.length > 0 ? (
                filteredProperties.map((property) => (
                  <TableRow key={property._id} className="border-white/10 hover:bg-white/5">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded overflow-hidden shrink-0 bg-white/10">
                          {property.coverImage?.url && (
                            <img src={property.coverImage.url} alt={property.title} className="w-full h-full object-cover" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-white/90 line-clamp-1">{property.title}</p>
                          <p className="text-xs text-white/50">{property.category}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-white/70">
                      {property.city}, {property.state}
                    </TableCell>
                    <TableCell className="text-white/70">
                      {formatCurrency(property.price)}
                    </TableCell>
                    <TableCell>
                      <Badge variant={property.isPublished ? "default" : "secondary"} className={property.isPublished ? "bg-green-500/20 text-green-400 border-none" : "bg-white/10 text-white/50 border-none"}>
                        {property.isPublished ? "Published" : "Draft"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {property.isFeatured ? (
                        <CheckCircle size={18} className="text-gold-500" />
                      ) : (
                        <span className="text-white/20">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 text-white/70 hover:text-white hover:bg-white/10">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-[#1a1a1a] border-white/10 text-white">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator className="bg-white/10" />
                          <DropdownMenuItem className="hover:bg-white/10 focus:bg-white/10 cursor-pointer">
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Property
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="hover:bg-white/10 focus:bg-white/10 cursor-pointer"
                            onClick={() => handleTogglePublish(property._id, property.isPublished)}
                          >
                            {property.isPublished ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
                            {property.isPublished ? "Unpublish" : "Publish"}
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="hover:bg-white/10 focus:bg-white/10 cursor-pointer"
                            onClick={() => handleToggleFeature(property._id, property.isFeatured)}
                          >
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Toggle Feature
                          </DropdownMenuItem>
                          <DropdownMenuSeparator className="bg-white/10" />
                          <DropdownMenuItem 
                            className="text-red-400 hover:bg-red-400/10 focus:bg-red-400/10 cursor-pointer"
                            onClick={() => handleDelete(property._id)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-white/50">
                    No properties found.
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
