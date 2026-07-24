import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const page = parseInt(searchParams.get("page") || "1");
  const perPage = parseInt(searchParams.get("perPage") || "1");
  const session = await auth();
  let user;
  let role;
  let akses;
  if (session) {
    const usr = await prisma.user.findUnique({
      where: { id: session.user.id },
    });
    user = usr;
    role = usr?.role;
  } else {
    user = {};
    role = "";
  }

  if (role === "admin") {
    akses = true;
  } else {
    akses = false;
  }

  const start = (page - 1) * perPage;
  const transaksi = await prisma.transaksiProduk.findMany({
    where: { statusBayar: "Lunas", updateKirim: "Delivered" },
    orderBy: { createdAt: "desc" },
  });
  const result = await prisma.transaksiProduk.findMany({
    orderBy: { createdAt: "desc" },
    take: perPage,
    skip: start,
    where: { statusBayar: "Lunas", updateKirim: "Delivered" },
  });
  const transaksiPag = result;
  const totalTransaksi = parseInt(transaksi.length.toString() || "0");

  const images = await prisma.imgProduk.findMany();
  const size = await prisma.size.findMany();
  const items = await prisma.items.findMany({
    where: { isActive: false },
  });
  const produk = await prisma.produk.findMany({
    where: { isActive: true },
  });

  return NextResponse.json({
    user,
    akses,
    transaksi,
    transaksiPag,
    totalTransaksi,
    images,
    size,
    items,
    produk,
  });
}
