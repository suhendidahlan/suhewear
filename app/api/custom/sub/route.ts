import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idJenis = searchParams.get("idJenisCus");
  const query = searchParams.get("search");
  const session = await auth();
  let jenis;
  let kelas;
  let sub;
  let list;
  let mySub;
  if (idJenis && query) {
    const jns = await prisma.jenisCus.findUnique({
      where: { id: idJenis },
    });
    jenis = jns;
    const classCus = await prisma.classCus.findMany({
      where: { idJenisCus: idJenis },
    });
    kelas = classCus;
    const subClass = await prisma.subClassCus.findMany({
      where: { idJenisCus: idJenis },
    });
    sub = subClass;
    const ls = await prisma.listSubClassCus.findMany({
      where: { idSubClassCus: query },
    });
    list = ls;
    const myS = await prisma.subClassCus.findUnique({
      where: { id: query },
    });
    mySub = myS;
  }

  return NextResponse.json({
    session,
    jenis,
    kelas,
    sub,
    list,
    mySub,
  });
}
