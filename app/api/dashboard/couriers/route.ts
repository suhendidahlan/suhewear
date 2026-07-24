import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idCity = searchParams.get("idCity") || "";
  const idCompany = searchParams.get("idCompany") || "";
  const session = await auth();

  const list = await prisma.kurir.findMany({
    where: { idCity, idCompany },
  });
  const companies = await prisma.company.findMany();
  const city = await prisma.city.findUnique({
    where: { id: idCity },
  });

  return NextResponse.json({
    list,
    companies,
    city,
  });
}
