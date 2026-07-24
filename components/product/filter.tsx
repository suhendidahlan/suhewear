"use client";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { FiX } from "react-icons/fi";
import { useState } from "react";
import { CiFilter } from "react-icons/ci";
import { produk } from "@prisma/client";
import { IoMdClose } from "react-icons/io";

const FilterProduk = ({ products }: { products: produk[] }) => {
  const [navbar, setNavbar] = useState(false);
  return (
    <div className="">
      <div className="flex justify-between items-center w-full">
        <div className="text-[15px] text-slate-600 w-1/2 px-4 underline">
          {products.length} Product{products.length > 1 ? `s` : ``}
        </div>
        <div className="w-1/2 px-2 py-6 flex justify-end items-center bg-white text-[15px] md:justify-around w-full md:m-6">
          <div className="mx-4 md:hidden" onClick={() => setNavbar(!navbar)}>
            {navbar ? (
              <Link href="#">
                <FiX size={25} />
              </Link>
            ) : (
              <Link href="#">
                <CiFilter size={25} />
              </Link>
            )}
          </div>
          <p className="pr-4" onClick={() => setNavbar(!navbar)}>
            Filter & Sort
          </p>
          <div className="hidden md:flex md:justify-around md:text-lg md:m-4">
            <div className="">
              <Link
                href={`/produkSmt?search`}
                className="mx-4 hover:text-slate-400"
              >
                Jersey
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${
          navbar ? `` : `-translate-x-full`
        } bg-stone-500/70 h-screen w-full duration-200 absolute top-0 ease-out z-40 text-[18px]`}
      >
        <div className="bg-white w-[80%] mt-20 px-8 py-4 h-screen">
          <div className="flex justify-between items-center">
            <div className="text-[15px] italic font-bold">Filter & Sort</div>
            <div className="bg-slate-200 p-2" onClick={() => setNavbar(false)}>
              <IoMdClose size={20} />
            </div>
          </div>
          <ul className="my-4 flex justify-between">
            <Link href={`/produkSmt?search=`} className="">
              Jersey
            </Link>
            <FiArrowRight className="opacity-50" />
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FilterProduk;
