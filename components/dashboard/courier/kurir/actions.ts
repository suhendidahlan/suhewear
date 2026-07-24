"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createFile, deleteFile } from "@/lib/s3client/s3client";
import {
  getDataCityById,
  getDataKurirById,
  getDataProvinceById,
} from "../data";

//SCHEMA

const UploadSchema = z.object({
  idCity: z.string().min(1),
  idCompany: z.string().min(1),
  title: z.string().min(1),
  price: z.coerce.number(),
});

const EditSchema = z.object({
  title: z.string().min(1),
  price: z.coerce.number(),
});

//STORE

export const storeDataKurir = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = UploadSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idCity, idCompany, title, price } = validatedFields.data;
  const city = await getDataCityById(idCity);

  try {
    await prisma.kurir.create({
      data: {
        idProvince: city?.idProvince || "",
        idCity,
        idCompany,
        title,
        price,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(
    `/dashboard/courier/kurir/list?idCity=${idCity}&idCompany=${idCompany}`,
  );
};

//EDIT

//Update Image

export const updateDataKurir = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataKurirById(id);
  if (!data) return { message: "No Data Found" };

  const { title, price } = validatedFields.data;

  try {
    await prisma.kurir.update({
      data: {
        title,
        price,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(
    `/dashboard/courier/kurir/list?idCity=${data.idCity}&idCompany=${data.idCompany}`,
  );
};

//DELETE

//Delete Image

export const deleteDataKurir = async (id: string) => {
  const data = await getDataKurirById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.kurir.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
