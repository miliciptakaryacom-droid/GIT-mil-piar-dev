import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* A. Hero Section */}
      <section className="w-full bg-forest text-white py-20 px-6 md:px-12 flex flex-col items-center text-center relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-forest-light rounded-full blur-3xl opacity-50"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-80 h-80 bg-gold/10 rounded-full blur-3xl opacity-50"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <p className="text-gold font-semibold tracking-wider uppercase text-sm mb-6 bg-gold/10 px-4 py-1.5 rounded-full inline-block">
            Platform Sapi Perah Syariah #1 di Indonesia
          </p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold leading-tight mb-8">
            Investasi Sapi Perah,<br /> Pantau Produksi Susunya<br /> <span className="text-gold italic">Setiap Hari.</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
            Nikmati ketenangan berinvestasi lewat sistem bagi hasil syariah yang 100% transparan. Melalui dashboard cerdas Piaraa, Anda bisa melihat langsung berapa liter susu yang dihasilkan sapi Anda hari ini dari peternakan kami di Sleman.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Button size="lg" className="bg-gold hover:bg-gold-light text-forest font-bold rounded-full px-8 h-14 text-base">
              Mulai Investasi Sekarang
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white/20 hover:bg-white/10 text-white rounded-full px-8 h-14 text-base">
              ▷ Lihat Cara Kerja
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-sm md:text-base font-medium text-white/90 bg-black/20 py-4 px-8 rounded-2xl backdrop-blur-sm border border-white/10">
            <div className="flex items-center gap-2">
              <span className="text-green-400 text-lg">✓</span> Akad Digital Tersertifikasi
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-400 text-lg">✓</span> Asuransi Ternak Terintegrasi
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-400 text-lg">✓</span> Diawasi Dewan Pengawas Syariah
            </div>
          </div>
        </div>
      </section>

      {/* B. Masalah vs Solusi (Why Piaraa) */}
      <section className="w-full bg-cream py-24 px-6 md:px-12 text-forest">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-forest-light font-semibold tracking-wider uppercase text-sm mb-4">Mengapa Memilih Kami</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 max-w-3xl mx-auto leading-tight">
              Meninggalkan Era Investasi Gaib.<br />Masuk ke Era Data Real-Time.
            </h2>
            <p className="text-slate-600 text-lg max-w-3xl mx-auto">
              Selama ini, investasi peternakan identik dengan &quot;uang dititip, lalu tunggu kabar berbulan-bulan&quot;. Di Piaraa.id, kami mendisrupsi cara usang tersebut. Kami menghubungkan kandang nyata dengan teknologi cerdas, sehingga Anda memegang kendali penuh atas informasi aset Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Prop 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-forest/5 text-forest text-2xl rounded-2xl flex items-center justify-center mb-6">
                🥛
              </div>
              <h3 className="text-xl font-bold mb-4">Pantau Susu Sapi Anda Tiap Hari</h3>
              <p className="text-slate-600 leading-relaxed">
                Bukan sekadar angka marketing. Dashboard Anda menampilkan data aktual dari sistem perah di peternakan kami. Anda tahu persis produktivitas aset Anda setiap detiknya.
              </p>
            </div>
            {/* Prop 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-forest/5 text-forest text-2xl rounded-2xl flex items-center justify-center mb-6">
                🕌
              </div>
              <h3 className="text-xl font-bold mb-4">100% Transparan Secara Syariah</h3>
              <p className="text-slate-600 leading-relaxed">
                Tidak ada biaya tersembunyi. Menggunakan akad mudharabah dengan nisbah 62% (Investor) : 38% (Pengelola). Semua dihitung dari bagi hasil riil penjualan susu segar.
              </p>
            </div>
            {/* Prop 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-forest/5 text-forest text-2xl rounded-2xl flex items-center justify-center mb-6">
                🌱
              </div>
              <h3 className="text-xl font-bold mb-4">Dampak Nyata untuk Peternak Lokal</h3>
              <p className="text-slate-600 leading-relaxed">
                Dana Anda tidak diputar di pasar modal. Setiap Rupiah yang Anda investasikan langsung menggerakkan roda ekonomi peternak mitra kami di lereng Gunung Merapi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. Cara Kerja */}
      <section className="w-full bg-white py-24 px-6 md:px-12 text-forest border-t border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3 sticky top-24">
            <p className="text-gold font-semibold tracking-wider uppercase text-sm mb-4">Cara Kerja</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Hanya 4 Langkah Menjadi Pemilik Sapi Perah
            </h2>
            <p className="text-slate-600 mb-8">
              Sistem kami dirancang sesederhana mungkin agar Anda bisa langsung memulai tanpa proses birokrasi yang rumit, namun tetap patuh pada regulasi OJK dan syariah.
            </p>
            <Button className="bg-forest hover:bg-forest-light text-white rounded-full px-8">
              Mulai Sekarang
            </Button>
          </div>

          <div className="lg:w-2/3 flex flex-col gap-8 w-full">
            <div className="flex gap-6 bg-cream p-8 rounded-2xl border border-slate-100">
              <div className="font-mono text-4xl font-bold text-gold/50">01</div>
              <div>
                <h4 className="text-xl font-bold mb-2">Daftar & Verifikasi</h4>
                <p className="text-slate-600">Buat akun dalam 2 menit. Verifikasi KTP Anda untuk keamanan regulasi.</p>
              </div>
            </div>
            <div className="flex gap-6 bg-cream p-8 rounded-2xl border border-slate-100">
              <div className="font-mono text-4xl font-bold text-gold/50">02</div>
              <div>
                <h4 className="text-xl font-bold mb-2">Pilih Sapi & Akad</h4>
                <p className="text-slate-600">Pilih jumlah sapi Friesian Holstein (FH) murni. Tanda tangani akad mudharabah digital secara sah.</p>
              </div>
            </div>
            <div className="flex gap-6 bg-cream p-8 rounded-2xl border border-slate-100">
              <div className="font-mono text-4xl font-bold text-gold/50">03</div>
              <div>
                <h4 className="text-xl font-bold mb-2">Pantau Real-Time</h4>
                <p className="text-slate-600">Sapi Anda langsung didaftarkan ke Dashboard. Pantau kesehatannya dan jumlah susunya setiap hari.</p>
              </div>
            </div>
            <div className="flex gap-6 bg-cream p-8 rounded-2xl border border-slate-100">
              <div className="font-mono text-4xl font-bold text-gold/50">04</div>
              <div>
                <h4 className="text-xl font-bold mb-2">Terima Bagi Hasil</h4>
                <p className="text-slate-600">Susu dijual secara kolektif ke pabrik industri. Bagi hasil bersih ditransfer langsung ke rekening Anda setiap bulan.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Penutup (Bottom of Page) */}
      <section className="w-full bg-forest text-white py-24 px-6 md:px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
           <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6 leading-tight">
            Siap Membangun Aset di Sektor Riil?
          </h2>
          <p className="text-white/80 text-lg mb-10">
            Bergabunglah dengan investor cerdas lainnya yang telah memadukan keberkahan investasi syariah dengan kepastian teknologi modern.
          </p>
          <Button size="lg" className="bg-gold hover:bg-gold-light text-forest font-bold rounded-full px-10 h-14 text-lg">
            Buat Akun Gratis Sekarang
          </Button>
        </div>
      </section>

    </div>
  );
}
