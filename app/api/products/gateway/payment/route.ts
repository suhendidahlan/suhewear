import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import nextBase64 from "next-base64";
import nodemailer from "nodemailer";
import { sendMailNonCash } from "@/components/transaksi/product/sendMailNonCash";

export const GET = async (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  const session: any = await auth();
  const id = searchParams.get("search") || "";
  const code = searchParams.get("code") || "";
  const status = searchParams.get("status") || "";

  const Auth = nextBase64.encode(
    `${process.env.NEXT_PUBLIC_MIDTRANS_SERVER_KEY}` + ":",
  );

  let updateStatus;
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
  console.log(requestData);

  updateStatus = requestData.status_code;

  const trans = await prisma.transaksiProduk.findUnique({
    where: { id },
  });

  let res;

  if (status === "settlement" || requestData.status_code === "200") {
    await prisma.transaksiProduk.update({
      where: { id },
      data: {
        statusBayar: "Lunas",
        pelunas: "midtrans",
      },
    });

    const items = await prisma.items.findMany({
      where: { idTrans: id },
    });

    const allProduk = await prisma.produk.findMany();
    const allSize = await prisma.size.findMany();

    items.map(async (item) => {
      const pr = allProduk.filter((data) => data.id === item.idProduk)[0];
      const sz = allSize.filter((data) => data.id === item.idSize)[0];
      await prisma.itemTransaksi.create({
        data: {
          idUser: trans?.idUser || "",
          idTransaksi: id,
          title: pr.title,
          size: sz.title,
          berat: pr.berat,
          harga: pr.harga,
        },
      });
    });

    await prisma.items.updateMany({
      where: { idTrans: id },
      data: {
        isActive: false,
      },
    });

    //SEND MAIL

    // const pesan: string =
    //   "Silahkan klik link berikut ini, untuk mengakses tiket online anda:" +
    //   process.env.SUHE_APPAREL_URL +
    //   "/ticket/ticketing/" +
    //   trans?.id;

    // const subject = "SBC FUTSAL 2025 TICKET";
    // const text = "SBC FUTSAL 2025 WITH SUPPORTIVE 4.0";
    // const fileSendMail = {
    //   pesan: pesan,
    //   email: trans?.email || "",
    //   subject: subject,
    //   text: text,
    // };
    // await sendMailNonCash(fileSendMail);

    res = "success";
  } else {
    await prisma.transaksiProduk.update({
      where: { id },
      data: { statusBayar: "Gagal" },
    });

    res = "fail";
  }
  const images = await prisma.imgProduk.findMany();

  return NextResponse.json({ session, updateStatus, res, images, trans });
};
