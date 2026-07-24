"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataInfoById } from "./data";

//SCHEMA

const UploadSchema = z.object({
  kategori: z.string().min(1),
  title: z.string().min(1),
  subTitle: z.string().min(1),
  isi: z.string().min(1),
  link: z.string().min(1),
});

const EditSchema = z.object({
  subTitle: z.string().min(1),
  isi: z.string().min(1),
  link: z.string().min(1),
});

//STORE

export const storeDataInfo = async (prevState: unknown, formData: FormData) => {
  const validatedFields = UploadSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { kategori, title, subTitle, isi, link } = validatedFields.data;

  try {
    await prisma.aboutus.create({
      data: {
        kategori,
        title,
        subTitle,
        isi,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/info/${link}`);
};

//EDIT

//Update Image

export const updateDataInfo = async (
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

  const data = await getDataInfoById(id);
  if (!data) return { message: "No Data Found" };

  const { subTitle, isi, link } = validatedFields.data;

  try {
    await prisma.aboutus.update({
      data: {
        subTitle,
        isi,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/info/${link}`);
};

//DELETE

//Delete Image

export const deleteDataInfo = async (id: string) => {
  const data = await getDataInfoById(id);
  if (!data) return { message: "No data found" };

  try {
    await prisma.aboutus.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
