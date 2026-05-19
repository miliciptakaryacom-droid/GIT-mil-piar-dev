import { auth } from "@/auth";

export default async function DashboardPage() {
  const session = await auth();

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header Greeting */}
      <div>
        <h1 className="text-3xl font-heading font-bold text-forest mb-2">
          Assalamu&apos;alaikum, {session?.user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-slate-500">
          Berikut adalah ringkasan kinerja investasi sapi perah Anda hari ini.
        </p>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-forest/10 flex items-center justify-center text-forest text-xl">🐄</div>
            <h3 className="font-medium text-slate-600">Total Sapi Anda</h3>
          </div>
          <div className="text-4xl font-bold text-forest">0 <span className="text-base font-normal text-slate-400">Ekor</span></div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold-light text-xl">💰</div>
            <h3 className="font-medium text-slate-600">Total Nilai Investasi</h3>
          </div>
          <div className="text-3xl font-bold text-forest">Rp 0</div>
          <p className="text-xs text-slate-400 mt-2">Berdasarkan harga perolehan</p>
        </div>

        <div className="bg-forest p-6 rounded-2xl border border-forest-light shadow-md flex flex-col justify-between text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white text-xl">🥛</div>
            <h3 className="font-medium text-white/80">Proyeksi Bagi Hasil (Bulan Ini)</h3>
          </div>
          <div className="text-3xl font-bold text-gold">Rp 0</div>
          <p className="text-xs text-white/60 mt-2">Nisbah Investor 62%</p>
        </div>
      </div>

      {/* Empty State: Portofolio Sapi */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center mt-8">
        <div className="w-20 h-20 bg-cream rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl opacity-50">🌾</span>
        </div>
        <h3 className="text-xl font-bold text-forest mb-2">Anda Belum Memiliki Portofolio Sapi</h3>
        <p className="text-slate-500 max-w-md mx-auto mb-6">
          Saat ini Anda belum menandatangani akad mudharabah apapun. Mulai danai sapi perah pertama Anda untuk mendapatkan bagi hasil rutin.
        </p>
        <button className="bg-gold hover:bg-gold-light text-forest font-bold py-3 px-8 rounded-full transition-colors">
          Lihat Katalog Sapi Tersedia
        </button>
      </div>
    </div>
  );
}
