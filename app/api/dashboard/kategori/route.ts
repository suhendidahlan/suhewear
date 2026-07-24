import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");

  const kategori = await prisma.kategoriProduk.findMany();
  const produk = await prisma.produk.findMany();

  return NextResponse.json({
    kategori,
    produk,
  });
}
