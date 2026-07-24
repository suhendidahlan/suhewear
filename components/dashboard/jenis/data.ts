import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataJenisProduk = async () => {
  try {
    const result = await prisma.jenisProduk.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataJenisProdukById = async (id: string) => {
  try {
    const result = await prisma.jenisProduk.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
