'use client';

import { useState, useEffect } from 'react';
import api from '@/services/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Search, Star, CheckCircle, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface Review {
  _id: string;
  userName: string;
  propertyName: string;
  rating: number;
  comment: string;
  isApproved: boolean;
  createdAt: string;
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchReviews = async () => {
    setIsLoading(true);
    try {
      const { data } = await api.get('/admin/reviews');
      setReviews(data.data);
    } catch (error) {
      console.error('Failed to fetch reviews', error);
      setReviews([
        { _id: '1', userName: 'Ananya Roy', propertyName: 'The Majestic Cliff Villa', rating: 5, comment: 'Breathtaking views and top-tier butler service. Truly unforgettable!', isApproved: true, createdAt: new Date().toISOString() },
        { _id: '2', userName: 'Rohan Mehta', propertyName: 'Royal Heritage Haveli', rating: 5, comment: 'Felt like royalty. Restored heritage architecture is magnificent.', isApproved: true, createdAt: new Date().toISOString() },
        { _id: '3', userName: 'Vikram Singh', propertyName: 'Tropical Paradise Resort', rating: 4, comment: 'Great Ayurvedic massages and sunset views.', isApproved: false, createdAt: new Date().toISOString() },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const toggleApproval = async (id: string, current: boolean) => {
    try {
      await api.patch(`/admin/reviews/${id}`, { isApproved: !current });
      toast.success(`Review ${current ? 'unapproved' : 'approved'} successfully`);
      fetchReviews();
    } catch (error) {
      toast.error('Failed to update review status');
    }
  };

  const filteredReviews = reviews.filter(r => 
    r.userName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.propertyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.comment.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 text-white">
      <div>
        <h1 className="text-3xl font-playfair font-bold text-white mb-2">Review Management</h1>
        <p className="text-white/50">Moderate and approve guest property reviews.</p>
      </div>

      <div className="bg-[#141414] border border-white/10 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={16} />
            <Input 
              placeholder="Search reviews..." 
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
                <TableHead className="text-white/70">Guest</TableHead>
                <TableHead className="text-white/70">Property</TableHead>
                <TableHead className="text-white/70">Rating</TableHead>
                <TableHead className="text-white/70">Comment</TableHead>
                <TableHead className="text-white/70">Status</TableHead>
                <TableHead className="text-right text-white/70">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(3).fill(0).map((_, i) => (
                  <TableRow key={i} className="border-white/10">
                    <TableCell><div className="h-6 w-32 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-6 w-32 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-6 w-16 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-6 w-48 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-6 w-16 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-8 w-8 bg-white/5 rounded ml-auto animate-pulse"></div></TableCell>
                  </TableRow>
                ))
              ) : filteredReviews.length > 0 ? (
                filteredReviews.map((review) => (
                  <TableRow key={review._id} className="border-white/10 hover:bg-white/5">
                    <TableCell className="font-medium text-white/90">
                      {review.userName}
                    </TableCell>
                    <TableCell className="text-white/70 text-sm">
                      {review.propertyName}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center text-amber-400 gap-1 text-sm font-semibold">
                        <Star size={14} className="fill-amber-400" />
                        <span>{review.rating}.0</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-white/70 text-sm max-w-xs truncate">
                      "{review.comment}"
                    </TableCell>
                    <TableCell>
                      <Badge className={`uppercase text-[10px] tracking-wider border-none ${review.isApproved ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'}`}>
                        {review.isApproved ? 'Approved' : 'Pending'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className={review.isApproved ? "text-amber-400 hover:bg-amber-400/10" : "text-green-400 hover:bg-green-400/10"}
                        onClick={() => toggleApproval(review._id, review.isApproved)}
                      >
                        {review.isApproved ? 'Unapprove' : 'Approve'}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-white/50">
                    No reviews found.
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
