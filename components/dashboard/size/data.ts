import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataTipeSizeProduk = async () => {
  try {
    const result = await prisma.tipeSize.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataTipeSizeProdukById = async (id: string) => {
  try {
    const result = await prisma.tipeSize.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataSizeProdukByIdTipe = async (id: string) => {
  try {
    const result = await prisma.size.findMany({
      orderBy: { createdAt: "desc" }, where: {idTipeSize: id}
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataSizeProdukById = async (id: string) => {
  try {
    const result = await prisma.size.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

