import Image from 'next/image';
import Link from 'next/link';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}

export default function AuthLayout({ children, title, subtitle, imageSrc, imageAlt }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex items-stretch">
      {/* Left side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-background">
        <div className="w-full max-w-md">
          <Link href="/" className="inline-block mb-12 group">
            <div className="flex flex-col">
              <span className="font-playfair text-2xl font-bold tracking-widest uppercase text-foreground group-hover:text-gold-500 transition-colors">
                Lunara
              </span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
                Studio
              </span>
            </div>
          </Link>
          
          <div className="mb-8">
            <h1 className="text-3xl font-playfair font-bold mb-2">{title}</h1>
            <p className="text-muted-foreground text-sm">{subtitle}</p>
          </div>
          
          {children}
        </div>
      </div>

      {/* Right side - Image */}
      <div className="hidden lg:block w-1/2 relative bg-muted">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
        
        {/* Optional testimonial or quote overlay */}
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <p className="font-playfair text-2xl italic mb-4">
            "Experience luxury like never before. Every detail crafted to perfection."
          </p>
          <p className="text-white/80 text-sm tracking-wider uppercase">— Lunara Studio</p>
        </div>
      </div>
    </div>
  );
}
