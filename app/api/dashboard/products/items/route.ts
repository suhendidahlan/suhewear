import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { items, size } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  let size: size[];
  let items: items[];
  if (query) {
    const prd = await prisma.produk.findUnique({
      where: { id: query },
    });
    if (prd) {
      size = await prisma.size.findMany({
        where: { idTipeSize: prd.idTipeSize },
      });
      items = await prisma.items.findMany({
        where: { idProduk: query },
      });
    } else {
      size = [];
      items = [];
    }
  } else {
    size = [];
    items = [];
  }

  return NextResponse.json({
    size,
    items,
  });
}
