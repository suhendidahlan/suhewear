"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataTransaksiProdukById } from "./data";
import { deleteFile } from "@/lib/s3client/s3client";

//SCHEMA

const InputEmail = z.object({
  email: z.string().min(1, "Silahkan masukan email transaksi anda."),
});

const UploadSchema = z.object({
  idUser: z.string().min(1),
  metodeBayar: z.string().min(1),
  nama: z.string().min(1),
  email: z.string().min(1),
  noTelp: z.string().min(1),
  idTeam: z.string().min(1),
  nomorTanding: z.string().min(1),
  jenisBayar: z.string().min(1),
  harga: z.coerce.number(),
  pajak: z.coerce.number(),
  disc: z.coerce.number(),
});

const EditSchema = z.object({
  namaTim: z.string().min(1),
  alamat: z.string().min(1),
  julukan: z.string().min(1),
  namaSuporter: z.string().min(1),
});

//DELETE TRANSAKSI PRODUK

export const deleteDataTransaksiProduk = async (id: string) => {
  const data = await getDataTransaksiProdukById(id);
  if (!data) return { message: "No data found" };
  await prisma.items.updateMany({
    where: { idTrans: id },
    data: {
      idTrans: "",
    },
  });
  const bucket = `${process.env.NEO_STORAGE_BUCKET}`;
  if (data.gambarResi) {
    const fileDel = {
      key: data.keyGambarResi || "",
      bucket,
    };
    await deleteFile(fileDel);
  }
  try {
    await prisma.itemTransaksi.deleteMany({
      where: { idTransaksi: id },
    });
    await prisma.transaksiProduk.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
  redirect("/");
};

export const deleteDataMenungguPembayaran = async (id: string) => {
  const data = await getDataTransaksiProdukById(id);
  if (!data) return { message: "No data found" };
  await prisma.items.updateMany({
    where: { idTrans: id },
    data: {
      idTrans: "",
    },
  });
  try {
    await prisma.transaksiProduk.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};

export const storeDataInputEmail = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = InputEmail.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email } = validatedFields.data;
  redirect(`/transaksi/products/nonUser?email=${email}`);
};
