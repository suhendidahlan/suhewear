import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { listSubClassCus } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { getDataListCusByIdSubClass } from "@/components/dashboard/custom/list/data";
import { getDataSubClassCusById } from "@/components/dashboard/custom/subClassCustom/data";
import { DeleteButtonListCus } from "@/components/dashboard/custom/list/button";
export const dynamic = "force-dynamic";
const SizeProdukPage = async ({ params }: { params: { id: string } }) => {
  const size = await getDataListCusByIdSubClass(params.id);
  const tipe = await getDataSubClassCusById(params.id);
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            LIST CUSTOM ({tipe?.title})
          </div>
          <Link
            href={`/dashboard/custom/list/create?idSubClassCus=${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[20%]">Logo</div>
          <div className="w-[40%] px-2">Title</div>
          <div className="flex items-center justify-between w-[30%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {size.map((item: listSubClassCus, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[20%]">
                <Image
                  src={item.image}
                  alt=""
                  width={100}
                  height={100}
                  className="rounded-t-md w-[50px] h-full"
                />
              </div>
              <div className="w-[40%] px-2">{item.title}</div>
              <div className="flex items-center justify-between w-[30%] px-2">
                <Link
                  href={`/dashboard/custom/list/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonListCus id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SizeProdukPage;
