import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET() {
  const session = await auth();
  let user;
  if (session) {
    const usr = await prisma.user.findUnique({
      where: { id: session.user.id },
    });
    user = usr;
  } else {
    user = {};
  }
  const images = await prisma.imgProduk.findMany();

  return NextResponse.json({ session, user, images });
}
