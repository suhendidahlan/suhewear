"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataUserById } from "@/components/user/data";
import { items } from "@prisma/client";
import { act } from "react";

//SCHEMA

const UploadSchema = z.object({
  idUser: z.string().min(1),
  idProduk: z.string().min(1),
  idSize: z.string().min(1, "Silahkan Pilih Size Terlebih Dahulu."),
  qty: z.coerce.number(),
});

const UploadSchemaCart = z.object({
  idUser: z.string().min(1),
});

//STORE

export const storeDataCheckout = async (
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

  const { idUser, idProduk, idSize, qty } = validatedFields.data;

  const user = await getDataUserById(idUser);
  let idUserMe;
  if (user) {
    idUserMe = user.id;
  } else {
    idUserMe = idUser;
  }

  //SET ITEM PRODUCT
  const allItems = await prisma.items.findMany({
    where: { idCheckout: { not: "" }, isActive: true, idTrans: { not: "" } },
  });
  allItems.map(async (item) => {
    const upd = new Date(item.updatedAt).getHours();
    const update = upd + 2;
    const now = new Date().getHours();
    if (update - now < 0 || update - now > 2) {
      await prisma.items.update({
        data: {
          idCheckout: "",
          idTrans: "",
        },
        where: {
          id: item.id,
        },
      });
    }
  });

  await prisma.items.updateMany({
    where: { idCheckout: idUser, isActive: true },
    data: {
      idCheckout: "",
      idTrans: "",
    },
  });

  //DELETE TRANSAKSI PENDAHULUAN

  await prisma.transaksiProduk.deleteMany({
    where: { idUser, statusBayar: "pendahuluan" },
  });

  const transDel = await prisma.transaksiProduk.findMany({
    where: { statusBayar: "pendahuluan" },
  });
  if (transDel.length > 0) {
    transDel.map(async (item) => {
      const upd = new Date(item.updatedAt).getHours();
      const update = upd + 2;
      const now = new Date().getHours();
      if (update - now < 0 || update - now > 2) {
        await prisma.transaksiProduk.delete({
          where: {
            id: item.id,
          },
        });
      }
    });
  }

  //CREATE CHECKOUT
  const itemsAktif = await prisma.items.findMany({
    where: { idCheckout: "", idProduk, idSize, isActive: true },
  });

  let activeItem;
  if (itemsAktif.length >= qty) {
    const actv = await prisma.items.findMany({
      take: qty,
      where: { idCheckout: "", idProduk, idSize, isActive: true },
    });
    activeItem = actv;
  } else {
    const actv = await prisma.items.findMany({
      take: itemsAktif.length,
      where: { idCheckout: "", idProduk, idSize, isActive: true },
    });
    activeItem = actv;
  }

  const itemFirst = activeItem[0];
  const product = await prisma.produk.findUnique({
    where: { id: itemFirst.idProduk },
  });

  const preTrans = await prisma.transaksiProduk.create({
    data: {
      idUser: idUserMe,
      metodeBayar: "belum",
    },
  });

  if (activeItem) {
    activeItem.map(async (item: items) => {
      await prisma.items.update({
        data: {
          idCheckout: idUser,
          idTrans: preTrans.id,
        },
        where: { id: item.id },
      });
    });
  }
  return redirect(
    `/products/checkout?idUser=${idUser}&idProduct=${product?.id}&idTransaksi=${preTrans.id}`,
  );
};

export const storeDataCheckoutCart = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = UploadSchemaCart.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { idUser } = validatedFields.data;

  const user = await getDataUserById(idUser);
  if (!user) return { message: "no user found" };

  if (user) {
    //SET ITEM PRODUCT
    const allItems = await prisma.items.findMany({
      where: { idCheckout: { not: "" }, isActive: true, idTrans: "" },
    });
    allItems.map(async (item) => {
      const upd = new Date(item.updatedAt).getHours();
      const update = upd + 2;
      const now = new Date().getHours();
      if (update - now < 0 || update - now > 2) {
        await prisma.items.update({
          data: {
            idCheckout: "",
            idTrans: "",
          },
          where: {
            id: item.id,
          },
        });
      }
    });

    await prisma.items.updateMany({
      where: { idCheckout: idUser, isActive: true },
      data: {
        idCheckout: "",
        idTrans: "",
      },
    });

    //DELETE TRANSAKSI PENDAHULUAN

    await prisma.transaksiProduk.deleteMany({
      where: { idUser, statusBayar: "pendahuluan" },
    });

    //CREATE CHECKOUT
    const myItems = await prisma.items.findMany({
      where: { idCart: idUser, isActive: true },
    });

    const preTrans = await prisma.transaksiProduk.create({
      data: {
        idUser,
        metodeBayar: "belum",
      },
    });

    if (myItems) {
      myItems.map(async (item: items) => {
        await prisma.items.update({
          data: {
            idCart: "",
            idCheckout: idUser,
            idTrans: preTrans.id,
          },
          where: { id: item.id },
        });
      });
    }
    return redirect(
      `/products/checkout/cart?idUser=${idUser}&idTransaksi=${preTrans.id}`,
    );
  }
};
