'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, User } from 'lucide-react';
import { mainNav } from '@/constants/navigation';
import { Button, buttonVariants } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = pathname === '/';
  const hasDarkBg = isScrolled || !isHome;

  // Helper function to calculate active state per route
  const checkIsActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/properties')) {
      return pathname.startsWith('/properties') && !href.includes('category=services');
    }
    if (href.includes('category=services')) {
      return pathname.includes('category=services');
    }
    return pathname.startsWith(href);
  };

  const isPartnerActive = pathname.startsWith('/partner');

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        hasDarkBg 
          ? 'bg-[#0a0a0a]/95 backdrop-blur-md shadow-lg border-b border-gold-500/20' 
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent'
      )}
    >
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between h-20">
        
        {/* Logo */}
        <Link href="/" className="flex flex-col items-start group shrink-0">
          <span className={cn(
            "font-playfair text-xl sm:text-2xl font-bold tracking-widest uppercase transition-colors",
            hasDarkBg ? "text-gold-500 group-hover:text-gold-400" : "text-white group-hover:text-gold-400"
          )}>
            Lunara
          </span>
          <span className={cn(
            "text-[8px] sm:text-[9px] tracking-[0.4em] uppercase transition-colors",
            hasDarkBg ? "text-gold-400/80" : "text-white/70"
          )}>
            Studio
          </span>
        </Link>

        {/* Center Navigation Categories Bar */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {mainNav.map((item) => {
            const isActive = checkIsActive(item.href);

            return (
              <Link
                key={item.title}
                href={item.href}
                className={cn(
                  'flex items-center gap-2 py-2 px-1 text-sm transition-all relative group cursor-pointer',
                  isActive 
                    ? 'text-white font-bold' 
                    : (hasDarkBg ? 'text-neutral-400 hover:text-white font-medium' : 'text-white/70 hover:text-white font-medium')
                )}
              >
                {item.emoji && (
                  <span className="text-lg transition-transform group-hover:scale-110">
                    {item.emoji}
                  </span>
                )}
                <span className="text-sm tracking-wide">{item.title}</span>
                
                {/* Active Gold Underline Bar */}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold-500 rounded-full shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
                )}
              </Link>
            );
          })}

          {/* Partner with us link */}
          <Link
            href="/partner"
            className={cn(
              "text-sm relative py-2 px-1 transition-all ml-2 cursor-pointer",
              isPartnerActive
                ? "text-white font-bold"
                : (hasDarkBg ? "text-neutral-400 hover:text-white font-medium" : "text-white/70 hover:text-white font-medium")
            )}
          >
            Partner with us
            {isPartnerActive && (
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold-500 rounded-full shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
            )}
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Desktop User Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <Link 
                href={user?.role === 'admin' ? '/admin' : '/dashboard'}
                className={cn(
                  buttonVariants({ variant: "default" }), 
                  "bg-gold-500 hover:bg-gold-600 text-black font-semibold rounded-full gap-2 px-5"
                )}
              >
                <User size={16} />
                {user?.role === 'admin' ? 'Admin Portal' : 'Dashboard'}
              </Link>
            ) : (
              <Link 
                href="/login"
                className={cn(
                  "rounded-full px-6 py-2 h-10 text-sm font-semibold inline-flex items-center justify-center transition-all duration-300 shadow-md",
                  hasDarkBg
                    ? "bg-gold-500 text-black hover:bg-gold-400"
                    : "bg-white text-black hover:bg-gold-500 hover:text-black"
                )}
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Navigation / Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className={cn(hasDarkBg ? "text-gold-500" : "text-white")}>
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] flex flex-col pt-16 px-6 bg-[#0a0a0a] text-white border-l border-gold-500/20">
                <div className="flex flex-col gap-6">
                  {mainNav.map((item) => {
                    const isActive = checkIsActive(item.href);
                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 text-lg font-playfair transition-colors hover:text-gold-500",
                          isActive ? "text-gold-500 font-bold" : "text-white/80"
                        )}
                      >
                        <span>{item.emoji}</span>
                        <span>{item.title}</span>
                      </Link>
                    );
                  })}
                </div>
                
                <div className="mt-auto pb-8 flex flex-col gap-3">
                  <Link 
                    href="/partner"
                    className={cn(
                      buttonVariants({ variant: "outline" }), 
                      "w-full border-gold-500/50 font-semibold h-11 text-sm",
                      isPartnerActive ? "bg-gold-500 text-black" : "text-gold-500 hover:bg-gold-500/10"
                    )}
                  >
                    Partner With Us
                  </Link>
                  {isAuthenticated ? (
                    <Link 
                      href={user?.role === 'admin' ? '/admin' : '/dashboard'}
                      className={cn(buttonVariants(), "w-full bg-gold-500 hover:bg-gold-600 text-black font-semibold h-11")}
                    >
                      {user?.role === 'admin' ? 'Admin Portal' : 'User Dashboard'}
                    </Link>
                  ) : (
                    <Link 
                      href="/login"
                      className={cn(buttonVariants(), "w-full bg-gold-500 hover:bg-gold-600 text-black font-semibold h-11")}
                    >
                      Sign In / Register
                    </Link>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
