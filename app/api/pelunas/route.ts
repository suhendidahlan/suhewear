import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const session = await auth();
  let user;
  let role;
  let akses;
  if (session) {
    const usr = await prisma.user.findUnique({
      where: { id: session.user.id },
    });
    user = usr;
    role = usr?.role;
  } else {
    user = {};
    role = "";
  }

  if (role === "admin" || role === "pelunas") {
    akses = true;
  } else {
    akses = false;
  }

  return NextResponse.json({
    user,
    akses,
  });
}
