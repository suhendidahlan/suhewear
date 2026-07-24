import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { transaksiProduk } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  const session = await auth();
  const transaksi = await prisma.transaksiProduk.findMany({
    where: { statusBayar: "Lunas" },
    orderBy: { createdAt: "desc" },
  });
  let preOrder: transaksiProduk[];
  let onProcess: transaksiProduk[];
  let onDeliver: transaksiProduk[];
  let completed: transaksiProduk[];
  let refund: transaksiProduk[];

  if (transaksi.length > 0) {
    const preO = transaksi.filter((pr) => pr.updateKirim === "belum");
    preOrder = preO;
    const onPr = transaksi.filter(
      (onP) =>
        onP.updateKirim === "Sedang Diproses" ||
        onP.updateKirim === "Sedang Dikemas",
    );
    onProcess = onPr;
    const onDel = transaksi.filter(
      (del) => del.updateKirim === "Sedang Dikirim",
    );
    onDeliver = onDel;
    const comp = transaksi.filter((com) => com.updateKirim === "Delivered");
    completed = comp;
    const ref = transaksi.filter(
      (rf) => rf.updateKirim === "Retur" || rf.updateKirim === "Refund",
    );
    refund = ref;
  } else {
    preOrder = [];
    onProcess = [];
    onDeliver = [];
    completed = [];
    refund = [];
  }

  const images = await prisma.imgProduk.findMany();
  const size = await prisma.size.findMany();
  const items = await prisma.items.findMany({
    where: { isActive: false },
  });
  const produk = await prisma.produk.findMany({
    where: { isActive: true },
  });
  const users = await prisma.user.findMany({
    where: { isActive: true, role: "user" },
  });

  return NextResponse.json({
    session,
    users,
    preOrder,
    onProcess,
    onDeliver,
    completed,
    refund,
    images,
    size,
    items,
    produk,
    transaksi,
  });
}
