import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataJenisCus = async () => {
  try {
    const result = await prisma.jenisCus.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataJenisCusById = async (id: string) => {
  try {
    const result = await prisma.jenisCus.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
export const getDataJenisCusByIdCategory = async (id: string) => {
  try {
    const result = await prisma.jenisCus.findMany({
      where: { idCategoryCus: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
