import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("id");
  let transaksi;
  let items;
  if (query) {
    const trans = await prisma.transaksiProduk.findUnique({
      where: { id: query },
    });
    transaksi = trans;
    const itm = await prisma.itemTransaksi.findMany({
      where: { idTransaksi: query },
    });
    items = itm;
  }
  const session = await auth();
  const images = await prisma.imgProduk.findMany();

  return NextResponse.json({
    transaksi,
    items,
    session,
    images,
  });
}
