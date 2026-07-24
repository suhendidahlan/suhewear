import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const { idCity, idCompany } = await req.json();
  const city = await prisma.city.findUnique({
    where: { id: idCity },
  });
  const province = await prisma.province.findUnique({
    where: { id: city?.idProvince },
  });

  let res;
  try {
    await prisma.kurir.create({
      data: {
        idProvince: province?.id || "",
        idCity,
        idCompany,
        title: "",
        price: 0,
      },
    });
    res = "success";
  } catch (error) {
    res = "failed";
  }
  return NextResponse.json({ res });
}
