import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const { idKurir, titleEdit, priceEdit } = await req.json();
  const price = parseInt(priceEdit);
  let res;
  try {
    await prisma.kurir.update({
      where: { id: idKurir },
      data: {
        title: titleEdit,
        price,
      },
    });
    res = "success";
  } catch (error) {
    res = "failed";
  }
  return NextResponse.json({ res });
}
