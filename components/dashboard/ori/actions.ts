"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataOriById } from "./data";

//SCHEMA

const LoginSchema = z.object({
  idNumber: z.string().min(1),
});

const UploadSchema = z.object({
  title: z.string().min(1),
  year: z.string().min(1),
  madeIn: z.string().min(1),
  productBy: z.string().min(1),
});

const EditSchema = z.object({
  title: z.string().min(1),
  year: z.string().min(1),
  madeIn: z.string().min(1),
  productBy: z.string().min(1),
});

export const loginOri = async (prevState: unknown, formData: FormData) => {
  const validatedFields = LoginSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idNumber } = validatedFields.data;
  const data = await prisma.ori.findUnique({
    where: { idOri: idNumber },
  });
  if (data) {
    return redirect(`/ori/${data.id}`);
  } else {
    return { message: "ID Number Tidak Sesuai." };
  }
};

//STORE

export const storeDataOri = async (prevState: unknown, formData: FormData) => {
  const validatedFields = UploadSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { title, year, madeIn, productBy } = validatedFields.data;

  const token = Math.random().toString(32).slice(6);

  try {
    await prisma.ori.create({
      data: {
        idOri: token,
        title,
        year,
        madeIn,
        productBy,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect("/dashboard/ori");
};

//EDIT

//Update Image

export const updateDataOri = async (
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

  const data = await getDataOriById(id);
  if (!data) return { message: "No Data Found" };

  const { title, year, madeIn, productBy } = validatedFields.data;

  try {
    await prisma.ori.update({
      data: {
        title,
        year,
        madeIn,
        productBy,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect("/dashboard/ori");
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataOriById(id);
  if (!data) return { message: "No data found" };

  try {
    await prisma.ori.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
