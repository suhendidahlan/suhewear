import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { produk } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idCity = searchParams.get("idCity") || "";

  let kurir;
  let kotaKurir;
  if (idCity) {
    const ls = await prisma.kurir.findMany({
      where: { idCity },
    });
    kurir = ls;
    const kota = await prisma.city.findUnique({
      where: { id: idCity },
    });
    kotaKurir = kota;
  } else {
    kurir = {};
  }

  return NextResponse.json({
    kurir,
    kotaKurir,
  });
}
