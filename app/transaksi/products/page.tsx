"use client";
import React, { useEffect, useState } from "react";
import Script from "next/script";
import type { imgProduk, transaksiProduk } from "@prisma/client";
import Link from "next/link";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { tanggal } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import MenungguPembayaranProduk from "@/components/transaksi/product/menungguPembayaran";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { HiArrowLongRight } from "react-icons/hi2";

const RiwayatTrans = () => {
  const router = useRouter();
  const [session, setSession] = useState<any>();
  const [transaksi, setTransaksi] = useState<transaksiProduk[]>([]);
  const user = session?.user;
  const role = user ? user.role : "user";
  const [images, setImages] = useState<imgProduk[]>([]);
  const [res, setRes] = useState(true);
  const [myTelp, setMyTelp] = useState("");

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setTransaksi(data.transactions);
          setImages(data.images);
          setRes(data.res);
          setMyTelp(data.myTelp);
        });
    };
    fetching(`/api/transaksi`);
  }, []);
  useEffect(() => {
    if (res == false) {
      router.push("/notFound");
    }
  }, [res]);

  const [hover, setHover] = useState("");

  return (
    <div className="tablet:mx-10 laptop:mx-14 laptop:w-1/2">
      <ScrollToTop />
      <Navbar data={user} role={role} images={images} />
      <div className="h-20 laptop:h-24"></div>
      <Script
        src={process.env.NEXT_PUBLIC_MIDTRANS_SNAP_URL}
        data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
      />
      <div className="my-8">
        <div className="flex justify-between items-center mx-2 bg-stone-100 p-2">
          <p className="text-lg font-bold">TRANSACTIONS LIST</p>
          <button className="bg-green-200 text-sm px-6 py-1 rounded-md active:bg-green-400">
            <a href="">Refresh</a>
          </button>
        </div>
        {transaksi.map((list: transaksiProduk, i: any) => (
          <div className="my-8" key={list.id}>
            <div className="m-1 flex">
              <p className="text-sm p-1 mr-2 w-[5%]">{i + 1}</p>
              <div className="w-[95%] bg-stone-100 pb-3">
                <div className="p-2">
                  <div className="py-1">
                    <div className="text-sm font-bold">
                      <Link href={`/transaksi/products/${list.id}`}>
                        {list.title}
                      </Link>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-sm border-slate-400 border-y-[1px] my-1">
                    <div className="">QTY : {list.qty} pcs</div>
                    <div className="m-1 font-bold text-slate-600">
                      {rupiah.format(list.total)}
                    </div>
                  </div>
                </div>
                <div className="mx-2 my-1">
                  <div className="flex items-center my-1">
                    <p className="text-xs text-slate-600">ID Transaksi :</p>
                    <p className="text-sm mx-2">{list.id}</p>
                  </div>
                  <div className="text-xs flex items-center my-1">
                    <p className="text-slate-600">Status :</p>
                    <div className="px-6 font-bold">
                      {list.statusBayar === "Menunggu Pembayaran" && (
                        <div className="bg-green-200 px-6">
                          {list.statusBayar}
                        </div>
                      )}
                      {list.statusBayar === "Lunas" && (
                        <div className="bg-blue-200 px-6">
                          {list.statusBayar}
                        </div>
                      )}
                      {list.statusBayar === "Refund" && (
                        <div className="bg-red-600 px-6 text-white">
                          {list.statusBayar}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="">
                    <div className="px-2">
                      <div className="text-xs text-slate-600 italic">
                        Metode : {list.metodeBayar}
                      </div>
                      <div className="text-xs text-slate-600 italic">
                        Tanggal : {tanggal.format(new Date(list.createdAt))}
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-800 text-white">
                    <Link
                      href={`/transaksi/products/${list.id}`}
                      className="flex items-center text-[11px] italic self-start p-4 active:bg-blue-200"
                    >
                      Lihat Detail
                      <HiArrowLongRight size={20} className="mx-1 opacity-50" />
                    </Link>
                  </div>
                </div>
                {list.statusBayar === "Menunggu Pembayaran" && (
                  <div className="my-2 text-center">
                    <Link
                      href={`/transaksi/products/lanjutkanPembayaran?id=${list.id}`}
                    >
                      <button
                        className={`${hover === list.id ? `opacity-50` : ``} bg-blue-600 px-4 py-2 rounded-md text-white mt-5`}
                        onClick={() => {
                          setHover(list.id);
                        }}
                      >
                        {hover === list.id
                          ? `Processing...`
                          : `Lanjutkan Pembayaran`}
                      </button>
                    </Link>
                  </div>
                )}
                {list.statusBayar === "Out of Order" && (
                  <div className="text-red-500 text-center italic">
                    Your Payment expired
                  </div>
                )}
                {list.statusBayar === "Gagal" && (
                  <div className="text-red-500 text-center italic">
                    Transaksi Anda Gagal
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {transaksi.length == 0 && (
        <div className="text-center italic my-10">No Transaction Found</div>
      )}
    </div>
  );
};

export default RiwayatTrans;
