"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { jenisProduk, kategoriProduk, produk } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { getDataJenisProduk } from "@/components/dashboard/jenis/data";
import { DeleteButtonJenisProduk } from "@/components/dashboard/jenis/button";

const JenisProdukPage = () => {
  const [jenis, setJenis] = useState<jenisProduk[]>([]);
  const [produk, setProduk] = useState<produk[]>([]);
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setJenis(data.jenis);
          setProduk(data.produk);
        });
    };
    fetching(`/api/dashboard/jenis`);
  }, []);
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            JENIS PRODUK LIST
          </div>
          <Link
            href={`/dashboard/jenis/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[20%]">Logo</div>
          <div className="w-[30%] px-2">Title</div>
          <div className="w-[10%] px-2">Pr</div>
          <div className="flex items-center justify-between w-[30%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {jenis.map((item: jenisProduk, no: any) => {
            const prd = produk.filter((dt) => dt.idJenisProduk === item.id);
            return (
              <div
                className="flex border-b mx-4 text-sm items-center p-1"
                key={item.id}
              >
                <div
                  className={`w-[10%] px-2 laptop:px-4 ${item.isActive == true ? `bg-green-200` : `bg-red-300`}`}
                >
                  {no + 1} .
                </div>
                <div className="w-[20%]">
                  <Image
                    src={item.image}
                    alt=""
                    width={100}
                    height={100}
                    className="rounded-t-md w-[50px] h-full"
                  />
                </div>
                <div className="w-[30%] px-2">
                  <Link href={`/dashboard/product?cat=jenis&search=${item.id}`}>
                    {item.title}
                  </Link>
                </div>
                <div className="w-[10%] px-2">{prd.length}</div>
                <div className="flex items-center justify-between w-[30%] px-2">
                  <Link
                    href={`/dashboard/jenis/edit/${item.id}`}
                    className="w-full hover:opacity-50 mx-1 p-1"
                  >
                    <BiEditAlt size={20} className="text-stone-500" />
                  </Link>
                  <div className="hidden laptop:block">
                    <DeleteButtonJenisProduk id={item.id} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default JenisProdukPage;
