'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/redux/store';
import { logout } from '@/redux/slices/authSlice';
import api from '@/services/api';
import { adminNav } from '@/constants/navigation';
import { Button } from '@/components/ui/button';
import { LogOut, Menu, X, LayoutDashboard, Home, BookOpen, Users, MessageSquare, Mail, MessageCircle, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace(`/login?returnUrl=${pathname}`);
    } else if (user?.role !== 'admin') {
      router.replace('/');
      toast.error('Unauthorized access. Admin privileges required.');
    } else {
      setIsChecking(false);
    }
  }, [isAuthenticated, user, router, pathname]);

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout error', error);
    } finally {
      dispatch(logout());
      toast.success('Logged out successfully');
      router.push('/');
    }
  };

  const getIcon = (title: string) => {
    switch (title) {
      case 'Dashboard': return <LayoutDashboard size={20} />;
      case 'Properties': return <Building2 size={20} />;
      case 'Enquiries': return <BookOpen size={20} />;
      case 'Partners': return <Users size={20} />;
      case 'Users': return <Users size={20} />;
      case 'Reviews': return <MessageSquare size={20} />;
      case 'Newsletter': return <Mail size={20} />;
      case 'Contact Msgs': return <MessageCircle size={20} />;
      default: return <Home size={20} />;
    }
  };

  if (isChecking) {
    return <div className="min-h-screen pt-24 pb-16 flex items-center justify-center"><div className="w-8 h-8 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white flex pt-20">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-40 md:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed md:sticky top-20 left-0 z-50 h-[calc(100vh-80px)] w-64 bg-[#141414] border-r border-white/10 flex flex-col transition-transform duration-300 md:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-4 border-b border-white/10 flex items-center justify-between md:justify-center">
          <div className="text-center md:text-left">
            <h2 className="font-playfair text-xl font-bold text-gold-500">Admin Portal</h2>
            <p className="text-xs text-white/50 uppercase tracking-widest">{user?.name}</p>
          </div>
          <Button variant="ghost" size="icon" className="md:hidden text-white" onClick={() => setIsSidebarOpen(false)}>
            <X size={20} />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
          <nav className="flex flex-col gap-1 px-3">
            {adminNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive 
                      ? "bg-gold-500 text-black shadow-[0_0_15px_rgba(198,169,107,0.3)]" 
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {getIcon(item.title)}
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-400/10 transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col">
        {/* Mobile Header Toggle */}
        <div className="md:hidden p-4 border-b border-white/10 flex items-center justify-between bg-[#141414]">
          <span className="font-playfair font-semibold">Dashboard Menu</span>
          <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(true)} className="text-white">
            <Menu />
          </Button>
        </div>
        
        <div className="flex-1 p-6 md:p-8 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
