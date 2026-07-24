"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createFile, deleteFile } from "@/lib/s3client/s3client";
import { getDataCityById, getDataProvinceById } from "../data";

//SCHEMA

const UploadSchema = z.object({
  idProvince: z.string().min(1),
  title: z.string().min(1),
  kode: z.string().min(1),
});

const EditSchema = z.object({
  idProvince: z.string().min(1),
  title: z.string().min(1),
  kode: z.string().min(1),
});

//STORE

export const storeDataCity = async (prevState: unknown, formData: FormData) => {
  const validatedFields = UploadSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idProvince, title, kode } = validatedFields.data;

  try {
    await prisma.city.create({
      data: {
        idProvince,
        title,
        kode,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/courier/province/city/${idProvince}`);
};

//EDIT

//Update Image

export const updateDataCity = async (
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

  const data = await getDataCityById(id);
  if (!data) return { message: "No Data Found" };

  const { idProvince, title, kode } = validatedFields.data;

  try {
    await prisma.city.update({
      data: {
        title,
        kode,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/courier/province/city/${idProvince}`);
};

//DELETE

//Delete Image

export const deleteDataCity = async (id: string) => {
  const data = await getDataCityById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.kurir.deleteMany({
      where: { idCity: id },
    });
    await prisma.city.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
