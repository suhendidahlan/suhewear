import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  let list;
  if (query) {
    const trans = await prisma.transaksiProduk.findUnique({
      where: { id: query },
    });
    list = trans;
  }
  const session = await auth();
  const images = await prisma.imgProduk.findMany();
  const myTelp = `${process.env.WA_NUMBER}`;

  return NextResponse.json({
    list,
    session,
    images,
    myTelp,
  });
}
