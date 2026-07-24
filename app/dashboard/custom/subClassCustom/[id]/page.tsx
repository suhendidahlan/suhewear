import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { subClassCus } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { getDataSubClassCusByIdClass } from "@/components/dashboard/custom/subClassCustom/data";
import { getDataClassCusById } from "@/components/dashboard/custom/classCustom/data";
import { DeleteButtonSubClassCus } from "@/components/dashboard/custom/subClassCustom/button";
export const dynamic = "force-dynamic";
const SizeProdukPage = async ({ params }: { params: { id: string } }) => {
  const size = await getDataSubClassCusByIdClass(params.id);
  const tipe = await getDataClassCusById(params.id);
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            SUB CLASS CUSTOM ({tipe?.title})
          </div>
          <Link
            href={`/dashboard/custom/subClassCustom/create?idClassCus=${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[60%] px-2">Title</div>
          <div className="flex items-center justify-between w-[30%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {size.map((item: subClassCus, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[60%] px-2">
                <Link href={`/dashboard/custom/list/${item.id}`}>
                  {item.title}
                </Link>
              </div>
              <div className="flex items-center justify-between w-[30%] px-2">
                <Link
                  href={`/dashboard/custom/subClassCustom/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonSubClassCus id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SizeProdukPage;
