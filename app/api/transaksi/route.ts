import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import nextBase64 from "next-base64";
import { transaksiProduk } from "@prisma/client";

// const Auth = nextBase64.encode(
//   `${process.env.NEXT_PUBLIC_MIDTRANS_SERVER_KEY}` + ":",
// );
// const fetchTrans = async (id: string) => {
//   const response = await fetch(
//     `${process.env.NEXT_PUBLIC_MIDTRANS_STATUS_URL}/${id}/status`,
//     {
//       method: "GET",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `Basic ${Auth}`,
//       },
//     },
//   );
//   const requestData = await response.json();
//   return requestData;
// };

export async function GET() {
  const session = await auth();
  let transactions: transaksiProduk[];
  if (session) {
    // const tr = await prisma.transaksiProduk.findMany({
    //   where: {
    //     idUser: session.user.id,
    //     statusBayar: "Menunggu Pembayaran",
    //     metodeBayar: "online",
    //   },
    // });
    // if (tr.length > 0) {
    //   tr.map(async (item) => {
    //     const transFetch = await fetchTrans(item.id);
    //     if (transFetch.status_code === "200") {
    //       try {
    //         await prisma.transaksiProduk.update({
    //           data: { statusBayar: "Lunas", pelunas: "midtrans" },
    //           where: { id: item.id },
    //         });
    //         const items = await prisma.items.findMany({
    //           where: { idTrans: item.id },
    //         });
    //         const allProduk = await prisma.produk.findMany();
    //         const allSize = await prisma.size.findMany();

    //         items.map(async (item) => {
    //           const pr = allProduk.filter(
    //             (data) => data.id === item.idProduk,
    //           )[0];
    //           const sz = allSize.filter((data) => data.id === item.idSize)[0];
    //           await prisma.itemTransaksi.create({
    //             data: {
    //               idUser: session.user.id || "",
    //               idTransaksi: item.id,
    //               title: pr.title,
    //               size: sz.title,
    //               berat: pr.berat,
    //               harga: pr.harga,
    //             },
    //           });
    //         });

    //         await prisma.items.updateMany({
    //           where: { idTrans: item.id },
    //           data: {
    //             isActive: false,
    //           },
    //         });
    //       } catch (error) {
    //         return { message: "failed" };
    //       }
    //     }
    //   });
    // }
    const updateTrans = await prisma.transaksiProduk.findMany({
      where: { idUser: session.user.id, statusBayar: { not: "pendahuluan" } },
      orderBy: { createdAt: "desc" },
    });
    transactions = updateTrans;
  } else {
    transactions = [];
  }
  const images = await prisma.imgProduk.findMany();
  let res;
  if (!session) {
    res = false;
  } else {
    res = true;
  }

  const myTelp = `${process.env.WA_NUMBER}`;

  return NextResponse.json({ session, transactions, images, res, myTelp });
}
