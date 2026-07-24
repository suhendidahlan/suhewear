import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search") || "";

  const logo = await prisma.gambar.findMany({
    where: { kategori: "logo", title: query },
  });
  const kategori = await prisma.kategoriProduk.findMany({
    orderBy: { createdAt: "asc" },
    where: { isActive: true },
  });
  const jenis = await prisma.jenisProduk.findMany({
    orderBy: { createdAt: "asc" },
    where: { isActive: true },
  });
  const collabs = await prisma.collabsProduk.findMany({
    orderBy: { createdAt: "desc" },
    where: { isActive: true },
  });

  return NextResponse.json({ logo, kategori, jenis, collabs });
}
