"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createFile, deleteFile } from "@/lib/s3client/s3client";
import { getDataProvinceById } from "../data";

//SCHEMA

const UploadSchema = z.object({
  title: z.string().min(1),
  kode: z.string().min(1),
});

const EditSchema = z.object({
  title: z.string().min(1),
  kode: z.string().min(1),
});

//STORE

export const storeDataProvince = async (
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

  const { title, kode } = validatedFields.data;

  try {
    await prisma.province.create({
      data: {
        title,
        kode,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect("/dashboard/courier/province");
};

//EDIT

//Update Image

export const updateDataProvince = async (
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

  const data = await getDataProvinceById(id);
  if (!data) return { message: "No Data Found" };

  const { title, kode } = validatedFields.data;

  try {
    await prisma.province.update({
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
  redirect("/dashboard/courier/province");
};

//DELETE

//Delete Image

export const deleteDataProvince = async (id: string) => {
  const data = await getDataProvinceById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.kurir.deleteMany({
      where: { idProvince: id },
    });
    await prisma.city.deleteMany({
      where: { idProvince: id },
    });
    await prisma.province.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
