import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { produk } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idUser = searchParams.get("idUser") || "";
  const idProduct = searchParams.get("idProduct") || "";
  const idTransaksi = searchParams.get("idTransaksi") || "";
  const session = await auth();

  let transaksi;
  if (idTransaksi) {
    const tr = await prisma.transaksiProduk.findUnique({
      where: { id: idTransaksi },
    });
    transaksi = tr;
  } else {
    transaksi = {};
  }

  const allItems = await prisma.items.findMany({
    where: { isActive: true },
  });
  const items = allItems.filter(
    (data) => data.isActive == true && data.idTrans === idTransaksi,
  );
  const myItm = items[0];

  // const items = await prisma.items.findMany({
  //   where: { isActive: true, idTrans: idTransaksi },
  // });
  let produk;
  if (idProduct) {
    const prr = await prisma.produk.findUnique({
      where: { id: idProduct },
    });
    produk = prr;
  } else {
    produk = {};
  }

  const size = await prisma.size.findMany({
    where: { idTipeSize: produk?.idTipeSize },
  });
  const allProduk = await prisma.produk.findMany({});
  const stk = allItems.filter(
    (data) =>
      data.idProduk === idProduct &&
      data.idSize === myItm.idSize &&
      data.idCheckout === "" &&
      data.idTrans === "" &&
      data.isActive == true,
  );
  const stok = stk.length;

  const province = await prisma.province.findMany();
  const city = await prisma.city.findMany();
  const company = await prisma.company.findMany();
  const allImages = await prisma.imgProduk.findMany();

  return NextResponse.json({
    session,
    items,
    size,
    allProduk,
    transaksi,
    stok,
    province,
    city,
    company,
    allImages,
  });
}
