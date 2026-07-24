"use client";
import React, { useEffect, useState } from "react";
import { rupiah, tanggal } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import { imgProduk, itemTransaksi, transaksiProduk } from "@prisma/client";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCode";
import { GiCardboardBox } from "react-icons/gi";
import { RiHandCoinLine, RiRefund2Line } from "react-icons/ri";
import { TbArrowsExchange } from "react-icons/tb";
import { FaShippingFast } from "react-icons/fa";
import { BsCopy } from "react-icons/bs";
import { GiSandsOfTime } from "react-icons/gi";

const RiwayatTransDetail = ({ params }: { params: { id: string } }) => {
  const [session, setSession] = useState<any>();
  const [data, setData] = useState<transaksiProduk>();
  const [items, setItems] = useState<itemTransaksi[]>([]);
  const [images, setImages] = useState<imgProduk[]>([]);
  const user = session?.user;
  const role: any = session?.user.role;
  const now = new Date();

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setData(data.transaksi);
          setItems(data.items);
          setImages(data.images);
        });
    };
    fetching(`/api/transaksi/produk?id=${params.id}`);
  }, []);

  return (
    <div className="h-full mb-20 tablet:mx-10 laptop:mx-14 laptop:w-1/2">
      <Navbar data={user} role={role} images={images} />
      <div className="h-20 laptop:h-24"></div>
      <div className="mx-4 my-10">
        <div className="text-lg italic font-bold my-3 border-b">
          # Transaction Detail
        </div>
        <div className="">
          <div className="w-full m-1 flex">
            <div className="w-full">
              <div className="text-sm text-slate-500 italic mb-2">
                Transaction ID : {data?.id}
              </div>
              <div className="text-sm text-slate-500 italic mb-2">
                Tanggal : {tanggal.format(new Date(data?.createdAt || now))}
              </div>
              <div className="">
                <p className="text-sm text-slate-500 italic mb-2">
                  Payment For:
                </p>
                {/* <p className="text-sm font-bold">{data?.title}</p> */}
              </div>
              <div className="p-1 text-sm">
                <div className="flex items-center w-full my-1 font-bold">
                  <div className="w-[10%]">No</div>
                  <div className="w-[55%]">Product</div>
                  <div className="w-[10%]">Size</div>
                  <div className="w-[25%]">Price</div>
                </div>
                {items.map((item, no) => {
                  return (
                    <div
                      className="flex items-center w-full even:bg-stone-100 p-1"
                      key={item.id}
                    >
                      <div className="w-[10%]">{no + 1}</div>
                      <div className="w-[55%]">{item.title}</div>
                      <div className="w-[10%]">{item.size}</div>
                      <div className="w-[25%]">{rupiah.format(item.harga)}</div>
                    </div>
                  );
                })}
              </div>
              <div className="m-3 p-1">
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-600">Sub Total :</p>
                  <p className="text-sm">{rupiah.format(data?.harga || 0)}</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm italic text-slate-600">Discount :</p>
                  <p className="text-sm">
                    -( {rupiah.format(data?.disc || 0)} )
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-600">Pajak PPN ( 11% ) :</p>
                  <p className="text-sm italic text-slate-400">
                    {rupiah.format(data?.pajak || 0)}
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-600">Shipping :</p>
                  <p className="text-sm">{rupiah.format(data?.ongkir || 0)}</p>
                </div>
                <div className="flex justify-between items-center my-2">
                  <p className="text-md font-bold">Total :</p>
                  <p className="text-md font-bold">
                    {rupiah.format(data?.total || 0)}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="">
            <div className="flex justify-between my-1 items-center">
              <p className="text-xs italic text-slate-500">Name :</p>
              <p className="text-sm">{data?.nama}</p>
            </div>
            <div className="flex justify-between my-1 items-center">
              <p className="text-xs italic text-slate-500">Email :</p>
              <p className="text-sm">{data?.email}</p>
            </div>
            <div className="flex justify-between my-1 items-center">
              <p className="text-xs italic text-slate-500">No. WA/Telp :</p>
              <p className="text-sm">{data?.noTelp}</p>
            </div>
            <div className="flex justify-between my-1 items-center">
              <p className="text-xs italic text-slate-500">Keterangan :</p>
              <p className="text-xs">{data?.keterangan}</p>
            </div>
            <div className="flex justify-between my-1 items-center">
              <p className="text-xs italic text-slate-500">Shipping :</p>
              <p className="text-sm">{data?.kurir}</p>
            </div>
            <div className="flex justify-between my-1 items-center">
              <p className="text-xs italic text-slate-500">Weight :</p>
              <p className="text-sm">{data?.berat} gr</p>
            </div>
            <div className="flex justify-between my-1 items-center">
              <p className="text-xs italic text-slate-500">Gateway :</p>
              <p className="text-sm">{data?.pelunas}</p>
            </div>
            <div className="flex justify-between my-1 items-center">
              <p className="text-xs italic text-slate-500">City :</p>
              <p className="text-sm">{data?.city}</p>
            </div>
            <div className="flex justify-between my-1 items-center">
              <p className="text-xs italic text-slate-500">Alamat :</p>
            </div>
            <div className="text-sm text-center">{data?.alamatKirim}</div>
          </div>
          <div className="my-4">
            <div className="text-center text-sm">Nomor Resi</div>
            {data?.resi !== "" ? (
              <div className="flex justify-center items-center my-1 p-2 bg-stone-100">
                <p className="mx-2 font-bold">{data?.resi}</p>
                <div className="mx-2">
                  <BsCopy size={20} />
                </div>
              </div>
            ) : (
              <div className="flex justify-center items-center my-1 p-2 bg-stone-100">
                <p className="mx-2 font-bold">-</p>
              </div>
            )}
          </div>
          <div className="">
            <div className="text-sm underline">Update Pengiriman :</div>
            {data?.updateKirim === "belum" && (
              <div className="m-10">
                <div className="opacity-70 my-1">
                  <GiSandsOfTime size={60} />
                  <p className="text-sm italic">Sedang Diproses</p>
                </div>
              </div>
            )}
            {data?.updateKirim === "Sedang Diproses" && (
              <div className="m-10">
                <div className="opacity-70 my-1">
                  <GiSandsOfTime size={60} />
                  <p className="text-sm italic">Sedang Diproses</p>
                </div>
              </div>
            )}
            {data?.updateKirim === "Sedang Dikemas" && (
              <div className="m-10">
                <div className="opacity-70 my-1">
                  <GiCardboardBox size={60} />
                  <p className="text-sm italic">Sedang Dikemas</p>
                </div>
              </div>
            )}
            {data?.updateKirim === "Sedang Dikirim" && (
              <div className="m-10 flex">
                <div className="opacity-40 my-1">
                  <GiCardboardBox size={30} />
                </div>
                <div className="mx-4"> -- </div>
                <div className="opacity-70 my-1">
                  <FaShippingFast size={60} />
                  <p className="text-sm italic">Sedang Dikirim</p>
                </div>
              </div>
            )}
            {data?.updateKirim === "Delivered" && (
              <div className="m-10 flex">
                <div className="opacity-40 my-1">
                  <GiCardboardBox size={30} />
                </div>
                <div className="mx-4"> -- </div>
                <div className="opacity-40 my-1">
                  <FaShippingFast size={30} />
                </div>
                <div className="mx-4"> -- </div>
                <div className="opacity-70 my-1">
                  <RiHandCoinLine size={60} />
                  <p className="text-sm italic">Sudah Diterima</p>
                </div>
              </div>
            )}
            {data?.updateKirim === "Refund" && (
              <div className="m-10">
                <div className="opacity-70 my-1">
                  <RiRefund2Line size={60} />
                  <p className="text-sm italic">Refund</p>
                </div>
              </div>
            )}
            {data?.updateKirim === "Retur" && (
              <div className="m-10">
                <div className="opacity-70 my-1">
                  <TbArrowsExchange size={60} />
                  <p className="text-sm italic">Barang Ditukar</p>
                </div>
              </div>
            )}
          </div>
          <div className="flex justify-center">
            <QRCodeImage data={data?.id || "-"} width={130} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiwayatTransDetail;
