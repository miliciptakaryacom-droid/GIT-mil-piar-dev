import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full bg-forest-light text-white/70 py-12 px-6 md:px-12 border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="font-heading text-2xl font-bold tracking-tight text-white mb-4 block">
            Piaraa<span className="text-gold">.</span>id
          </Link>
          <p className="text-sm max-w-sm mb-6">
            Platform investasi sapi perah Friesian Holstein berbasis syariah pertama di Indonesia. Membangun ekosistem peternakan yang transparan dan memberdayakan.
          </p>
          <div className="text-xs font-mono opacity-50">
            PT Pahlawan Pangan Indonesia<br />
            Sleman, Daerah Istimewa Yogyakarta
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4">Investasi</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/cara-kerja" className="hover:text-white transition-colors">Cara Kerja</Link></li>
            <li><Link href="/kalkulator-roi" className="hover:text-white transition-colors">Kalkulator ROI</Link></li>
            <li><Link href="/portofolio" className="hover:text-white transition-colors">Portofolio Farm</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Perusahaan</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/syariah" className="hover:text-white transition-colors">Prinsip Syariah</Link></li>
            <li><Link href="/tentang" className="hover:text-white transition-colors">Tentang Kami</Link></li>
            <li><Link href="/faq" className="hover:text-white transition-colors">Tanya Jawab</Link></li>
            <li><Link href="/kontak" className="hover:text-white transition-colors">Hubungi Kami</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs">
        <p>&copy; {currentYear} Piaraa.id. Seluruh hak cipta dilindungi.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <Link href="/syarat-ketentuan" className="hover:text-white transition-colors">Syarat & Ketentuan</Link>
          <Link href="/privasi" className="hover:text-white transition-colors">Kebijakan Privasi</Link>
        </div>
      </div>
    </footer>
  );
}
