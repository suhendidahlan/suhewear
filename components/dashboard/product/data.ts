import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataProduct = async () => {
  try {
    const result = await prisma.produk.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataProductById = async (id: string) => {
  try {
    const result = await prisma.produk.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataImgProduk = async () => {
  try {
    const result = await prisma.imgProduk.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataImgProdukByIdProduk = async (id: string) => {
  try {
    const result = await prisma.imgProduk.findMany({
      orderBy: { createdAt: "desc" },
      where: { idProduk: id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataImgProdukById = async (id: string) => {
  try {
    const result = await prisma.imgProduk.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
