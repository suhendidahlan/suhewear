import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import nextBase64 from "next-base64";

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

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const email = searchParams.get("email");
  const session = await auth();
  let transactions;
  if (email) {
    // const tr = await prisma.transaksiProduk.findMany({
    //   where: { idUser: email, statusBayar: "Menunggu Pembayaran" },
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
    //               idUser: email || "",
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
      where: { idUser: email, statusBayar: { not: "pendahuluan" } },
    });
    transactions = updateTrans;
  } else {
    transactions = {};
  }
  const images = await prisma.imgProduk.findMany();
  const myTelp = `${process.env.WA_NUMBER}`;

  return NextResponse.json({ session, transactions, images, myTelp });
}
