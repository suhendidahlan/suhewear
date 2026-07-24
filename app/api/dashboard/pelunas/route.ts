import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idTrans = searchParams.get("search");
  let res;
  if (idTrans) {
    const myTrans = await prisma.transaksiProduk.findUnique({
      where: { id: idTrans },
    });
    if (myTrans) {
      try {
        await prisma.transaksiProduk.update({
          where: { id: idTrans },
          data: {
            statusBayar: "Lunas",
            pelunas: "manual",
          },
        });
        const items = await prisma.items.findMany({
          where: { idTrans },
        });
        const allProduk = await prisma.produk.findMany();
        const allSize = await prisma.size.findMany();
        items.map(async (item) => {
          const pr = allProduk.filter((data) => data.id === item.idProduk)[0];
          const sz = allSize.filter((data) => data.id === item.idSize)[0];
          await prisma.itemTransaksi.create({
            data: {
              idUser: myTrans?.idUser || "",
              idTransaksi: myTrans.id,
              title: pr.title,
              size: sz.title,
              berat: pr.berat,
              harga: pr.harga,
            },
          });
        });
        await prisma.items.updateMany({
          where: { idTrans },
          data: {
            isActive: false,
          },
        });
      } catch (error) {
        res = "failed";
      }
      res = "success";
    } else {
      res = "no trans";
    }
  } else {
    res = "no query";
  }

  return NextResponse.json({ res });
}
