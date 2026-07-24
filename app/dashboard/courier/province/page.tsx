import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { province } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { getDataProvince } from "@/components/dashboard/courier/data";
import { DeleteButtonProvince } from "@/components/dashboard/courier/province/button";
export const dynamic = "force-dynamic";
const SizeProdukPage = async () => {
  const size = await getDataProvince();
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            PROVINCE LIST
          </div>
          <Link
            href={`/dashboard/courier/province/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[30%] px-2">Title</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {size.map((item: province, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[30%] px-2">
                <Link href={`/dashboard/courier/province/city/${item.id}`}>
                  {item.title}
                </Link>
              </div>
              <div className="flex items-center justify-between w-[20%] px-2">
                <Link
                  href={`/dashboard/courier/province/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonProvince id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SizeProdukPage;
