"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createFile, deleteFile } from "@/lib/s3client/s3client";
import { getDataCompanyById } from "../data";

//SCHEMA

const UploadSchema = z.object({
  logo: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  title: z.string().min(1),
});

const EditSchema = z.object({
  logo: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  title: z.string().min(1),
  isActive: z.string().min(1),
});

//STORE

export const storeDataCompany = async (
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

  const { logo, title } = validatedFields.data;

  let imagePath1;
  const math = Math.random().toString(32).slice(6);
  const key = math + logo.name;
  const bucket = `${process.env.NEO_STORAGE_BUCKET}`;
  if (logo) {
    const file = {
      file: logo,
      key: key,
      bucket,
    };
    await createFile(file);
    const fileUrl = `${process.env.NEO_STORAGE_ENDPOINT}/${bucket}/${key}`;
    imagePath1 = fileUrl;
  } else {
    imagePath1 = "";
  }

  try {
    await prisma.company.create({
      data: {
        logo: imagePath1,
        keyLogo: key,
        title,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect("/dashboard/courier/company");
};

//EDIT

//Update Image

export const updateDataCompany = async (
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

  const data = await getDataCompanyById(id);
  if (!data) return { message: "No Data Found" };

  const { logo, title } = validatedFields.data;

  let imagePath1;
  let key1;
  const math = Math.random().toString(32).slice(6);
  const key = math + logo.name;
  const bucket = `${process.env.NEO_STORAGE_BUCKET}`;
  if (!logo || logo.size <= 0) {
    imagePath1 = data.logo;
    key1 = data.keyLogo;
  } else {
    const fileDel = {
      key: data.keyLogo,
      bucket,
    };
    await deleteFile(fileDel);
    const file = {
      file: logo,
      key: key,
      bucket,
    };
    await createFile(file);
    const fileUrl = `${process.env.NEO_STORAGE_ENDPOINT}/${bucket}/${key}`;
    imagePath1 = fileUrl;
    key1 = key;
  }

  await prisma.company.update({
    data: {
      logo: imagePath1,
      keyLogo: key1,
      title,
    },
    where: { id },
  });

  revalidatePath("/");
  redirect("/dashboard/courier/company");
};

//DELETE

//Delete Image

export const deleteDataCompany = async (id: string) => {
  const data = await getDataCompanyById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.NEO_STORAGE_BUCKET}`;
  const fileDel = {
    key: data.keyLogo,
    bucket,
  };
  await deleteFile(fileDel);
  try {
    await prisma.company.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
