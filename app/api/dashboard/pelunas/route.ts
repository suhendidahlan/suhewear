import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import nodemailer from "nodemailer";
import { rupiah } from "@/components/pageComponent/intl/intl";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idTrans = searchParams.get("search");
  let res;
  if (idTrans) {
    const myTrans = await prisma.transaksiProduk.findUnique({
      where: { id: idTrans },
    });
    if (myTrans) {
      try {
        await prisma.transaksiProduk.update({
          where: { id: idTrans },
          data: {
            statusBayar: "Lunas",
            pelunas: "manual",
          },
        });
        const items = await prisma.items.findMany({
          where: { idTrans },
        });
        const allProduk = await prisma.produk.findMany();
        const allSize = await prisma.size.findMany();
        items.map(async (item) => {
          const pr = allProduk.filter((data) => data.id === item.idProduk)[0];
          const sz = allSize.filter((data) => data.id === item.idSize)[0];
          await prisma.itemTransaksi.create({
            data: {
              idUser: myTrans?.idUser || "",
              idTransaksi: myTrans.id,
              title: pr.title,
              size: sz.title,
              berat: pr.berat,
              harga: pr.harga,
            },
          });
        });
        await prisma.items.updateMany({
          where: { idTrans },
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
                              <p>ID: ${idTrans}</p>
                              <p>Title: ${myTrans.title}</p>
                              <p>Total: ${rupiah.format(myTrans.total)}</p>
                              <br />
                              <br />
                              <p>Nama: ${myTrans.nama}</p>
                              <p>Email: ${myTrans.email}</p>
                              <p>No Telp: ${myTrans.noTelp}</p>
                            </div>
                          </body>
                        </html>`,
        });
      } catch (error) {
        res = "failed";
      }
      res = "success";
    } else {
      res = "no trans";
    }
  } else {
    res = "no query";
  }

  return NextResponse.json({ res });
}
