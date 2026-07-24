import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { items, produk } from "@prisma/client";

export async function POST(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id") || "";
  const itemsDel = await req.json();

  let res;
  if (itemsDel) {
    itemsDel.map(async (dt: items) => {
      await prisma.items.update({
        data: {
          idCart: "",
        },
        where: { id: dt.id },
      });
      res = "ok";
    });
  }

  const setBack = "";

  return NextResponse.json({
    res,
    setBack,
  });
}
