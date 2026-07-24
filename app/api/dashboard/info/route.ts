import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const GET = async (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id");
  let info;
  if (id) {
    info = await prisma.aboutus.findUnique({
      where: { id },
    });
  }

  return NextResponse.json({ info });
};
