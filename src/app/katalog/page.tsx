import Link from "next/link";
import { Button } from "@/components/ui/button";

// Mock Data Katalog Sapi
const sapiCatalog = [
  {
    id: "FH-0312",
    nama: "Melati",
    umur: "2 Tahun 4 Bulan",
    berat: "450 Kg",
    targetDana: 25000000,
    terkumpul: 0,
    estBagiHasil: "Rp 1.2M - 1.8M / Bulan",
    status: "TERSEDIA",
  },
  {
    id: "FH-0315",
    nama: "Bintari",
    umur: "2 Tahun 1 Bulan",
    berat: "420 Kg",
    targetDana: 25000000,
    terkumpul: 25000000,
    estBagiHasil: "Rp 1.2M - 1.8M / Bulan",
    status: "TERDANAI",
  },
  {
    id: "FH-0318",
    nama: "Kemuning",
    umur: "2 Tahun 6 Bulan",
    berat: "480 Kg",
    targetDana: 25000000,
    terkumpul: 10000000,
    estBagiHasil: "Rp 1.5M - 2.0M / Bulan",
    status: "TERSEDIA",
  },
  {
    id: "FH-0322",
    nama: "Seroja",
    umur: "1 Tahun 11 Bulan",
    berat: "390 Kg",
    targetDana: 22000000,
    terkumpul: 0,
    estBagiHasil: "Rp 1.0M - 1.5M / Bulan",
    status: "TERSEDIA",
  },
];

export default function KatalogSapiPage() {
  return (
    <div className="flex flex-col w-full bg-cream min-h-screen">
      {/* Hero Header */}
      <section className="w-full bg-forest text-white py-20 px-6 md:px-12 text-center relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Katalog Sapi Perah</h1>
          <p className="text-white/80 text-lg">
            Pilih aset produktif Anda. Seluruh sapi berjenis Friesian Holstein (FH) unggulan, divaksinasi lengkap, dan dilindungi asuransi.
          </p>
        </div>
      </section>

      {/* Filter & Sorting (Mockup) */}
      <section className="w-full px-6 md:px-12 py-8 border-b border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-2">
            <span className="bg-forest text-white px-4 py-2 rounded-full text-sm font-medium cursor-pointer">Semua</span>
            <span className="bg-slate-100 text-slate-600 hover:bg-slate-200 px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition">Tersedia</span>
            <span className="bg-slate-100 text-slate-600 hover:bg-slate-200 px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition">Terdanai</span>
          </div>
          <div className="text-sm font-medium text-slate-500">
            Menampilkan 4 Sapi Unggulan
          </div>
        </div>
      </section>

      {/* Grid Katalog */}
      <section className="w-full px-6 md:px-12 py-12 flex-1">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sapiCatalog.map((sapi) => {
            const persentase = (sapi.terkumpul / sapi.targetDana) * 100;
            const isTerdanai = sapi.status === "TERDANAI";

            return (
              <div key={sapi.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300">
                {/* Image Placeholder */}
                <div className="h-48 bg-slate-100 relative flex items-center justify-center">
                  <div className="text-6xl grayscale opacity-50 hover:grayscale-0 transition-all duration-500">🐄</div>
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-forest border border-white">
                    {sapi.id}
                  </div>
                  {isTerdanai && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                      Sold Out
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-forest">{sapi.nama}</h3>
                      <p className="text-sm text-slate-500 mt-1">Umur: {sapi.umur} • Berat: {sapi.berat}</p>
                    </div>
                  </div>

                  <div className="bg-cream rounded-xl p-4 mb-6 border border-slate-100">
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Nilai Investasi (100%)</p>
                    <p className="text-xl font-bold text-forest">Rp {sapi.targetDana.toLocaleString('id-ID')}</p>
                    
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Est. Bagi Hasil (Net)</p>
                      <p className="text-sm font-bold text-gold-light">{sapi.estBagiHasil}</p>
                    </div>
                  </div>

                  {/* Progress Bar for Crowdfunding style (opsional) */}
                  {!isTerdanai && sapi.terkumpul > 0 && (
                    <div className="mb-6">
                      <div className="flex justify-between text-xs mb-2">
                        <span className="font-semibold text-forest">Terkumpul {persentase}%</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2">
                        <div className="bg-gold h-2 rounded-full" style={{ width: `${persentase}%` }}></div>
                      </div>
                    </div>
                  )}

                  <div className="mt-auto">
                    <Link href={isTerdanai ? "#" : `/katalog/${sapi.id}`}>
                      <Button 
                        disabled={isTerdanai}
                        className={`w-full font-bold h-12 rounded-xl transition-colors ${
                          isTerdanai 
                            ? "bg-slate-100 text-slate-400" 
                            : "bg-forest hover:bg-forest-light text-white"
                        }`}
                      >
                        {isTerdanai ? "Sudah Didanai Penuh" : "Mulai Akad Mudharabah"}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
