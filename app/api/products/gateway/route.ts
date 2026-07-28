import { NextRequest, NextResponse } from "next/server";
import midtransClient from "midtrans-client";
import { prisma } from "@/lib/prisma";

let snap = new midtransClient.Snap({
  isProduction: false,
  serverKey: process.env.NEXT_PUBLIC_MIDTRANS_SERVER_KEY,
});

const truncate = (id: string) => {
  try {
    const result = id?.length > 48 ? `${id.substring(0, 44)}...` : id;
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id") || "";
  const trans = await prisma.transaksiProduk.findUnique({
    where: { id },
  });
  const title = truncate(trans?.title || "");

  let parameter = {
    transaction_details: {
      order_id: trans?.id,
      gross_amount: trans?.total,
    },
    item_details: [
      {
        price: trans?.total,
        quantity: 1,
        name: title,
        category: "product",
        brand: "SUHE Apparel",
      },
    ],
    customer_details: {
      first_name: trans?.nama,
      email: trans?.email,
      phone: trans?.noTelp,
    },
    callbacks: {
      finish: `${process.env.SUHE_APPAREL_URL}/transaksi/products/statusPayment`,
      unfinish: `${process.env.SUHE_APPAREL_URL}/transaksi/products/statusPayment`,
      error: `${process.env.SUHE_APPAREL_URL}/transaksi/products/statusPayment`,
    },
  };

  const token = await snap.createTransactionToken(parameter);

  return NextResponse.json({ token });
}
