"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    namaLengkap: "",
    email: "",
    password: "",
    noKtp: "",
    noTelepon: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push("/login?registered=true");
      } else {
        const data = await res.json();
        setError(`${data.message}: ${data.error || ""}`);
      }
    } catch (err) {
      setError("Terjadi kesalahan sistem.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center bg-cream py-12 px-6">
      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100 w-full max-w-lg">
        <div className="text-center mb-8">
          <h1 className="font-heading text-3xl font-bold text-forest mb-2">Mulai Investasi</h1>
          <p className="text-slate-500">Buat akun Piaraa Anda dalam 2 menit</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-forest mb-1">Nama Lengkap Sesuai KTP</label>
            <input
              type="text"
              name="namaLengkap"
              required
              value={formData.namaLengkap}
              onChange={handleChange}
              className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-forest mb-1">Email</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-forest mb-1">Nomor WhatsApp</label>
              <input
                type="text"
                name="noTelepon"
                required
                value={formData.noTelepon}
                onChange={handleChange}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-forest mb-1">Nomor Induk Kependudukan (NIK)</label>
            <input
              type="text"
              name="noKtp"
              required
              value={formData.noKtp}
              onChange={handleChange}
              className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-forest mb-1">Password</label>
            <input
              type="password"
              name="password"
              required
              minLength={6}
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
            />
          </div>
          
          <Button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gold hover:bg-gold-light text-forest font-bold h-12 rounded-xl mt-6"
          >
            {loading ? "Memproses..." : "Daftar Akun"}
          </Button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Sudah punya akun?{" "}
          <Link href="/login" className="text-forest font-bold hover:underline">
            Masuk di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
