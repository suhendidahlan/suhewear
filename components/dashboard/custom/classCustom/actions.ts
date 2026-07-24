"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createFile, deleteFile } from "@/lib/s3client/s3client";
import { getDataJenisCusById } from "../jenisCustom/data";
import { getDataClassCusById } from "./data";

//SCHEMA

const UploadSchema = z.object({
  image: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  idJenisCus: z.string().min(1),
  title: z.string().min(1),
  subTitle: z.string().min(1),
});

const EditSchema = z.object({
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

  const { image, title, subTitle, idJenisCus } = validatedFields.data;
  const jenis = await getDataJenisCusById(idJenisCus);
  if (!jenis) return { message: "failed to fetch" };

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
    await prisma.classCus.create({
      data: {
        image: imagePath1,
        keyImage: key,
        idCategoryCus: jenis.idCategoryCus,
        idJenisCus,
        title,
        subTitle,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/custom/classCustom/${idJenisCus}`);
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

  const data = await getDataClassCusById(id);
  if (!data) return { message: "No Data Found" };

  const { image, title, subTitle } = validatedFields.data;

  let imagePath1;
  let key1;
  const math = Math.random().toString(32).slice(6);
  const key = math + image.name;
  const bucket = `${process.env.NEO_STORAGE_BUCKET}`;
  if (!image || image.size <= 0) {
    imagePath1 = data.image;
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
    await prisma.classCus.update({
      data: {
        image: imagePath1,
        keyImage: key1,
        title,
        subTitle,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/custom/classCustom/${data.idJenisCus}`);
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataClassCusById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.NEO_STORAGE_BUCKET}`;
  const fileDel = {
    key: data.keyImage,
    bucket,
  };
  await deleteFile(fileDel);
  try {
    await prisma.classCus.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
