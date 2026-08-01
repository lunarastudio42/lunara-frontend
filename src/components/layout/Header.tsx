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

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        hasDarkBg ? 'bg-[#0a0a0a]/95 backdrop-blur-md shadow-lg border-b border-gold-500/20' : 'bg-transparent'
      )}
    >
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex flex-col items-center group shrink-0">
          <span className={cn(
            "font-playfair text-xl sm:text-2xl font-bold tracking-widest uppercase transition-colors",
            hasDarkBg ? "text-gold-500 group-hover:text-gold-400" : "text-white group-hover:text-gold-500"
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

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'text-sm font-medium transition-colors relative group',
                hasDarkBg ? 'text-gold-400 hover:text-gold-300' : 'text-white/90 hover:text-gold-400',
                pathname === item.href && (hasDarkBg ? 'text-gold-500 font-semibold' : 'text-gold-400 font-semibold')
              )}
            >
              {item.title}
              <span className={cn(
                "absolute -bottom-1 left-0 w-0 h-0.5 bg-gold-500 transition-all duration-300 group-hover:w-full",
                pathname === item.href && "w-full"
              )} />
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link 
              href="/partner"
              className={cn(
                buttonVariants({ variant: "ghost" }),
                hasDarkBg 
                  ? "text-gold-400 hover:text-gold-300 hover:bg-gold-500/10" 
                  : "text-white/90 hover:text-gold-400 hover:bg-white/10", 
                "rounded-full text-xs font-semibold px-4"
              )}
            >
              Partner With Us
            </Link>

            {isAuthenticated ? (
              <Link 
                href={user?.role === 'admin' ? '/admin' : '/dashboard'}
                className={cn(buttonVariants({ variant: "default" }), "bg-gold-500 hover:bg-gold-600 text-black font-semibold rounded-full gap-2 px-5")}
              >
                <User size={16} />
                {user?.role === 'admin' ? 'Admin Portal' : 'Dashboard'}
              </Link>
            ) : (
              <Link 
                href="/login"
                className={cn(
                  buttonVariants({ variant: "outline" }), 
                  hasDarkBg
                    ? "border-gold-500/50 text-gold-400 hover:text-gold-300 hover:bg-gold-500/10 hover:border-gold-500"
                    : "border-white/40 text-white hover:bg-white/10 hover:text-white",
                  "rounded-full px-5"
                )}
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Actions: Partner Button + Hamburger Menu */}
          <div className="flex items-center gap-2 md:hidden">
            <Link 
              href="/partner"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "text-[10px] sm:text-xs font-semibold px-2 sm:px-3 h-8 border-gold-500/60 text-gold-500 hover:bg-gold-500/10 rounded-full whitespace-nowrap"
              )}
            >
              <span className="hidden sm:inline">Partner With Us</span>
              <span className="sm:hidden">Partner</span>
            </Link>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className={cn(hasDarkBg ? "text-gold-500" : "text-white")}>
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] flex flex-col pt-16 px-6">
                <div className="flex flex-col gap-6">
                  {mainNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "text-xl font-playfair transition-colors hover:text-gold-500",
                        pathname === item.href && "text-gold-500"
                      )}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
                
                <div className="mt-auto pb-8 flex flex-col gap-3">
                  <Link 
                    href="/partner"
                    className={cn(buttonVariants({ variant: "outline" }), "w-full text-gold-500 border-gold-500/50 hover:bg-gold-500/10 font-semibold h-11 text-sm")}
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
