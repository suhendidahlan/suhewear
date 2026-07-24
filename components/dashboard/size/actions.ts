"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createFile, deleteFile } from "@/lib/s3client/s3client";
import { getDataSizeProdukById, getDataTipeSizeProdukById } from "./data";

//SCHEMA

const UploadSchemaTipeSize = z.object({
  image: z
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

const EditSchemaTipeSize = z.object({
  image: z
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

const UploadSchema = z.object({
  idTipeSize: z.string().min(1),
  title: z.string().min(1),
  deskripsi: z.string().min(1),
});

const EditSchema = z.object({
  idTipeSize: z.string().min(1),
  title: z.string().min(1),
  deskripsi: z.string().min(1),
});

//STORE

export const storeDataTipeSize = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = UploadSchemaTipeSize.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { title, image } = validatedFields.data;

  let imagePath1;
  const math = Math.random().toString(32).slice(6);
  const key = math + image.name;
  const bucket = `${process.env.NEO_STORAGE_BUCKET}`;
  if (image) {
    const file = {
      file: image,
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
    await prisma.tipeSize.create({
      data: {
        title,
        image: imagePath1,
        keyImage: key,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect("/dashboard/size");
};

export const storeData = async (prevState: unknown, formData: FormData) => {
  const validatedFields = UploadSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idTipeSize, title, deskripsi } = validatedFields.data;

  try {
    await prisma.size.create({
      data: {
        idTipeSize,
        title,
        deskripsi,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/size/list/${idTipeSize}`);
};

//EDIT

//Update Image

export const updateDataTipeSize = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditSchemaTipeSize.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { title, image } = validatedFields.data;

  const data = await getDataTipeSizeProdukById(id);
  if (!data) return { message: "No Data Found" };

  let imagePath1;
  let key1;
  const math = Math.random().toString(32).slice(6);
  const key = math + image.name;
  const bucket = `${process.env.NEO_STORAGE_BUCKET}`;
  if (!image || image.size <= 0) {
    imagePath1 = data?.image;
    key1 = data.keyImage;
  } else {
    const fileDel = {
      key: data.keyImage,
      bucket,
    };
    await deleteFile(fileDel);
    const file = {
      file: image,
      key: key,
      bucket,
    };
    await createFile(file);
    const fileUrl = `${process.env.NEO_STORAGE_ENDPOINT}/${bucket}/${key}`;
    imagePath1 = fileUrl;
    key1 = key;
  }

  try {
    await prisma.tipeSize.update({
      data: {
        title,
        image: imagePath1,
        keyImage: key1,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect("/dashboard/size");
};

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

  const data = await getDataSizeProdukById(id);
  if (!data) return { message: "No Data Found" };

  const { idTipeSize, title, deskripsi } = validatedFields.data;

  try {
    await prisma.size.update({
      data: {
        idTipeSize,
        title,
        deskripsi,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/size/list/${idTipeSize}`);
};

//DELETE

//Delete Image

export const deleteDataTipeSize = async (id: string) => {
  const data = await getDataTipeSizeProdukById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.size.deleteMany({
      where: { idTipeSize: id },
    });
    await prisma.tipeSize.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};

export const deleteData = async (id: string) => {
  const data = await getDataSizeProdukById(id);
  if (!data) return { message: "No data found" };
  try {
    await prisma.size.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
