import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataInfoById = async (id: string) => {
  try {
    const result = await prisma.aboutus.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
// SPONSORS LIST LOGO

export const getDataInfoOrder = async (id: string) => {
  try {
    const result = await prisma.aboutus.findMany({
      where: { kategori: "order", title: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
