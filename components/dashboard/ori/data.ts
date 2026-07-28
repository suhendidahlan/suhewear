import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataOri = async () => {
  try {
    const result = await prisma.ori.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataOriById = async (id: string) => {
  try {
    const result = await prisma.ori.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
