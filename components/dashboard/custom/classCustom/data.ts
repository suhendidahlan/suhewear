import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataClassCus = async () => {
  try {
    const result = await prisma.classCus.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataClassCusById = async (id: string) => {
  try {
    const result = await prisma.classCus.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
export const getDataClassCusByIdJenis = async (id: string) => {
  try {
    const result = await prisma.classCus.findMany({
      where: { idJenisCus: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
