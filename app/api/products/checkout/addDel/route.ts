import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { produk } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("query") || "";
  const idTrans = searchParams.get("idTrans") || "";

  const myItems = await prisma.items.findMany({
    where: { idTrans: idTrans, isActive: true },
  });
  const myItem = myItems[0];
  const freeItems = await prisma.items.findMany({
    where: {
      idProduk: myItem.idProduk,
      idSize: myItem.idSize,
      idCheckout: "",
      idTrans: "",
      isActive: true,
    },
  });
  const freeItem = freeItems[0];
  let res;
  if (query === "tambah") {
    if (!freeItems) {
      res = "Stok tidak tersedia";
    } else {
      await prisma.items.update({
        data: {
          idCheckout: myItem.idCheckout,
          idTrans,
        },
        where: { id: freeItem.id },
      });
      res = "Berhasil ditambahkan.";
    }
  } else if (query === "kurang") {
    await prisma.items.update({
      data: {
        idTrans: "",
        idCheckout: "",
      },
      where: { id: myItem.id },
    });
    res = "Berhasil dikurangi.";
  }

  const allItems = await prisma.items.findMany({
    where : {idCheckout: "", idTrans: "", isActive: true, idProduk: myItem.idProduk, idSize: myItem.idSize}
  })

  const stok = allItems.length;

  const setBack = "";

  return NextResponse.json({
    res,
    setBack,
    stok
  });
}
