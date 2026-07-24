import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { produk } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const category = searchParams.get("category") || "";
  const query = searchParams.get("search") || "";
  const session = await auth();

  const allItems = await prisma.items.findMany({
    where: { isActive: true, idCheckout: "", idTrans: "", idCart: "" },
  });
  const allProduk = await prisma.produk.findMany({
    where: { isActive: true },
  });

  const products: produk[] = [];
  let judul;
  let lowestPrice;
  let highestPrice;
  if (category === "featured") {
    const kategori = await prisma.kategoriProduk.findUnique({
      where: { id: query },
    });
    const pr = allProduk.filter(
      (item) => item.idKategoriProduk === kategori?.id,
    );
    products.push(...pr);
    judul = kategori?.title;
    if (pr.length > 0) {
      const hP = pr.sort((a, b) => b.harga - a.harga)[0];
      const lP = pr.sort((a, b) => a.harga - b.harga)[0];
      highestPrice = hP.harga;
      lowestPrice = lP.harga;
    } else {
      highestPrice = 0;
      lowestPrice = 0;
    }
  } else if (category === "shop now") {
    const kategori = await prisma.jenisProduk.findUnique({
      where: { id: query },
    });
    const pr = allProduk.filter((item) => item.idJenisProduk === kategori?.id);
    products.push(...pr);
    judul = kategori?.title;
    if (pr.length > 0) {
      const hP = pr.sort((a, b) => b.harga - a.harga)[0];
      const lP = pr.sort((a, b) => a.harga - b.harga)[0];
      highestPrice = hP.harga;
      lowestPrice = lP.harga;
    } else {
      highestPrice = 0;
      lowestPrice = 0;
    }
  } else if (category === "collabs") {
    const kategori = await prisma.collabsProduk.findUnique({
      where: { id: query },
    });
    const pr = allProduk.filter(
      (item) => item.idCollabsProduk === kategori?.id,
    );
    products.push(...pr);
    judul = kategori?.title;
    if (pr.length > 0) {
      const hP = pr.sort((a, b) => b.harga - a.harga)[0];
      const lP = pr.sort((a, b) => a.harga - b.harga)[0];
      highestPrice = hP.harga;
      lowestPrice = lP.harga;
    } else {
      highestPrice = 0;
      lowestPrice = 0;
    }
  } else if (category === "sub") {
    const kategori = await prisma.subProduk.findUnique({
      where: { id: query },
    });
    const pr = allProduk.filter((item) => item.idSubProduk === kategori?.id);
    products.push(...pr);
    judul = kategori?.title;
    if (pr.length > 0) {
      const hP = pr.sort((a, b) => b.harga - a.harga)[0];
      const lP = pr.sort((a, b) => a.harga - b.harga)[0];
      highestPrice = hP.harga;
      lowestPrice = lP.harga;
    } else {
      highestPrice = 0;
      lowestPrice = 0;
    }
  } else {
    if (query === "all") {
      const prd = allProduk.filter(
        (item) => item.hargaDisc == 0 && item.percentDisc == 0,
      );
      products.push(...prd);
      judul = "All Products";
      if (prd.length > 0) {
        const hP = prd.sort((a, b) => b.harga - a.harga)[0];
        const lP = prd.sort((a, b) => a.harga - b.harga)[0];
        highestPrice = hP.harga;
        lowestPrice = lP.harga;
      } else {
        highestPrice = 0;
        lowestPrice = 0;
      }
    } else if (query === "disc") {
      const prd = allProduk.filter(
        (item) => item.hargaDisc != 0 || item.percentDisc != 0,
      );
      products.push(...prd);
      judul = "Discount Price";
      if (prd.length > 0) {
        const hP = prd.sort((a, b) => b.harga - a.harga)[0];
        const lP = prd.sort((a, b) => a.harga - b.harga)[0];
        highestPrice = hP.harga;
        lowestPrice = lP.harga;
      } else {
        highestPrice = 0;
        lowestPrice = 0;
      }
    } else if (query === "search") {
      const prd = allProduk.filter((item) => item.isActive == true);
      products.push(...prd);
      judul = "Search";
      if (prd.length > 0) {
        const hP = prd.sort((a, b) => b.harga - a.harga)[0];
        const lP = prd.sort((a, b) => a.harga - b.harga)[0];
        highestPrice = hP.harga;
        lowestPrice = lP.harga;
      } else {
        highestPrice = 0;
        lowestPrice = 0;
      }
    }
  }

  const imgProduk = await prisma.imgProduk.findMany();

  return NextResponse.json({
    session,
    allItems,
    products,
    judul,
    imgProduk,
    highestPrice,
    lowestPrice,
  });
}
