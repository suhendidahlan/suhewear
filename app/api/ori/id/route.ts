import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  let myOri;
  if (query) {
    myOri = await prisma.ori.findUnique({
      where: { id: query },
    });
  }
  const session = await auth();
  const images = await prisma.imgProduk.findMany();

  return NextResponse.json({ session, images, myOri });
}
