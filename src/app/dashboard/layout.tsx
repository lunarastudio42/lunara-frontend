'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/redux/store';
import { logout } from '@/redux/slices/authSlice';
import api from '@/services/api';
import { userNav } from '@/constants/navigation';
import { Button } from '@/components/ui/button';
import { LogOut, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // If not authenticated in redux, double check if there's a valid session via API
    // but the api interceptor handles refresh. For simplicity, just redirect if not auth'd.
    if (!isAuthenticated) {
      router.replace(`/login?returnUrl=${pathname}`);
    } else {
      setIsChecking(false);
    }
  }, [isAuthenticated, router, pathname]);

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

  if (isChecking) {
    return <div className="min-h-screen pt-24 pb-16 flex items-center justify-center"><div className="w-8 h-8 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="min-h-screen pt-20 bg-secondary/20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Mobile Sidebar Toggle */}
          <div className="md:hidden flex items-center justify-between bg-card p-4 rounded-xl border border-border">
            <span className="font-playfair font-semibold text-lg">Dashboard Menu</span>
            <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
              <Menu />
            </Button>
          </div>

          {/* Sidebar */}
          <aside className={cn(
            "w-full md:w-64 shrink-0 flex flex-col gap-2 transition-all duration-300",
            isSidebarOpen ? "block" : "hidden md:flex"
          )}>
            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm mb-4">
              <div className="w-16 h-16 rounded-full bg-gold-50 dark:bg-gold-950/30 flex items-center justify-center text-gold-600 text-2xl font-playfair font-bold mb-4">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <h3 className="font-semibold text-lg line-clamp-1">{user?.name}</h3>
              <p className="text-sm text-muted-foreground line-clamp-1">{user?.email}</p>
            </div>

            <nav className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col">
              {userNav.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "px-6 py-4 text-sm font-medium transition-colors border-l-2",
                      isActive 
                        ? "bg-gold-50 dark:bg-gold-950/20 text-gold-600 dark:text-gold-400 border-gold-500" 
                        : "border-transparent hover:bg-muted text-foreground/80 hover:text-foreground"
                    )}
                  >
                    {item.title}
                  </Link>
                );
              })}
              <button
                onClick={handleLogout}
                className="px-6 py-4 text-sm font-medium text-left text-destructive hover:bg-destructive/10 transition-colors border-l-2 border-transparent flex items-center gap-2 mt-auto border-t border-border"
              >
                <LogOut size={16} />
                Logout
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
