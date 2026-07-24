import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { produk } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search") || "";
  const idUser = searchParams.get("idUser") || "";
  const idTransaksi = searchParams.get("idTransaksi") || "";
  const session = await auth();

  await prisma.itemsTokenDisc.updateMany({
    where: { booked: idUser, isActive: true },
    data: { booked: "" },
  });

  const items = await prisma.items.findMany({
    where: { idTrans: idTransaksi, idCheckout: idUser, isActive: true },
  });

  let tokenDisc;
  let idItemToken;
  let resToken;

  if (search) {
    const disc = await prisma.tokenDisc.findUnique({
      where: { token: search },
    });
    if (disc) {
      if (disc?.forProduct === "all") {
        const itms = await prisma.itemsTokenDisc.findMany({
          where: { idToken: disc.id, isActive: true, booked: "" },
        });
        const item = itms[0];
        if (itms.length > 0) {
          const selItm = await prisma.itemsTokenDisc.update({
            data: { booked: idUser },
            where: { id: item.id },
          });
          tokenDisc = disc;
          idItemToken = selItm.id;
          resToken = "success";
        } else {
          tokenDisc = {};
          idItemToken = "";
          resToken = "Kupon Diskon Tidak Tersedia.";
        }
      } else {
        const disItm = items.filter((dt) => dt.idProduk === disc?.forProduct);
        if (disItm.length == items.length) {
          const itms = await prisma.itemsTokenDisc.findMany({
            where: { idToken: disc?.id, isActive: true, booked: "" },
          });
          const item = itms[0];
          if (itms.length > 0) {
            const selItm = await prisma.itemsTokenDisc.update({
              data: { booked: idUser },
              where: { id: item.id },
            });
            tokenDisc = disc;
            idItemToken = selItm.id;
            resToken = "success";
          } else {
            tokenDisc = {};
            idItemToken = "";
            resToken = "Kupon Diskon Tidak Tersedia.";
          }
        } else {
          tokenDisc = {};
          idItemToken = "";
          resToken = "Kupon Diskon Tidak Tersedia.";
        }
      }
    } else {
      tokenDisc = {};
      idItemToken = "";
      resToken = "Kode Token Anda Salah.";
    }
  }

  return NextResponse.json({
    tokenDisc,
    idItemToken,
    resToken,
  });
}
