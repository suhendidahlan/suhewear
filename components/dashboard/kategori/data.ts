import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataKategoriProduk = async () => {
  try {
    const result = await prisma.kategoriProduk.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKategoriProdukById = async (id: string) => {
  try {
    const result = await prisma.kategoriProduk.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
