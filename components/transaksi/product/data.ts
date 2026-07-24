import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataTransaksiProduk = async () => {
  try {
    const result = await prisma.transaksiProduk.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTransaksiProdukById = async (id: string) => {
  try {
    const result = await prisma.transaksiProduk.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
