import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataSubProduk = async () => {
  try {
    const result = await prisma.subProduk.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataSubProdukById = async (id: string) => {
  try {
    const result = await prisma.subProduk.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
