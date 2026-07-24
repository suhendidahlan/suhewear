import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  let res;
  if (query) {
    try {
      await prisma.transaksiProduk.update({
        where: { id: query },
        data: {
          statusBayar: "Gagal",
        },
      });
      await prisma.items.updateMany({
        where: { idTrans: query },
        data: {
          idTrans: "",
        },
      });
      res = "success";
    } catch (error) {
      res = "failed";
    }
  }

  return NextResponse.json({
    res,
  });
}
