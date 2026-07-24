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
    (pos) => pos.kategori === "carousel" && pos.title === "posterCustom",
  );
  const logoSponsorA = pict.filter(
    (spo) => spo.kategori === "carousel" && spo.title === "sponsorA",
  );
  const followUs = pict.filter(
    (fol) => fol.kategori === "followUs" && fol.title === "custom",
  );

  const youtubeHome = ytube.filter(
    (yh) => yh.kategori === "home" && yh.title === "homeTV",
  )[0];
  const youtubeList = ytube.filter(
    (yl) => yl.kategori === "home" && yl.title === "footer",
  );

  const jenis = await prisma.jenisCus.findMany({});

  const collabs = await prisma.collabsProduk.findMany({
    where: { isActive: true },
  });

  const customStatement = await prisma.aboutus.findMany({
    where: { kategori: "order", title: "customStatement" },
  });

  return NextResponse.json({
    session,
    jenis,
    poster,
    logoSponsorA,
    youtubeHome,
    youtubeList,
    followUs,
    collabs,
    customStatement,
  });
}
