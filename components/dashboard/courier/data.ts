import { prisma } from "@/lib/prisma";
import { wait } from "@/lib/loading";

export const getDataProvince = async () => {
  try {
    const result = await prisma.province.findMany({
      orderBy: { title: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataProvinceById = async (id: string) => {
  try {
    const result = await prisma.province.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataCity = async () => {
  try {
    const result = await prisma.city.findMany({
      orderBy: { title: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataCityById = async (id: string) => {
  try {
    const result = await prisma.city.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataCityByIdProvince = async (id: string) => {
  try {
    const result = await prisma.city.findMany({
      where: { idProvince: id },
      orderBy: { title: "asc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataCompany = async () => {
  try {
    const result = await prisma.company.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataCompanyById = async (id: string) => {
  try {
    const result = await prisma.company.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKurir = async () => {
  try {
    const result = await prisma.kurir.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getDataKurirById = async (id: string) => {
  try {
    const result = await prisma.kurir.findUnique({
      where: { id },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
