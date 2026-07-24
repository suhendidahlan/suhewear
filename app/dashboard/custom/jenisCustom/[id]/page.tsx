import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { jenisCus, size } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { getDataJenisCusByIdCategory } from "@/components/dashboard/custom/jenisCustom/data";
import { getDataCategoryCusById } from "@/components/dashboard/custom/data";
import { DeleteButtonJenisCus } from "@/components/dashboard/custom/jenisCustom/button";
export const dynamic = "force-dynamic";
const SizeProdukPage = async ({ params }: { params: { id: string } }) => {
  const size = await getDataJenisCusByIdCategory(params.id);
  const tipe = await getDataCategoryCusById(params.id);
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            JENIS CUSTOM ({tipe?.title})
          </div>
          <Link
            href={`/dashboard/custom/jenisCustom/create?idCategoryCus=${params.id}`}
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
          {size.map((item: jenisCus, no: any) => (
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
              <div className="w-[40%] px-2">
                <Link href={`/dashboard/custom/classCustom/${item.id}`}>
                  {item.title}
                </Link>
              </div>
              <div className="flex items-center justify-between w-[30%] px-2">
                <Link
                  href={`/dashboard/custom/jenisCustom/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonJenisCus id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SizeProdukPage;
