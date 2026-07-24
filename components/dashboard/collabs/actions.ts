"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createFile, deleteFile } from "@/lib/s3client/s3client";
import { getDataCollabsProdukById } from "./data";
import { imgProduk } from "@prisma/client";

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
  title: z.string().min(1),
  deskripsi: z.string().min(1),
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
  deskripsi: z.string().min(1),
  isActive: z.string().min(1),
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

  const { image, title, deskripsi } = validatedFields.data;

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
    await prisma.collabsProduk.create({
      data: {
        image: imagePath1,
        keyImage: key,
        title,
        deskripsi,
      },
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect("/dashboard/collabs");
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

  const data = await getDataCollabsProdukById(id);
  if (!data) return { message: "No Data Found" };

  const { image, title, deskripsi, isActive } = validatedFields.data;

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

  let activate;
  if (isActive === "on") {
    activate = true;
  } else {
    activate = false;
  }

  try {
    await prisma.collabsProduk.update({
      data: {
        image: imagePath1,
        keyImage: key1,
        title,
        deskripsi,
        isActive: activate,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect("/dashboard/collabs");
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataCollabsProdukById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.NEO_STORAGE_BUCKET}`;
  const fileDel = {
    key: data.keyImage,
    bucket,
  };
  await deleteFile(fileDel);

  const allImage = await prisma.imgProduk.findMany();

  const produk = await prisma.produk.findMany({
    where: { idCollabsProduk: id },
  });
  if (produk.length > 0) {
    const imageProduk: imgProduk[] = [];
    produk.map(async (pr) => {
      const img = allImage.filter((im) => im.idProduk === pr.id);
      imageProduk.push(...img);
      try {
        await prisma.imgProduk.deleteMany({
          where: { idProduk: pr.id },
        });
        await prisma.tokenDisc.deleteMany({
          where: { forProduct: pr.id },
        });
      } catch (error) {
        return { message: "failed" };
      }
    });
    imageProduk.map(async (imp) => {
      const fileDelImg = {
        key: imp.keyImage,
        bucket,
      };
      await deleteFile(fileDelImg);
    });
  }

  try {
    await prisma.collabsProduk.delete({
      where: { id },
    });
    await prisma.produk.deleteMany({
      where: { idCollabsProduk: id },
    });
    await prisma.items.deleteMany({
      where: { idCollabsProduk: id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
