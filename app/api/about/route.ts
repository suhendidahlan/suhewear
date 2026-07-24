import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const about = await prisma.aboutus.findMany({
    orderBy: { createdAt: "asc" },
  });
  const exoff = await prisma.boardCommittee.findMany({
    where: { kategori: "pt" },
    orderBy: { createdAt: "asc" },
  });
  const crew = await prisma.boardCommittee.findMany({
    where: { kategori: "panitia" },
    orderBy: { createdAt: "asc" },
  });
  const vol = await prisma.boardCommittee.findMany({
    where: { kategori: "volunteer" },
    orderBy: { createdAt: "asc" },
  });
  const session = await auth();
  const user = session?.user;
  const role = user ? user.role : "user";
  const images = await prisma.imgProduk.findMany();
  return NextResponse.json({ about, exoff, crew, vol, user, role, images });
}
