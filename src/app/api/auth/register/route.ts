import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { namaLengkap, email, password, noKtp, noTelepon } = body;

    // Validasi dasar
    if (!namaLengkap || !email || !password) {
      return NextResponse.json({ message: "Data tidak lengkap" }, { status: 400 });
    }

    // Cek apakah email sudah terdaftar
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ message: "Email sudah terdaftar" }, { status: 409 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Simpan ke database
    const user = await prisma.user.create({
      data: {
        namaLengkap,
        email,
        passwordHash: hashedPassword,
        noKtp,
        noTelepon,
        role: "INVESTOR",
      },
    });

    return NextResponse.json({ message: "Registrasi berhasil", userId: user.id }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ 
      message: "Terjadi kesalahan server", 
      error: error instanceof Error ? error.message : String(error) 
    }, { status: 500 });
  }
}
