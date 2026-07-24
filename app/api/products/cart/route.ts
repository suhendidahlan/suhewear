import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface PropsCart {
  id: string;
  title: string;
  size: string;
  weight: number;
  qty: number;
  price: number;
}

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idUser = searchParams.get("idUser") || "";

  const items = await prisma.items.findMany({
    where: { isActive: true, idCart: idUser, idCheckout: "", idTrans: "" },
  });
  const allProduk = await prisma.produk.findMany({
    where: { isActive: true },
  });
  const allSize = await prisma.size.findMany();

  return NextResponse.json({
    items,
    allProduk,
    allSize,
  });
}
