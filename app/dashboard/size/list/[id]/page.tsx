import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { size } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import {
  getDataSizeProdukByIdTipe,
  getDataTipeSizeProdukById,
} from "@/components/dashboard/size/data";
import { DeleteButtonSizeProduk } from "@/components/dashboard/size/list/button";
export const dynamic = "force-dynamic";
const SizeProdukPage = async ({ params }: { params: { id: string } }) => {
  const size = await getDataSizeProdukByIdTipe(params.id);
  const tipe = await getDataTipeSizeProdukById(params.id);
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            SIZE PRODUK LIST ({tipe?.title})
          </div>
          <Link
            href={`/dashboard/size/list/create?idTipeSize=${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[20%] px-2">Title</div>
          <div className="w-[40%] px-2">Deskripsi</div>
          <div className="flex items-center justify-between w-[30%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {size.map((item: size, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[20%] px-2 font-bold text-center">
                {item.title}
              </div>
              <div className="w-[40%] px-2">{item.deskripsi}</div>
              <div className="flex items-center justify-between w-[30%] px-2">
                <Link
                  href={`/dashboard/size/list/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonSizeProduk id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SizeProdukPage;
