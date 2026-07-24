import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function POST(req: NextRequest) {
  const { idTrans, statusKirim, resi } = await req.json();
  let res;
  if (idTrans !== "") {
    try {
      await prisma.transaksiProduk.update({
        data: {
          updateKirim: statusKirim,
          resi,
        },
        where: {
          id: idTrans,
        },
      });
    } catch (error) {
      res = "failed";
    }
    res = "success";
  }

  return NextResponse.json({
    res,
  });
}
