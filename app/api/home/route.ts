import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  const session = await auth();

  const pict = await prisma.gambar.findMany();
  const ytube = await prisma.youtube.findMany();

  const poster = pict.filter(
    (pos) => pos.kategori === "carousel" && pos.title === "posterHome",
  );
  const logoSponsorA = pict.filter(
    (spo) => spo.kategori === "carousel" && spo.title === "sponsorA",
  );
  const followUs = pict.filter(
    (fol) => fol.kategori === "followUs" && fol.title === "home",
  );

  const newsList = await prisma.artikel.findMany({
    orderBy: { createdAt: "desc" },
    take: 4,
  });

  const youtubeHome = ytube.filter(
    (yh) => yh.kategori === "home" && yh.title === "homeTV",
  )[0];
  const youtubeList = ytube.filter(
    (yl) => yl.kategori === "home" && yl.title === "footer",
  );

  const allItems = await prisma.items.findMany({
    where: { isActive: true, idCheckout: "", idTrans: "", idCart: "" },
  });

  const kategori = await prisma.kategoriProduk.findMany({
    where: { isActive: true },
  });
  const collabs = await prisma.collabsProduk.findMany({
    where: { isActive: true },
  });

  const allProducts = await prisma.produk.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
  });

  const newArivals = [];
  const prd = allProducts
    .filter((item) => item.hargaDisc == 0 && item.percentDisc == 0)
    .slice(0, 10);
  newArivals.push(...prd);

  const discProducts = [];
  const prdDisc = allProducts
    .filter((item) => item.hargaDisc != 0 || item.percentDisc != 0)
    .slice(0, 10);
  discProducts.push(...prdDisc);

  // const newArivals = await prisma.produk.findMany({
  //   orderBy: { createdAt: "desc" },
  //   take: 6,
  // });
  const imgProduk = await prisma.imgProduk.findMany();

  const homeStatement = await prisma.aboutus.findMany({
    where: { kategori: "order", title: "statement" },
  });

  const myTelp = `${process.env.WA_NUMBER}`;

  const payment = await prisma.gambar.findMany({
    where: { kategori: "payment" },
  });

  return NextResponse.json({
    session,
    poster,
    logoSponsorA,
    newsList,
    youtubeHome,
    youtubeList,
    followUs,
    allItems,
    imgProduk,
    kategori,
    collabs,
    newArivals,
    discProducts,
    homeStatement,
    myTelp,
    payment,
  });
}
