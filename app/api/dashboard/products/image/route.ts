import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  let images;
  if (query) {
    const img = await prisma.imgProduk.findMany({
      where: { idProduk: query },
    });
    images = img;
  }
  // const img = async () => {
  //   try {
  //     if (query) {
  //       const result = await prisma.imgProduk.findMany({
  //         where: { idProduk: query },
  //       });
  //       return result;
  //     }
  //   } catch (error) {
  //     throw new Error("Failed to fetch images");
  //   }
  // };
  // const images = await img();

  return NextResponse.json({
    images,
  });
}
