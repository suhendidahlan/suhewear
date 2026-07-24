import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { city } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import {
  getDataCityByIdProvince,
  getDataProvinceById,
} from "@/components/dashboard/courier/data";
import { DeleteButtonCity } from "@/components/dashboard/courier/city/button";
export const dynamic = "force-dynamic";
const SizeProdukPage = async ({ params }: { params: { id: string } }) => {
  const city = await getDataCityByIdProvince(params.id);
  const province = await getDataProvinceById(params.id);
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            CITY LIST ({province?.title})
          </div>
          <Link
            href={`/dashboard/courier/province/city/create?idProvince=${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[30%] px-2">Title</div>
          <div className="w-[30%] px-2">Kode</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {city.map((item: city, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[30%] px-2">
                <Link href={`/dashboard/courier/kurir/${item.id}`}>
                  {item.title}
                </Link>
              </div>
              <div className="w-[30%] px-2">{item.kode}</div>
              <div className="flex items-center justify-between w-[20%] px-2">
                <Link
                  href={`/dashboard/courier/province/city/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonCity id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SizeProdukPage;
