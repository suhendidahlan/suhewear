import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  const session = await auth();
  let jenis;
  let kelas;
  let sub;
  let terms;
  if (query) {
    const jns = await prisma.jenisCus.findUnique({
      where: { id: query },
    });
    jenis = jns;
    const classCus = await prisma.classCus.findMany({
      where: { idJenisCus: query },
    });
    kelas = classCus;
    const subClass = await prisma.subClassCus.findMany({
      where: { idJenisCus: query },
    });
    sub = subClass;
    terms = await prisma.aboutus.findMany({
      where: { kategori: "order", title: "customTerm" },
    });
  }

  return NextResponse.json({
    session,
    jenis,
    kelas,
    sub,
    terms,
  });
}
