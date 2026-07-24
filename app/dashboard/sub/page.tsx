import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { subProduk } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { getDataSubProduk } from "@/components/dashboard/sub/data";
import { DeleteButtonSubProduk } from "@/components/dashboard/sub/button";
export const dynamic = "force-dynamic";
const SubProdukPage = async () => {
  const sub = await getDataSubProduk();
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            SUB PRODUK LIST
          </div>
          <Link
            href={`/dashboard/sub/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[10%]">Logo</div>
          <div className="w-[50%] px-2">Title</div>
          <div className="flex items-center justify-between w-[30%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {sub.map((item: subProduk, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1"
              key={item.id}
            >
              <div
                className={`w-[10%] px-2 laptop:px-4 ${item.isActive == true ? `bg-green-200` : `bg-red-300`}`}
              >
                {no + 1} .
              </div>
              <div className="w-[10%]">
                <Image
                  src={item.image}
                  alt=""
                  width={100}
                  height={100}
                  className="rounded-t-md w-[50px] h-full"
                />
              </div>
              <div className="w-[50%] px-2">
                <Link href={`/dashboard/product?cat=sub&search=${item.id}`}>
                  {item.title}
                </Link>
              </div>
              <div className="flex items-center justify-between w-[30%] px-2">
                <Link
                  href={`/dashboard/sub/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <div className="hidden laptop:block">
                  <DeleteButtonSubProduk id={item.id} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubProdukPage;
