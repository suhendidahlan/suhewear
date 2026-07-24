import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { city, company } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import {
  getDataCityById,
  getDataCompany,
} from "@/components/dashboard/courier/data";
export const dynamic = "force-dynamic";
const ListCourier = async ({ params }: { params: { id: string } }) => {
  const company = await getDataCompany();
  const city = await getDataCityById(params.id);
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            Courier LIST ({city?.title})
          </div>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[30%] px-2">Logo</div>
          <div className="w-[30%] px-2">Nama</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {company.map((item: company, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[10%]">
                <Image
                  src={item.logo}
                  alt=""
                  width={100}
                  height={100}
                  className="rounded-t-md w-[50px] h-full"
                />
              </div>
              <div className="w-[30%] px-2">
                <Link
                  href={`/dashboard/courier/kurir/list?idCity=${params.id}&idCompany=${item.id}`}
                >
                  {item.title}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ListCourier;
