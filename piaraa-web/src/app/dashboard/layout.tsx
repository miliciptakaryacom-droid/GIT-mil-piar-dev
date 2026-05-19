import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  // Proteksi Rute: Jika belum login, tendang ke halaman login
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex h-screen bg-cream overflow-hidden w-full">
      {/* Sidebar (Desktop) */}
      <aside className="w-64 bg-forest text-white flex-col hidden md:flex h-full relative z-20">
        <div className="p-6 border-b border-white/10">
          <Link href="/dashboard" className="font-heading text-2xl font-bold tracking-tight text-white block">
            Piaraa<span className="text-gold">.</span>id
          </Link>
          <div className="mt-2 text-xs font-mono text-gold bg-gold/10 px-2 py-1 rounded inline-block">
            INVESTOR PANEL
          </div>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2">
          <Link href="/dashboard" className="block px-4 py-3 rounded-xl bg-white/10 text-white font-medium">
            Ringkasan
          </Link>
          <Link href="/dashboard/sapi" className="block px-4 py-3 rounded-xl text-white/70 hover:bg-white/5 hover:text-white transition-colors">
            Portofolio Sapi
          </Link>
          <Link href="/dashboard/transaksi" className="block px-4 py-3 rounded-xl text-white/70 hover:bg-white/5 hover:text-white transition-colors">
            Riwayat Bagi Hasil
          </Link>
          <Link href="/dashboard/pengaturan" className="block px-4 py-3 rounded-xl text-white/70 hover:bg-white/5 hover:text-white transition-colors">
            Pengaturan Akun
          </Link>
        </nav>

        <div className="p-6 border-t border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold">
              {session?.user?.name?.charAt(0) || "I"}
            </div>
            <div>
              <p className="text-sm font-medium">{session?.user?.name}</p>
              <p className="text-xs text-white/50 truncate w-32">{session?.user?.email}</p>
            </div>
          </div>
          <form
            action={async () => {
              "use server";
              await signOut();
            }}
          >
            <Button type="submit" variant="ghost" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-400/10 p-0 px-2">
              Keluar
            </Button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-full overflow-y-auto">
        {/* Mobile Header */}
        <header className="md:hidden bg-forest text-white p-4 flex justify-between items-center sticky top-0 z-30">
          <span className="font-heading font-bold text-xl">Piaraa.id</span>
          <form
            action={async () => {
              "use server";
              await signOut();
            }}
          >
            <button type="submit" className="text-sm text-red-400">Keluar</button>
          </form>
        </header>

        <div className="p-6 md:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}
