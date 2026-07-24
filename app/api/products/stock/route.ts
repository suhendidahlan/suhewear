import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idSize = searchParams.get("idSize") || "";
  const idProduk = searchParams.get("idProduct") || "";

  const items = await prisma.items.findMany({
    where: { idSize, idProduk },
  });
  const stock = await prisma.items.findMany({
    where: { idSize, idProduk, isActive: true },
  });
  const sold = await prisma.items.findMany({
    where: { idSize, idProduk, isActive: false },
  });

  return NextResponse.json({ items, stock, sold });
}
