import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataSubClassCus = async () => {
  try {
    const result = await prisma.subClassCus.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataSubClassCusById = async (id: string) => {
  try {
    const result = await prisma.subClassCus.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
export const getDataSubClassCusByIdClass = async (id: string) => {
  try {
    const result = await prisma.subClassCus.findMany({
      where: { idClassCus: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
