"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataTransaksiById } from "@/components/transaksi/data";

//SCHEMA

const EditSchemaTransaksi = z.object({
  resi: z.string(),
  updateKirim: z.string().min(1),
});

const PelunasSchemaTransaksi = z.object({
  idTrans: z.string().min(1),
});

export const updateDataTransaksi = async (
  id: string,
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = EditSchemaTransaksi.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { resi, updateKirim } = validatedFields.data;

  try {
    await prisma.transaksiProduk.update({
      data: {
        resi,
        updateKirim,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
  redirect("/dashboard/transaksi");
};

//DELETE

//Delete Image

export const deleteDataTransaksi = async (id: string) => {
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
};

//Pelunas Manual

export const storeDataPelunas = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = PelunasSchemaTransaksi.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idTrans } = validatedFields.data;
  const myTrans = await prisma.transaksiProduk.findUnique({
    where: { id: idTrans },
  });
  if (myTrans) {
    try {
      await prisma.transaksiProduk.update({
        where: { id: idTrans },
        data: {
          statusBayar: "Lunas",
          pelunas: "manual",
        },
      });
      const items = await prisma.items.findMany({
        where: { idTrans },
      });
      const allProduk = await prisma.produk.findMany();
      const allSize = await prisma.size.findMany();
      items.map(async (item) => {
        const pr = allProduk.filter((data) => data.id === item.idProduk)[0];
        const sz = allSize.filter((data) => data.id === item.idSize)[0];
        await prisma.itemTransaksi.create({
          data: {
            idUser: myTrans?.idUser || "",
            idTransaksi: myTrans.id,
            title: pr.title,
            size: sz.title,
            berat: pr.berat,
            harga: pr.harga,
          },
        });
      });
      await prisma.items.updateMany({
        where: { idTrans },
        data: {
          isActive: false,
        },
      });
    } catch (error) {
      return { message: "failed" };
    }
    return { message: "success" };
  } else {
    return { message: "failed" };
  }

  //SEND MAIL

  // const pesan: string =
  //   "Silahkan klik link berikut ini, untuk mengakses tiket online anda:" +
  //   process.env.SUHE_APPAREL_URL +
  //   "/ticket/ticketing/" +
  //   trans?.id;

  // const subject = "SBC FUTSAL 2025 TICKET";
  // const text = "SBC FUTSAL 2025 WITH SUPPORTIVE 4.0";
  // const fileSendMail = {
  //   pesan: pesan,
  //   email: trans?.email || "",
  //   subject: subject,
  //   text: text,
  // };
  // await sendMailNonCash(fileSendMail);
};
