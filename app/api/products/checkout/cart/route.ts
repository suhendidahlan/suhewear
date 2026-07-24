import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { produk } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idUser = searchParams.get("idUser") || "";
  const idTransaksi = searchParams.get("idTransaksi") || "";
  const session = await auth();

  const transaksi = await prisma.transaksiProduk.findUnique({
    where: { id: idTransaksi },
  });

  const myItems = await prisma.items.findMany({
    where: { isActive: true, idCheckout: idUser, idTrans: idTransaksi },
  });

  const allSize = await prisma.size.findMany();

  // const items = await prisma.items.findMany({
  //   where: { isActive: true, idTrans: idTransaksi },
  // });

  const allProduk = await prisma.produk.findMany({});
  const province = await prisma.province.findMany();
  const city = await prisma.city.findMany();
  const company = await prisma.company.findMany();
  const allImages = await prisma.imgProduk.findMany();

  return NextResponse.json({
    session,
    myItems,
    allSize,
    allProduk,
    transaksi,
    province,
    city,
    company,
    allImages,
  });
}
