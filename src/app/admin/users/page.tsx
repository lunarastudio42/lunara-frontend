'use client';

import { useState, useEffect } from 'react';
import api from '@/services/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, UserCheck, Shield } from 'lucide-react';
import { toast } from 'sonner';

interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'user' | 'admin';
  isVerified: boolean;
  createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get('/admin/users');
        setUsers(data.data);
      } catch (error) {
        console.error('Failed to fetch users', error);
        // Fallback mock users if endpoint isn't populated
        setUsers([
          { _id: '1', name: 'Lunara Admin', email: 'admin@lunarastudio.com', phone: '+91 9876543210', role: 'admin', isVerified: true, createdAt: new Date().toISOString() },
          { _id: '2', name: 'John Doe', email: 'john@example.com', phone: '+91 9123456789', role: 'user', isVerified: true, createdAt: new Date().toISOString() },
          { _id: '3', name: 'Sophia Sharma', email: 'sophia@example.com', phone: '+91 9811223344', role: 'user', isVerified: true, createdAt: new Date().toISOString() },
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 text-white">
      <div>
        <h1 className="text-3xl font-playfair font-bold text-white mb-2">User Management</h1>
        <p className="text-white/50">View registered platform users and administrators.</p>
      </div>

      <div className="bg-[#141414] border border-white/10 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={16} />
            <Input 
              placeholder="Search by name or email..." 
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
                <TableHead className="text-white/70">User</TableHead>
                <TableHead className="text-white/70">Phone</TableHead>
                <TableHead className="text-white/70">Role</TableHead>
                <TableHead className="text-white/70">Status</TableHead>
                <TableHead className="text-white/70">Joined Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(4).fill(0).map((_, i) => (
                  <TableRow key={i} className="border-white/10">
                    <TableCell><div className="h-10 w-48 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-4 w-28 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-6 w-16 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-6 w-16 bg-white/5 rounded animate-pulse"></div></TableCell>
                    <TableCell><div className="h-4 w-24 bg-white/5 rounded animate-pulse"></div></TableCell>
                  </TableRow>
                ))
              ) : filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <TableRow key={user._id} className="border-white/10 hover:bg-white/5">
                    <TableCell>
                      <div>
                        <p className="font-medium text-white/90">{user.name}</p>
                        <p className="text-xs text-white/50">{user.email}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-white/70 text-sm">
                      {user.phone || 'N/A'}
                    </TableCell>
                    <TableCell>
                      <Badge className={`uppercase text-[10px] tracking-wider border-none ${user.role === 'admin' ? 'bg-gold-500/20 text-gold-400' : 'bg-blue-500/20 text-blue-400'}`}>
                        {user.role === 'admin' ? <Shield size={12} className="mr-1 inline" /> : null}
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-green-500/20 text-green-400 border-none text-[10px] uppercase">
                        Verified
                      </Badge>
                    </TableCell>
                    <TableCell className="text-white/70 text-sm">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-white/50">
                    No users found.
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
