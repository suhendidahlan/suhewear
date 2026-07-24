"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createFile, deleteFile } from "@/lib/s3client/s3client";
import { getDataClassCusById } from "../classCustom/data";
import { getDataSubClassCusById, getDataSubClassCusByIdClass } from "./data";

//SCHEMA

const UploadSchema = z.object({
  idClassCus: z.string().min(1),
  title: z.string().min(1),
  subTitle: z.string().min(1),
});

const EditSchema = z.object({
  title: z.string().min(1),
  subTitle: z.string().min(1),
});

//STORE

export const storeData = async (prevState: unknown, formData: FormData) => {
  const validatedFields = UploadSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { title, subTitle, idClassCus } = validatedFields.data;
  const klas = await getDataClassCusById(idClassCus);
  if (!klas) return { message: "failed to fetch" };

  try {
    await prisma.subClassCus.create({
      data: {
        idCategoryCus: klas.idCategoryCus,
        idJenisCus: klas.idJenisCus,
        idClassCus,
        title,
        subTitle,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/custom/subClassCustom/${idClassCus}`);
};

//EDIT

//Update Image

export const updateData = async (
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

  const data = await getDataSubClassCusById(id);
  if (!data) return { message: "No Data Found" };

  const { title, subTitle } = validatedFields.data;

  try {
    await prisma.subClassCus.update({
      data: {
        title,
        subTitle,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/custom/subClassCustom/${data.idClassCus}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataSubClassCusById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.subClassCus.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
