import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET() {
  const session = await auth();
  const images = await prisma.imgProduk.findMany();

  return NextResponse.json({ session, images });
}
