"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { produk, size } from "@prisma/client";

//SCHEMA

const EditSchemaTransaksi = z.object({
  idUser: z.string().min(1),
  metodeBayar: z.string().min(1),
  nama: z.string().min(1, "Nama anda belum diisi"),
  noTelp: z.string().min(1, "Nomor Telpon anda belum diisi"),
  alamat: z.string().min(1, "Alamat anda belum diisi"),
  patokan: z.string().min(1, "Patokan Rumah anda belum diisi"),
  pajak: z.coerce.number(),
  ongkir: z.coerce.number(),
  disc: z.coerce.number(),
  total: z.coerce.number(),
  idKurir: z.string().min(1, "Anda belum memilih Shipping / Courier."),
});

// CREATE TRANSAKSI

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

  const data = await prisma.transaksiProduk.findUnique({
    where: { id },
  });
  if (!data) return { message: "No Data Found" };

  const {
    idUser,
    nama,
    noTelp,
    alamat,
    patokan,
    metodeBayar,
    pajak,
    ongkir,
    disc,
    total,
    idKurir,
  } = validatedFields.data;

  const user = await prisma.user.findUnique({
    where: { id: idUser },
  });
  let emailMe;
  if (!user) {
    emailMe = idUser;
  } else {
    emailMe = user.email;
  }

  const allProduk = await prisma.produk.findMany();
  const allSize = await prisma.size.findMany();
  const listItems = await prisma.items.findMany({
    where: { idTrans: id },
  });
  const selectedProduk: produk[] = [];
  const selectedSize: size[] = [];
  listItems.map((item) => {
    const pr = allProduk.filter((data) => data.id === item.idProduk);
    selectedProduk.push(...pr);
    const sz = allSize.filter((data) => data.id === item.idSize);
    selectedSize.push(...sz);
  });

  const title = selectedProduk.reduce((x, y) => {
    let jdl;
    if (selectedProduk.length > 1) {
      jdl = y.title + ` , `;
    } else {
      jdl = y.title;
    }
    return x + jdl;
  }, "");

  const harga = selectedProduk.reduce((x, y) => {
    return x + y.harga;
  }, 0);

  const berat = selectedProduk.reduce((x, y) => {
    return x + y.berat;
  }, 0);

  const size = selectedSize.reduce((x, y) => {
    let jdl;
    if (selectedSize.length > 1) {
      jdl = y.title + ` , `;
    } else {
      jdl = y.title;
    }
    return x + jdl;
  }, "");

  const qty = listItems.length;

  await prisma.items.updateMany({
    where: { idTrans: id },
    data: {
      idCheckout: "",
    },
  });

  const kurir = await prisma.kurir.findUnique({
    where: { id: idKurir },
  });
  const company = await prisma.company.findUnique({
    where: { id: kurir?.idCompany },
  });
  const courier = `${company?.title} ${kurir?.title}`;
  const city = await prisma.city.findUnique({
    where: { id: kurir?.idCity },
  });
  const province = await prisma.province.findUnique({
    where: { id: kurir?.idProvince },
  });
  const alamatLengkap = `${alamat} (${patokan}), ${city?.title}, ${province?.title}`;

  try {
    await prisma.transaksiProduk.update({
      data: {
        nama,
        email: emailMe,
        noTelp,
        metodeBayar,
        statusBayar: "Menunggu Pembayaran",
        pajak,
        disc,
        total,
        //
        title,
        size,
        harga,
        qty,
        berat,
        ongkir,
        kurir: courier,
        alamatKirim: alamatLengkap,
        city: city?.title,
      },
      where: { id },
    });
    await prisma.itemsTokenDisc.updateMany({
      data: { isActive: false },
      where: { booked: idUser },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }

  revalidatePath("/");
  redirect(`/transaksi/products/payment/${id}`);
};
