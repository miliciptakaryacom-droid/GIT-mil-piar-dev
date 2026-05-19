import Link from "next/link";
import { Button } from "@/components/ui/button";

// Simulasi Data IoT Harian untuk Sapi FH-0312
const mockIotData = {
  id: "FH-0312",
  nama: "Melati",
  lokasiKandang: "Blok A - Sleman Induk",
  status: "SEHAT",
  healthScore: 98,
  suhu: 38.6, // Celcius
  detakJantung: 64, // BPM
  langkahHariIni: 4200,
  
  produksiSusu: {
    totalHariIni: 22.4, // Liter
    targetHarian: 25.0,
    historyMingguan: [
      { hari: "Sen", liter: 21.5 },
      { hari: "Sel", liter: 22.0 },
      { hari: "Rab", liter: 20.8 },
      { hari: "Kam", liter: 23.1 },
      { hari: "Jum", liter: 22.4 },
      { hari: "Sab", liter: 0 }, // Hari ini berjalan
      { hari: "Min", liter: 0 },
    ]
  },
  
  finansial: {
    hargaSusuPerLiter: 8500, // Rupiah
    nisbahInvestor: 0.62,
  },
  riwayatMedisPakan: [
    { tanggal: "19 Mei 2026, 06:00", tipe: "PAKAN", deskripsi: "Pakan Konsentrat Tinggi Protein (3kg) + Hijauan (15kg)", status: "Selesai" },
    { tanggal: "10 Mei 2026, 09:00", tipe: "VAKSIN", deskripsi: "Vaksinasi PMK Dosis Booster #2", status: "Terverifikasi Dokter" },
    { tanggal: "01 Mei 2026, 08:30", tipe: "CHECKUP", deskripsi: "Pemeriksaan USG Rutin & Vitamin B-Kompleks", status: "Selesai" },
    { tanggal: "15 Apr 2026, 06:00", tipe: "PAKAN", deskripsi: "Penyesuaian Nutrisi Pra-Laktasi", status: "Selesai" },
  ]
};

export default function SapiDetailPage({ params }: { params: { id: string } }) {
  // Dalam production, `params.id` akan digunakan untuk fetch data riil dari DB
  
  const estPendapatanKotor = mockIotData.produksiSusu.totalHariIni * mockIotData.finansial.hargaSusuPerLiter;
  const estPorsiInvestor = estPendapatanKotor * mockIotData.finansial.nisbahInvestor;
  
  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      {/* Back Navigation & Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <Link href="/dashboard/sapi" className="text-sm font-medium text-slate-500 hover:text-forest flex items-center gap-2 mb-4">
            ← Kembali ke Portofolio
          </Link>
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-heading font-bold text-forest">
              {mockIotData.nama} <span className="text-slate-400 font-mono text-2xl">#{mockIotData.id}</span>
            </h1>
            <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
              {mockIotData.status}
            </span>
          </div>
          <p className="text-slate-500 text-sm mt-1">Lokasi: {mockIotData.lokasiKandang} • Dipantau secara Real-Time</p>
        </div>
        
        <Button variant="outline" className="border-forest text-forest hover:bg-forest/5">
          Unduh Laporan Medis (PDF)
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Kolom Kiri: CCTV & Vitals */}
        <div className="lg:col-span-1 space-y-6">
          {/* Mockup CCTV Live Feed */}
          <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-md relative aspect-video flex items-center justify-center border-4 border-white">
            <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></div>
              <span className="text-white text-xs font-bold font-mono bg-black/50 px-2 py-1 rounded">LIVE CAM</span>
            </div>
            {/* Placeholder icon */}
            <span className="text-7xl opacity-20">🐄</span>
            <div className="absolute bottom-4 left-4 text-white/50 text-xs font-mono">
              CAM_04_SLEMAN
            </div>
          </div>

          {/* Health Vitals (IoT Sensors) */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-forest mb-6 flex items-center gap-2">
              <span className="text-blue-500">📡</span> Sensor Vitals (IoT)
            </h3>
            
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center">❤️</div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Detak Jantung</p>
                    <p className="font-bold text-slate-800">{mockIotData.detakJantung} <span className="text-xs text-slate-400 font-normal">BPM</span></p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-500">Normal</span>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center">🌡️</div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Suhu Tubuh</p>
                    <p className="font-bold text-slate-800">{mockIotData.suhu} <span className="text-xs text-slate-400 font-normal">°C</span></p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-500">Normal</span>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">🐾</div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Aktivitas</p>
                    <p className="font-bold text-slate-800">{mockIotData.langkahHariIni} <span className="text-xs text-slate-400 font-normal">Langkah</span></p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-500">Aktif</span>
              </div>
            </div>
            
            {/* AI Health Score */}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <div className="flex justify-between items-end mb-2">
                <p className="text-sm font-bold text-forest">AI Health Score</p>
                <p className="text-2xl font-bold text-emerald-500">{mockIotData.healthScore}<span className="text-sm text-slate-400 font-normal">/100</span></p>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5">
                <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: `${mockIotData.healthScore}%` }}></div>
              </div>
              <p className="text-xs text-slate-400 mt-2 text-right">Sapi dalam kondisi prima.</p>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Produksi Susu & Keuangan */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Card Produksi Susu Utama */}
          <div className="bg-forest text-white p-8 rounded-3xl shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
            
            <h3 className="font-heading text-xl font-bold text-white/90 mb-8">Produksi Susu Hari Ini</h3>
            
            <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center justify-between">
              <div>
                <p className="text-sm text-gold uppercase tracking-wider font-semibold mb-1">Total Diperah</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-bold font-mono">{mockIotData.produksiSusu.totalHariIni}</span>
                  <span className="text-xl text-white/70">Liter</span>
                </div>
                <p className="text-sm text-white/60 mt-2">
                  Target harian: {mockIotData.produksiSusu.targetHarian} Liter
                </p>
              </div>
              
              <div className="h-24 w-px bg-white/20 hidden sm:block"></div>
              
              <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-sm border border-white/10 w-full sm:w-auto">
                <p className="text-xs text-white/70 mb-1">Estimasi Porsi Anda (62%)</p>
                <p className="text-2xl font-bold text-gold">Rp {estPorsiInvestor.toLocaleString('id-ID')}</p>
                <p className="text-xs text-white/50 mt-1">Estimasi Kotor: Rp {estPendapatanKotor.toLocaleString('id-ID')}</p>
              </div>
            </div>
          </div>

          {/* Grafik Produksi Mingguan (Mockup CSS) */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-forest mb-8">Grafik Produksi Mingguan (Liter)</h3>
            
            <div className="h-48 flex items-end justify-between gap-2">
              {mockIotData.produksiSusu.historyMingguan.map((hari, idx) => {
                // Kalkulasi tinggi bar (max 30 liter)
                const heightPercentage = Math.max((hari.liter / 30) * 100, 5); 
                const isToday = idx === 4; // Jumat sebagai hari ini misalnya
                
                return (
                  <div key={idx} className="flex flex-col items-center flex-1 group">
                    <div className="relative w-full flex justify-center h-full items-end">
                      {/* Tooltip on Hover */}
                      <div className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-forest text-white text-xs py-1 px-2 rounded font-bold transition-opacity">
                        {hari.liter}L
                      </div>
                      
                      {/* Bar Chart */}
                      <div 
                        className={`w-full max-w-[40px] rounded-t-md transition-all duration-500 ease-in-out ${
                          isToday ? "bg-gold" : "bg-forest/20 group-hover:bg-forest/40"
                        }`}
                        style={{ height: `${heightPercentage}%` }}
                      ></div>
                    </div>
                    <span className={`text-xs mt-3 font-medium ${isToday ? "text-forest font-bold" : "text-slate-400"}`}>
                      {hari.hari}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          
        </div>
      </div>

      {/* Riwayat Medis & Pakan (Timeline) */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50/50">
          <h3 className="font-bold text-forest text-lg flex items-center gap-2">
            <span className="text-forest">📋</span> Histori Perawatan & Pakan
          </h3>
          <p className="text-sm text-slate-500 mt-1">Transparansi log perawatan harian yang dilakukan oleh peternak ahli kami.</p>
        </div>
        <div className="p-6 md:p-8">
          <div className="space-y-2">
            {mockIotData.riwayatMedisPakan.map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm border ${
                    item.tipe === "VAKSIN" ? "bg-blue-50 text-blue-600 border-blue-100" :
                    item.tipe === "CHECKUP" ? "bg-purple-50 text-purple-600 border-purple-100" :
                    "bg-emerald-50 text-emerald-600 border-emerald-100"
                  }`}>
                    {item.tipe === "VAKSIN" ? "💉" : item.tipe === "CHECKUP" ? "🩺" : "🌾"}
                  </div>
                  {idx !== mockIotData.riwayatMedisPakan.length - 1 && (
                    <div className="w-px h-full bg-slate-100 my-2"></div>
                  )}
                </div>
                <div className="pb-8 pt-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-sm font-bold text-slate-800">{item.tipe}</span>
                    <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{item.tanggal}</span>
                  </div>
                  <p className="text-slate-600 text-sm mb-3">{item.deskripsi}</p>
                  <span className="text-xs font-medium text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded">
                    ✓ {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
