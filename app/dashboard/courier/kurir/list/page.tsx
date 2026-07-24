"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { city, company, kurir, province } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { useSearchParams } from "next/navigation";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { DeleteButtonKurir } from "@/components/dashboard/courier/kurir/button";

const SizeProdukPage = () => {
  const params = useSearchParams();
  const idCity = params.get("idCity");
  const idCompany = params.get("idCompany");
  const [list, setList] = useState<kurir[]>([]);
  const [companies, setCompanies] = useState<company[]>([]);
  const [city, setCity] = useState<city>();

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setList(data.list);
        setCompanies(data.companies);
        setCity(data.city);
      });
  };

  useEffect(() => {
    fetching(`/api/dashboard/courier?idCity=${idCity}&idCompany=${idCompany}`);
  }, []);

  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            Courier Price LIST ({city?.title})
          </div>
          <Link
            href={`/dashboard/courier/kurir/create?idCity=${idCity}&idCompany=${idCompany}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[30%] px-2">Kurir</div>
          <div className="w-[20%] px-2">Kategori</div>
          <div className="w-[20%] px-2">Price</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {list.map((item: kurir, no: any) => {
            const comp = companies.filter(
              (data) => data.id === item.idCompany,
            )[0];
            return (
              <div
                className="flex border-b mx-4 text-sm items-center p-1 w-full"
                key={item.id}
              >
                <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
                <div className="w-[30%] px-2">{comp.title}</div>
                <div className="w-[20%] px-2">{item.title}</div>
                <div className="w-[20%] px-2">{rupiah.format(item.price)}</div>
                <div className="flex items-center justify-between w-[20%] px-2">
                  <Link
                    href={`/dashboard/courier/kurir/edit/${item.id}`}
                    className="w-full hover:opacity-50 mx-1 p-1"
                  >
                    <BiEditAlt size={20} className="text-stone-500" />
                  </Link>
                  <DeleteButtonKurir id={item.id} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SizeProdukPage;
