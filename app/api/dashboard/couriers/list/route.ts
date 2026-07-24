import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  // const idCity = searchParams.get("idCity") || "";
  // const idCompany = searchParams.get("idCompany") || "";
  const session = await auth();
  const province = await prisma.province.findMany();
  const city = await prisma.city.findMany();
  const company = await prisma.company.findMany();
  const kurir = await prisma.kurir.findMany();

  return NextResponse.json({
    province,
    city,
    company,
    kurir,
  });
}
