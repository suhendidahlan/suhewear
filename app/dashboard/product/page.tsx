"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { imgProduk, items, produk, size, tipeSize } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { DeleteButtonProduct } from "@/components/dashboard/product/button";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { useSearchParams } from "next/navigation";
import { TfiClose } from "react-icons/tfi";

const JenisProdukPage = () => {
  const params = useSearchParams();
  const cat = params.get("cat");
  const search = params.get("search");
  const [produk, setProduk] = useState<produk[]>([]);
  const [images, setImages] = useState<imgProduk[]>([]);
  const [size, setSize] = useState<size[]>([]);
  const [items, setItems] = useState<items[]>([]);
  useEffect(() => {
    const fetchProduk = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setProduk(data.produk);
          setImages(data.images);
          setSize(data.size);
          setItems(data.items);
        });
    };
    fetchProduk(`/api/dashboard/products?cat=${cat}&search=${search}`);
  }, []);

  const [butProduk, setButProduk] = useState(false);
  const [myProduk, setMyProduk] = useState<produk>();
  const [myImages, setMyImages] = useState<imgProduk[]>([]);
  const [mySize, setMySize] = useState<size[]>([]);
  const [myItems, setMyItems] = useState<items[]>([]);

  useEffect(() => {
    if (myProduk) {
      const img = images.filter((dt) => dt.idProduk === myProduk.id);
      setMyImages(img);
      const sz = size.filter((dt) => dt.idTipeSize === myProduk?.idTipeSize);
      setMySize(sz);
      const itm = items.filter(
        (dt) => dt.idProduk === myProduk?.id && dt.isActive == true,
      );
      setMyItems(itm);
    }
  }, [myProduk]);

  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            PRODUCT LIST
          </div>
          <Link
            href={`/dashboard/product/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[10%]">Img</div>
          <div className="w-[50%] px-2">Title</div>
          <div className="flex items-center justify-between w-[30%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {produk.map((item: produk, no: any) => {
            const imgP = images.filter((dt) => dt.idProduk === item.id)[0];
            return (
              <div
                className="flex border-b mx-4 text-sm items-center p-1"
                key={item.id}
              >
                <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
                <div
                  className="w-[10%]"
                  onClick={() => {
                    setButProduk(true);
                    setMyProduk(item);
                  }}
                >
                  <Image
                    src={imgP.image}
                    alt=""
                    width={100}
                    height={100}
                    className="rounded-t-md w-[50px] h-full"
                  />
                </div>
                <div
                  className="w-[50%] px-2"
                  onClick={() => {
                    setButProduk(true);
                    setMyProduk(item);
                  }}
                >
                  {item.title}
                </div>
                <div className="flex items-center justify-between w-[30%] px-2">
                  <Link
                    href={`/dashboard/product/edit/${item.id}`}
                    className="w-full hover:opacity-50 mx-1 p-1"
                  >
                    <BiEditAlt size={20} className="text-stone-500" />
                  </Link>
                  <DeleteButtonProduct
                    id={item.id}
                    cat={cat || "all"}
                    search={search || "all"}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div
        className={`${
          butProduk ? `top-0 ease-out` : `-top-[100%] hidden ease-out`
        } w-full bg-stone-500/80 fixed laptop:w-[80%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setButProduk(false);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer active:bg-blue-200"
            >
              <TfiClose size={25} />
            </button>
          </div>
          <div className="mt-4">
            <p className="font-bold text-xl text-center bg-stone-100 rounded-md p-2 mb-5">
              MY PRODUCT
            </p>
            <div className="">
              <div className="grid grid-cols-3 gap-1">
                {myImages.map((img) => (
                  <div className="" key={img.id}>
                    <Image
                      src={img.image}
                      alt="img"
                      width={100}
                      height={100}
                      className="w-[100px]"
                    />
                  </div>
                ))}
              </div>
              <div className="m-2">
                <div className="">
                  <div className="text-sm">
                    <p className="">Title :</p>
                    <p className="font-bold">{myProduk?.title}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-y-6 gap-x-2 my-4">
                  <div className="text-sm">
                    <p className="">Price :</p>
                    <p className="font-bold">
                      {rupiah.format(myProduk?.harga || 0)}
                    </p>
                  </div>
                  <div className="text-sm">
                    <p className="">Weight :</p>
                    <p className="font-bold">{myProduk?.berat} gr</p>
                  </div>
                  <div className="text-sm">
                    <p className="">isActive :</p>
                    <div className="">
                      {myProduk?.isActive == true ? (
                        <div className="bg-green-400">yes</div>
                      ) : (
                        <div className="bg-red-500">off</div>
                      )}
                    </div>
                  </div>
                  <div className="text-sm">
                    <p className="">isPajak :</p>
                    <div className="">
                      {myProduk?.isPajak == true ? (
                        <div className="bg-green-400">yes</div>
                      ) : (
                        <div className="bg-red-500">off</div>
                      )}
                    </div>
                  </div>
                  <div className="text-sm">
                    <p className="">Disc Rp :</p>
                    <p className="">
                      {rupiah.format(myProduk?.hargaDisc || 0)}
                    </p>
                  </div>
                  <div className="text-sm">
                    <p className="">Disc % :</p>
                    <p className="">{myProduk?.percentDisc} %</p>
                  </div>
                </div>
                <div className="grid grid-cols-5 gap-y-6 gap-x-2 my-4">
                  {mySize.map((sz) => {
                    const stk = myItems.filter(
                      (dt) => dt.idSize === sz.id && dt.isActive == true,
                    );
                    return (
                      <div className="text-sm" key={sz.id}>
                        <p className="">{sz.title} :</p>
                        <p className="font-bold">{stk.length}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="flex justify-around items-center my-10 text-sm">
              <div className="bg-slate-800 text-white rounded-xl p-3">
                <Link
                  href={`/dashboard/product/images/${myProduk?.id}?cat=${cat}&search=${search}`}
                >
                  Set Images
                </Link>
              </div>
              <div className="bg-slate-800 text-white rounded-xl p-3">
                <Link
                  href={`/dashboard/product/items/${myProduk?.id}?cat=${cat}&search=${search}`}
                >
                  Set Stock
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JenisProdukPage;
