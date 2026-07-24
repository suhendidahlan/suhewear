import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataCollabsProduk = async () => {
  try {
    const result = await prisma.collabsProduk.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataCollabsProdukById = async (id: string) => {
  try {
    const result = await prisma.collabsProduk.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
