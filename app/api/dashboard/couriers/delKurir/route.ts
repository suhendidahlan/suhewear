import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const { idKurir } = await req.json();
  let res;
  try {
    await prisma.kurir.delete({
      where: { id: idKurir },
    });
    res = "success";
  } catch (error) {
    res = "failed";
  }
  return NextResponse.json({ res });
}
