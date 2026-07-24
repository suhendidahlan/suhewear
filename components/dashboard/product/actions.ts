"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createFile, deleteFile } from "@/lib/s3client/s3client";
import {
  getDataImgProdukById,
  getDataImgProdukByIdProduk,
  getDataProductById,
} from "./data";

//SCHEMA

const UploadSchema = z.object({
  idKategori: z.string().min(1),
  idJenis: z.string().min(1),
  idCollabs: z.string().min(1),
  idSub: z.string().min(1),
  idTipeSize: z.string().min(1),
  title: z.string().min(1),
  berat: z.coerce.number(),
  harga: z.coerce.number(),
  deskripsi: z.string().min(1),
  isPajak: z.string().min(1),
  imgQty: z.coerce.number(),
});

const EditSchema = z.object({
  title: z.string().min(1),
  berat: z.coerce.number(),
  hargaDisc: z.coerce.number(),
  percentDisc: z.coerce.number(),
  harga: z.coerce.number(),
  deskripsi: z.string().min(1),
  isPajak: z.string().min(1),
});

const DeleteSchema = z.object({
  cat: z.string().min(1),
  search: z.string().min(1),
});

const EditSchemaImages = z.object({
  image: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
});

const EditSchemaImagesNew = z.object({
  idImg: z.string().min(1),
  image: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
});

//STOCK
const UploadSchemaAddStock = z.object({
  idSize: z.string().min(1),
  idProduct: z.string().min(1),
  jumlah: z.coerce.number(),
});

//STORE

export const storeDataProduct = async (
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

  const {
    idKategori,
    idJenis,
    idCollabs,
    idSub,
    idTipeSize,
    title,
    berat,
    harga,
    deskripsi,
    isPajak,
    imgQty,
  } = validatedFields.data;

  let pajak;
  if (isPajak === "on") {
    pajak = true;
  } else {
    pajak = false;
  }

  try {
    const CreateProduk = await prisma.produk.create({
      data: {
        idKategoriProduk: idKategori,
        idJenisProduk: idJenis,
        idCollabsProduk: idCollabs,
        idSubProduk: idSub,
        idTipeSize,
        title,
        berat,
        harga,
        deskripsi,
        isPajak: pajak,
      },
    });

    const imgProduk = Array.from({ length: imgQty }).map((item, no) => ({
      idProduk: CreateProduk.id,
    }));

    await prisma.imgProduk.createMany({
      data: imgProduk,
    });
  } catch (error) {
    return { message: "Failed to create data" };
  }
  revalidatePath("/");
  redirect("/dashboard/product?cat=all&search=all");
};

//EDIT

//Update Image

export const updateDataProduct = async (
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

  const data = await getDataProductById(id);
  if (!data) return { message: "No Data Found" };

  const { title, berat, harga, hargaDisc, percentDisc, deskripsi, isPajak } =
    validatedFields.data;

  let pajak;
  if (isPajak === "on") {
    pajak = true;
  } else {
    pajak = false;
  }

  try {
    await prisma.produk.update({
      data: {
        title,
        berat,
        harga,
        hargaDisc,
        percentDisc,
        deskripsi,
        isPajak: pajak,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect("/dashboard/product?cat=all&search=all");
};

export const updateDataImagesProduk = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditSchemaImages.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { image } = validatedFields.data;

  const data = await getDataImgProdukById(id);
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
    await prisma.imgProduk.update({
      data: {
        image: imagePath1,
        keyImage: key1,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/product/images/${data.idProduk}`);
};

export const updateDataImagesProdukNew = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditSchemaImagesNew.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idImg, image } = validatedFields.data;

  const data = await getDataImgProdukById(idImg);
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
    await prisma.imgProduk.update({
      data: {
        image: imagePath1,
        keyImage: key1,
      },
      where: { id: idImg },
    });
  } catch (error) {
    return { message: "failed" };
  }
  return { message: "success" };
};

//DELETE

//Delete Image

export const deleteDataProduct = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = DeleteSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { cat, search } = validatedFields.data;
  const data = await getDataProductById(id);
  if (!data) return { message: "No data found" };
  const bucket = `${process.env.NEO_STORAGE_BUCKET}`;
  const images = await getDataImgProdukByIdProduk(data.id);
  if (images.length > 0) {
    images.map(async (item) => {
      const fileDel = {
        key: item.keyImage,
        bucket,
      };
      await deleteFile(fileDel);
    });
  }
  try {
    await prisma.items.deleteMany({
      where: { idProduk: id },
    });
    await prisma.imgProduk.deleteMany({
      where: { idProduk: id },
    });
    await prisma.tokenDisc.deleteMany({
      where: { forProduct: id },
    });
    await prisma.produk.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
  redirect(`/dashboard/product?cat=${cat}&search=${search}`);
};

// STOCK
export const storeDataAddStock = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = UploadSchemaAddStock.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idSize, idProduct, jumlah } = validatedFields.data;

  const produk = await getDataProductById(idProduct);

  const list = Array.from({ length: jumlah }).map((item, no) => ({
    idKategoriProduk: produk?.idKategoriProduk || "",
    idJenisProduk: produk?.idJenisProduk || "",
    idCollabsProduk: produk?.idCollabsProduk || "",
    idSubProduk: produk?.idSubProduk || "",
    idTipeSize: produk?.idTipeSize || "",
    idSize,
    idProduk: idProduct,
  }));

  try {
    await prisma.items.createMany({ data: list });
  } catch (error) {
    return { message: "failed" };
  }
  return { message: "success" };
};
