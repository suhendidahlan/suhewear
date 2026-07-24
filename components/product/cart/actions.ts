"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataUserById } from "@/components/user/data";
import { items } from "@prisma/client";

//SCHEMA

const UploadSchema = z.object({
  idUser: z.string().min(1),
  idProduk: z.string().min(1),
  idSize: z.string().min(1, "Silahkan Pilih Size Terlebih Dahulu."),
  qty: z.coerce.number(),
});

// DELETE CART

export const deleteDataCart = async (id: string) => {
  const data = await prisma.items.findUnique({
    where: { id },
  });
  if (!data) return { message: "No data found" };
  try {
    await prisma.items.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
