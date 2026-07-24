"use client";
import React, { useState, useEffect, useRef } from "react";
import { imgProduk, items, produk } from "@prisma/client";
import Image from "next/image";
import { rupiah } from "../intl/intl";
import Link from "next/link";
import {
  IoIosArrowDropleftCircle,
  IoIosArrowDroprightCircle,
} from "react-icons/io";

interface Props {
  produk: produk[];
  allItems: items[];
  imgProduk: imgProduk[];
}

export default function CrossFadeDiscount({
  produk,
  allItems,
  imgProduk,
}: Props) {
  const [next, setNext] = useState(false);
  const [back, setBack] = useState(false);
  const itemRefs = useRef(new Map());
  const [indexMe, setIndexMe] = useState(0);
  useEffect(() => {
    const node = itemRefs.current.get(indexMe);
    if (node) {
      node.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [indexMe]);
  useEffect(() => {
    if (next) {
      if (indexMe >= produk.length) {
        setIndexMe(produk.length);
        setNext(false);
      } else {
        setIndexMe(indexMe + 3);
        setNext(false);
      }
    }
  }, [next]);
  useEffect(() => {
    if (back) {
      if (indexMe <= 0) {
        setIndexMe(0);
        setBack(false);
      } else {
        setIndexMe(indexMe - 3);
        setBack(false);
      }
    }
  }, [back]);

  return (
    <div className="">
      <div className="flex overflow-x-scroll items-center">
        {produk.map((data: produk, i) => {
          const items = allItems.filter((item) => item.idProduk === data.id);
          const imgP = imgProduk.filter((dt) => dt.idProduk === data.id)[0];
          return (
            <div
              className="m-0.5 block text-center rounded-md min-w-40"
              key={i}
              ref={(el) => {
                if (el) {
                  itemRefs.current.set(i, el);
                } else {
                  itemRefs.current.delete(i);
                }
              }}
            >
              <div className="p-2 flex justify-center">
                {data.status === "sold out" || items.length == 0 ? (
                  <div className="relative">
                    <div className="bg-slate-700 text-white text-xs rounded-lg p-1.5 italic absolute">
                      sold out
                    </div>
                    <div>
                      <Image
                        className="rounded-md opacity-50 grayscale tablet:w-[300px] laptop:w-[400px]"
                        src={imgP.image || "/user.jpg"}
                        alt={data.title}
                        width={160}
                        height={200}
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    {data.percentDisc == 0 ? (
                      <div className="active:bg-blue-200">
                        <Link href={`/products/${data.id}`}>
                          <Image
                            className="rounded-md tablet:w-[300px] laptop:w-[400px]"
                            src={imgP.image}
                            alt={data.title}
                            width={160}
                            height={200}
                          />
                        </Link>
                      </div>
                    ) : (
                      <div className="active:bg-blue-200">
                        <div className="bg-red-600 text-white text-xs absolute p-1.5 italic">
                          - {data.percentDisc} %
                        </div>
                        <Link href={`/products/${data.id}`}>
                          <Image
                            className="rounded-md tablet:w-[300px] laptop:w-[400px]"
                            src={imgP.image}
                            alt={data.title}
                            width={160}
                            height={200}
                          />
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div className="py-1 px-2 text-[13px] font-bold">
                {data.status === "sold out" || items.length == 0 ? (
                  <div>{data.title}</div>
                ) : (
                  <Link
                    className="active:bg-blue-200"
                    href={`/products/${data.id}`}
                  >
                    {data.title}
                  </Link>
                )}
              </div>
              {data.percentDisc > 0 ? (
                <div className="flex justify-around items-center mb-4 py-0.5 px-2">
                  <div
                    className="text-xs font-light"
                    style={{ textDecoration: "line-through" }}
                  >
                    {rupiah.format(data.harga)}
                  </div>
                  <div className="text-sm font-normal">
                    {rupiah.format(
                      data.harga - (data.harga * data.percentDisc) / 100,
                    )}
                  </div>
                </div>
              ) : (
                <div className="">
                  {data.hargaDisc > 0 ? (
                    <div className="flex justify-around items-center mb-4 py-0.5 px-2">
                      <div
                        className="text-xs font-light text-red-500"
                        style={{ textDecoration: "line-through" }}
                      >
                        {rupiah.format(data.harga)}
                      </div>
                      <div className="text-sm font-normal">
                        {rupiah.format(data.harga - data.hargaDisc)}
                      </div>
                    </div>
                  ) : (
                    <div className="mb-4 py-0.5 px-2 text-sm font-normal">
                      {rupiah.format(data.harga)}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div
        className={`flex justify-center py-1 text-sm text-slate-600 ${produk.length == 0 ? `hidden` : ``}`}
      >
        <p>{indexMe >= produk.length ? produk.length : indexMe + 1}</p>
        <p className="mx-1">/</p>
        <p>{produk.length}</p>
      </div>
      <div
        className={`active:bg-blue-200 absolute top-[850px] left-0 ${produk.length == 0 ? `hidden` : ``}`}
        onClick={() => setBack(true)}
      >
        <IoIosArrowDropleftCircle size={35} className="opacity-50" />
      </div>
      <div
        className={`active:bg-blue-200 absolute top-[850px] right-0 ${produk.length == 0 ? `hidden` : ``}`}
        onClick={() => setNext(true)}
      >
        <IoIosArrowDroprightCircle size={35} className="opacity-50" />
      </div>
    </div>
  );
}
