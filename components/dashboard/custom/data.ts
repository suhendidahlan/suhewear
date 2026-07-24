import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataCategoryCus = async () => {
  try {
    const result = await prisma.categoryCus.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataCategoryCusById = async (id: string) => {
  try {
    const result = await prisma.categoryCus.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
