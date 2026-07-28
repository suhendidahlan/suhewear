"use client";
import React, { useEffect, useState } from "react";
import { auth } from "@/auth";
import Script from "next/script";
import Link from "next/link";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { tanggal } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import { redirect, useSearchParams } from "next/navigation";
import MenungguPembayaranProduk from "@/components/transaksi/product/menungguPembayaran";
import { getDataTransaksiProdukById } from "@/components/transaksi/product/data";
import { getDataImgProduk } from "@/components/dashboard/product/data";
import { HiArrowLongRight } from "react-icons/hi2";
import { imgProduk, transaksiProduk } from "@prisma/client";

const kosong: transaksiProduk = {
  id: "",
  idUser: "",
  metodeBayar: "",
  nama: "",
  email: "",
  noTelp: "",
  title: "",
  harga: 0,
  size: "",
  qty: 0,
  berat: 0,
  keterangan: "",
  ongkir: 0,
  pajak: 0,
  disc: 0,
  total: 0,
  kurir: "",
  alamatKirim: "",
  city: "",
  hp: "",
  resi: "",
  updateKirim: "",
  statusBayar: "",
  pelunas: "",
  gambarResi: "/user.jpg",
  keyGambarResi: "/user.jpg",
  createdAt: new Date(),
  updatedAt: new Date(),
};

const RiwayatTrans = () => {
  const params = useSearchParams();
  const idTrans = params.get("id");
  const [session, setSession] = useState<any>();
  const [list, setList] = useState<transaksiProduk>(kosong);
  const user = session?.user;
  const role = user ? user.role : "user";
  const [images, setImages] = useState<imgProduk[]>([]);
  const [myTelp, setMyTelp] = useState("");
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setList(data.list);
          setImages(data.images);
          setMyTelp(data.myTelp);
        });
    };
    fetching(`/api/transaksi/id?search=${idTrans}`);
  }, []);

  return (
    <div className="h-full mb-8">
      <Navbar data={user} role={role} images={images} />
      <div className="h-20 laptop:h-24"></div>
      <Script
        src={process.env.NEXT_PUBLIC_MIDTRANS_SNAP_URL}
        data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
      />
      <div className="tablet:mx-10 laptop:mx-14 laptop:w-1/2">
        <div className="my-10">
          <div className="text-lg font-bold my-3 mx-6 border-b my-4">
            Pembayaran
          </div>
          <div className="my-8">
            <div className="">
              <div className="bg-stone-100 pb-3 m-1 p-1">
                <div className="p-2">
                  <div className="py-1">
                    <div className="text-sm font-bold">
                      <Link href={`/transaksi/products/${list?.id}`}>
                        {list?.title}
                      </Link>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-sm border-slate-400 border-y-[1px] my-1">
                    <div className="">QTY : {list?.qty} pcs</div>
                    <div className="m-1 font-bold text-slate-600">
                      {rupiah.format(list?.total || 0)}
                    </div>
                  </div>
                </div>
                <div className="mx-2 my-1">
                  <div className="flex items-center my-1">
                    <p className="text-xs text-slate-600">ID Transaksi :</p>
                    <p className="text-sm mx-2">{list?.id}</p>
                  </div>
                  <div className="text-xs flex items-center my-1">
                    <p className="text-slate-600">Status :</p>
                    <div className="px-6 font-bold">
                      {list?.statusBayar === "Menunggu Pembayaran" && (
                        <div className="bg-green-200 px-6">
                          {list.statusBayar}
                        </div>
                      )}
                      {list?.statusBayar === "Lunas" && (
                        <div className="bg-blue-200 px-6">
                          {list.statusBayar}
                        </div>
                      )}
                      {list?.statusBayar === "Refund" && (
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
                        Metode : {list?.metodeBayar}
                      </div>
                      <div className="text-xs text-slate-600 italic">
                        Tanggal :{" "}
                        {tanggal.format(new Date(list?.createdAt || ""))}
                      </div>
                    </div>
                  </div>
                  <div className="">
                    <Link
                      href={`/transaksi/products/${list?.id}`}
                      className="font-bold flex items-center text-[12px] italic self-start p-4 active:bg-blue-200"
                    >
                      Lihat Detail
                      <HiArrowLongRight size={20} className="mx-1 opacity-50" />
                    </Link>
                  </div>
                </div>
              </div>
              {list?.statusBayar === "Menunggu Pembayaran" && (
                <div className="my-2">
                  <MenungguPembayaranProduk data={list} myTelp={myTelp} />
                </div>
              )}
              {list?.statusBayar === "Lunas" && (
                <div className="">
                  <div className="text-center bg-stone-100 p-2 rounded-xl mx-[10%]">
                    <p className="font-bold text-green-500 text-md">
                      Transaksi Anda Berhasil.
                    </p>
                    <p className="text-sm italic my-2">
                      Silahkan cek detail transaksi produk anda.
                    </p>
                  </div>
                  <div className="flex justify-center my-4">
                    <button className="bg-slate-800 text-white p-2 rounded-md">
                      <Link href={`/transaksi/products/${list.id}`}>
                        Lihat Transaksi
                      </Link>
                    </button>
                  </div>
                </div>
              )}
              {list?.statusBayar === "Out of Order" && (
                <div className="text-red-500 text-center italic">
                  Your Payment expired
                </div>
              )}
              {list?.statusBayar === "Gagal" && (
                <div className="text-red-500 text-center italic">
                  Transaksi Anda Gagal
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiwayatTrans;
