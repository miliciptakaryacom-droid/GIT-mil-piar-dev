import { Button } from "@/components/ui/button";

export default function SyariahPage() {
  return (
    <div className="flex flex-col w-full bg-cream">
      {/* A. Hero Section Syariah */}
      <section className="w-full bg-forest text-white py-24 px-6 md:px-12 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
           <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <div className="w-16 h-16 bg-gold/20 text-gold rounded-full flex items-center justify-center text-3xl mb-6">
            🕌
          </div>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Investasi Berkah, Tanpa Riba,<br />Tanpa Gharar.
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-3xl leading-relaxed">
            Di Piaraa.id, syariah bukan sekadar label marketing atau hiasan kata. Ini adalah fondasi dari seluruh operasional bisnis kami, memastikan keamanan dan keadilan bagi Anda selaku pemodal (Shahibul Maal) dan kami selaku pengelola (Mudharib).
          </p>
        </div>
      </section>

      {/* B. Skema Bagi Hasil (Nisbah) */}
      <section className="w-full py-24 px-6 md:px-12 text-forest bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Skema Mudharabah Mutlaqah yang Adil</h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Keuntungan tidak dipatok (fixed rate) karena itu diharamkan. Keuntungan Anda dihitung murni dari hasil nyata penjualan susu harian sapi Anda ke industri. Jika produksi sedang optimal, bagi hasil Anda ikut maksimal.
            </p>
            
            <div className="bg-forest/5 p-6 rounded-2xl border border-forest/10 mb-6">
              <div className="flex items-center gap-4 mb-2">
                <div className="text-4xl font-bold text-forest">62%</div>
                <div className="text-lg font-bold">Untuk Investor (Anda)</div>
              </div>
              <p className="text-sm text-slate-600">Sebagai pemilik modal yang membiayai pembelian sapi FH dan alokasi pakan.</p>
            </div>

            <div className="bg-gold/10 p-6 rounded-2xl border border-gold/20">
              <div className="flex items-center gap-4 mb-2">
                <div className="text-4xl font-bold text-gold-light">38%</div>
                <div className="text-lg font-bold text-forest">Untuk Pengelola</div>
              </div>
              <p className="text-sm text-slate-600">Untuk biaya manajemen kandang, tenaga pemerah, infrastruktur IoT, dan operasional dokter hewan.</p>
            </div>
          </div>

          <div className="w-full md:w-1/2 flex justify-center">
            {/* Visualisasi Donut Chart Sederhana menggunakan CSS */}
            <div className="relative w-72 h-72 rounded-full flex items-center justify-center shadow-lg border-8 border-white"
                 style={{
                   background: "conic-gradient(#052F1A 0% 62%, #EAB308 62% 100%)"
                 }}>
              <div className="absolute w-48 h-48 bg-white rounded-full flex flex-col items-center justify-center text-center shadow-inner">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Nisbah</span>
                <span className="font-heading text-3xl font-bold text-forest">62 : 38</span>
                <div className="mt-2 text-xs font-medium text-forest bg-forest/10 px-3 py-1 rounded-full">
                  🚫 Nol Persen Riba
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Mitigasi Risiko & D. DPS */}
      <section className="w-full py-24 px-6 md:px-12 bg-cream text-forest border-t border-slate-200">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 text-2xl rounded-2xl flex items-center justify-center mb-6">
              🛡️
            </div>
            <h3 className="font-heading text-2xl font-bold mb-4">Bagaimana Jika Sapi Sakit atau Mati?</h3>
            <p className="text-slate-600 mb-4 leading-relaxed">
              Dalam kaidah Islam, kerugian finansial akibat <em>force majeure</em> ditanggung oleh pemodal, kecuali terjadi kelalaian dari pengelola. Namun, untuk menjaga ketenangan hati Anda, <strong>seluruh sapi di ekosistem Piaraa.id dilindungi Asuransi Ternak Nasional</strong>.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Jika terjadi musibah tak terhindarkan, asuransi akan mencairkan klaim untuk mengganti sapi Anda dengan sapi baru yang sepadan, sehingga portofolio Anda tidak hangus.
            </p>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 text-2xl rounded-2xl flex items-center justify-center mb-6">
              ⚖️
            </div>
            <h3 className="font-heading text-2xl font-bold mb-4">Diawasi Secara Ketat oleh Ahlinya</h3>
            <p className="text-slate-600 leading-relaxed">
              Seluruh aliran dana, redaksional akad kerja sama, hingga algoritma mekanisme pembagian hasil di dalam sistem kami diaudit secara berkala oleh <strong>Dewan Pengawas Syariah (DPS)</strong> independen.
            </p>
            <div className="mt-6 p-4 bg-forest/5 rounded-xl flex items-start gap-4">
              <span className="text-green-600 text-xl">✓</span>
              <p className="text-sm font-medium text-forest">Menjamin kepatuhan absolut terhadap pedoman dan fatwa DSN-MUI.</p>
            </div>
          </div>

        </div>
      </section>

      {/* CTA Bottom */}
      <section className="w-full bg-white py-20 text-center border-t border-slate-100">
        <h2 className="font-heading text-3xl font-bold text-forest mb-6">Mulai Investasi yang Menentramkan</h2>
        <Button size="lg" className="bg-gold hover:bg-gold-light text-forest font-bold rounded-full px-10 h-14 text-lg">
          Daftar Menjadi Investor
        </Button>
      </section>

    </div>
  );
}
