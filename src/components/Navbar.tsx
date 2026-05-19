import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="w-full bg-forest text-white py-4 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between border-b border-white/10 relative z-50">
      {/* Logo */}
      <Link href="/" className="font-heading text-2xl font-bold tracking-tight mb-4 md:mb-0">
        Piaraa<span className="text-gold">.</span>id
      </Link>

      {/* Navigation Links */}
      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-sm md:text-base text-white/80 font-medium mb-4 md:mb-0">
        <Link href="/cara-kerja" className="hover:text-white transition-colors">
          Cara Kerja
        </Link>
        <Link href="/portofolio" className="hover:text-white transition-colors">
          Portofolio
        </Link>
        <Link href="/kalkulator-roi" className="hover:text-white transition-colors">
          Kalkulator ROI
        </Link>
        <Link href="/akademi" className="hover:text-white transition-colors">
          Akademi
        </Link>
        <Link href="/syariah" className="hover:text-white transition-colors">
          Syariah
        </Link>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        <Link 
          href="/login" 
          className="text-sm font-medium text-white/70 hover:text-white transition-colors"
        >
          Masuk
        </Link>
        <Button 
          className="bg-gold hover:bg-gold-light text-forest font-semibold rounded-full px-6"
        >
          Mulai Investasi
        </Button>
      </div>
    </nav>
  );
}
