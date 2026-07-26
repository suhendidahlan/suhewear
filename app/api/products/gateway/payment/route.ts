import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import nextBase64 from "next-base64";
import nodemailer from "nodemailer";
import { sendMailNonCash } from "@/components/transaksi/product/sendMailNonCash";
import { rupiah } from "@/components/pageComponent/intl/intl";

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

    // SEND MAIL
    const subject = "SUHE Store & Apparel";
    const text = "SUHE Store Order";

    var transporter = nodemailer.createTransport({
      service: process.env.NODEMAILER_SERVICE,
      secure: true,
      auth: {
        user: process.env.NODEMAILER_USER,
        pass: process.env.NODEMAILER_PASSWORD,
      },
      from: process.env.NODEMAILER_USER,
    });

    await transporter.sendMail({
      from: process.env.NODEMAILER_USER,
      to: "suheweardotcom@gmail.com",
      // envelope: {
      //   from: "Daemon <apparel@suheapp.com>", // used as MAIL FROM: address for SMTP
      //   to: email, // used as RCPT TO: address for SMTP
      // },
      subject: subject,
      text: text,
      html: `<!doctype html>
                  <html lang="id">
                    <head>
                      <meta charset="UTF-8" />
                      <meta name="robots" content="noindex" />
                      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                      <title>Contoh Tag HTML Lengkap</title>
                    </head>
                    <body>
                      <div style="font-family: Arial, sans-serif; padding: 20px">
                          <h2>Order Masuk !</h2>
                          <p>Detail Transactions:</p>
                          <br />
                          <br />
                          <p>ID: ${trans?.id}</p>
                          <p>Title: ${trans?.title}</p>
                          <p>Total: ${rupiah.format(trans?.total || 0)}</p>
                          <br />
                          <br />
                          <p>Nama: ${trans?.nama}</p>
                          <p>Email: ${trans?.email}</p>
                          <p>No Telp: ${trans?.noTelp}</p>
                      </div>
                    </body>
                  </html>`,
    });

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
