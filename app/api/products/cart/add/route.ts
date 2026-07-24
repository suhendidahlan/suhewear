import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { produk } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idProduk = searchParams.get("idProduk") || "";
  const idSize = searchParams.get("idSize") || "";
  const idUser = searchParams.get("idUser") || "";
  const qty = parseInt(searchParams.get("qty") || "0");

  let res;
  let respon;
  const items = await prisma.items.findMany({
    where: {
      isActive: true,
      idProduk,
      idCart: "",
      idCheckout: "",
      idTrans: "",
      idSize,
    },
    take: qty,
  });
  if (items.length > 0) {
    items.map(async (item) => {
      await prisma.items.update({
        data: { idCart: idUser },
        where: { id: item.id },
      });
    });
    res = "berhasil";
    respon = true;
  } else {
    res = "gagal";
    respon = false;
  }

  return NextResponse.json({
    res,
    respon,
  });
}
