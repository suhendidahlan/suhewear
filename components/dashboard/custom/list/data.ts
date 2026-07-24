import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataListCus = async () => {
  try {
    const result = await prisma.listSubClassCus.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataListCusById = async (id: string) => {
  try {
    const result = await prisma.listSubClassCus.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
export const getDataListCusByIdSubClass = async (id: string) => {
  try {
    const result = await prisma.listSubClassCus.findMany({
      where: { idSubClassCus: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
