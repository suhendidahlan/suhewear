import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import nextBase64 from "next-base64";

const Auth = nextBase64.encode(
  `${process.env.NEXT_PUBLIC_MIDTRANS_SERVER_KEY}` + ":",
);
const fetchTrans = async (id: string) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_MIDTRANS_STATUS_URL}/${id}/status`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Basic ${Auth}`,
      },
    },
  );
  const requestData = await response.json();
  return requestData;
};

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  let list;
  if (query) {
    const trans = await prisma.transaksiProduk.findUnique({
      where: { id: query },
    });
    const transFetch = await fetchTrans(query);
    if (transFetch.status_code === "200") {
      try {
        await prisma.transaksiProduk.update({
          data: { statusBayar: "Lunas", pelunas: "midtrans" },
          where: { id: query },
        });
        const items = await prisma.items.findMany({
          where: { idTrans: query },
        });
        const allProduk = await prisma.produk.findMany();
        const allSize = await prisma.size.findMany();

        items.map(async (item) => {
          const pr = allProduk.filter((data) => data.id === item.idProduk)[0];
          const sz = allSize.filter((data) => data.id === item.idSize)[0];
          await prisma.itemTransaksi.create({
            data: {
              idUser: trans?.idUser || "",
              idTransaksi: item.id,
              title: pr.title,
              size: sz.title,
              berat: pr.berat,
              harga: pr.harga,
            },
          });
        });
        await prisma.items.updateMany({
          where: { idTrans: query },
          data: {
            isActive: false,
          },
        });
      } catch (error) {
        return { message: "failed" };
      }
      list = await prisma.transaksiProduk.findUnique({
        where: { id: query },
      });
    } else {
      list = trans;
    }
  }
  const session = await auth();
  const images = await prisma.imgProduk.findMany();
  const myTelp = `${process.env.WA_NUMBER}`;

  return NextResponse.json({
    list,
    session,
    images,
    myTelp,
  });
}
