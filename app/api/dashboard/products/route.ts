import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const cat = searchParams.get("cat");
  const search = searchParams.get("search");
  let produk;
  if (cat === "all" && search === "all") {
    const prd = await prisma.produk.findMany({});
    produk = prd;
  } else if (cat === "kategori") {
    const prd = await prisma.produk.findMany({
      where: { idKategoriProduk: search || "" },
    });
    produk = prd;
  } else if (cat === "jenis") {
    const prd = await prisma.produk.findMany({
      where: { idJenisProduk: search || "" },
    });
    produk = prd;
  } else if (cat === "collabs") {
    const prd = await prisma.produk.findMany({
      where: { idCollabsProduk: search || "" },
    });
    produk = prd;
  } else if (cat === "sub") {
    const prd = await prisma.produk.findMany({
      where: { idSubProduk: search || "" },
    });
    produk = prd;
  }
  const images = await prisma.imgProduk.findMany();
  const size = await prisma.size.findMany();
  const items = await prisma.items.findMany();

  return NextResponse.json({
    produk,
    images,
    size,
    items,
  });
}
