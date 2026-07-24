import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idTrans = searchParams.get("search");
  let res;
  if (idTrans) {
    try {
      await prisma.transaksiProduk.update({
        where: { id: idTrans },
        data: {
          statusBayar: "Refund",
          updateKirim: "Refund",
        },
      });
    } catch (error) {
      res = "failed";
    }
    res = "success";
  } else {
    res = "no query";
  }

  return NextResponse.json({ res });
}
