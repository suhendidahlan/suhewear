"use client";
import type { transaksiProduk } from "@prisma/client";
import React, { useEffect, useState } from "react";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCode";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { DeleteButtonTransaksiProduk } from "./button";
import Image from "next/image";
import { BsCopy } from "react-icons/bs";
import { FaCheckCircle, FaWhatsapp } from "react-icons/fa";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { TfiClose } from "react-icons/tfi";
import { IoEyeOutline } from "react-icons/io5";

interface Props {
  transaksi: transaksiProduk;
  myTelp: string | undefined;
}

const CashPaymentButton = ({ transaksi, myTelp }: Props) => {
  const [klik, setKlik] = useState(false);
  const [myQris, setMyQris] = useState(false);
  const { debounce } = useDebounce();
  const [copy, setCopy] = useState("");
  const [alertCop, setAlertCop] = useState(false);
  const copyText = () => {
    navigator.clipboard.writeText(copy).then(() => {
      setAlertCop(true);
    });
    setCopy("");
  };
  const killAlert = () => {
    setAlertCop(false);
  };
  const debounceKill = debounce(killAlert, 3000);
  useEffect(() => {
    if (copy !== "") {
      copyText();
    }
  }, [copy]);
  useEffect(() => {
    if (alertCop == true) {
      debounceKill();
    }
  }, [alertCop]);

  //whatsapp
  const handleClick = async () => {
    const message = `Konfirmasi Transaksi. ID : ${transaksi.id} , Name : ${transaksi.nama} , Products : ${transaksi.title} , Total : ${rupiah.format(transaksi.total)}. ${process.env.SUHE_APPAREL_URL}/${transaksi.id}`;
    window.open(
      `https://wa.me/${myTelp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };
  return (
    <div className="">
      <div className="flex py-2 justify-around items-center mt-4 cursor-pointer">
        <DeleteButtonTransaksiProduk id={transaksi.id} />
        <div
          onClick={() => setKlik(!klik)}
          className="flex w-[80%] justify-between border border-slate-300 rounded-md px-3 py-1"
        >
          <div className="tracking-wider font-bold active:bg-blue-200">
            Bayar
          </div>
        </div>
      </div>
      <div
        className={`${
          klik ? `top-0 ease-out opacity-100` : `-top-[100%] opacity-0 ease-out`
        } w-full bg-stone-500/80 fixed laptop:w-[80%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlik(!klik);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer active:bg-blue-200"
            >
              <TfiClose size={20} />
            </button>
          </div>
          <div className="mt-4">
            <p className="font-bold text-xl text-center bg-stone-100 rounded-md p-2">
              PAYMENT ID
            </p>
            <div className="my-3">
              <div className="flex justify-between items-center my-5">
                <Image
                  src={`/bca.jpg`}
                  alt=""
                  width={50}
                  height={50}
                  className="w-[50px]"
                />
                <div className="">3480733184</div>
                <div className="text-xs text-slate-700">(Suhendi Dahlan)</div>
                <div className="" onClick={() => setCopy("3480733184")}>
                  <BsCopy size={20} />
                </div>
              </div>
              <div className="flex justify-between items-center my-5">
                <Image
                  src={`/livin.jpg`}
                  alt=""
                  width={50}
                  height={50}
                  className="w-[50px]"
                />
                <div className="">1820016102923</div>
                <div className="text-xs text-slate-700">(Suhendi Dahlan)</div>
                <div className="" onClick={() => setCopy("1820016102923")}>
                  <BsCopy size={20} />
                </div>
              </div>
              <div className="flex justify-between items-center my-5">
                <Image
                  src={`/dana.jpg`}
                  alt=""
                  width={50}
                  height={50}
                  className="w-[50px]"
                />
                <div className="">085962384140</div>
                <div className="text-xs text-slate-700">(Suhendi)</div>
                <div className="" onClick={() => setCopy("085962384140")}>
                  <BsCopy size={20} />
                </div>
              </div>
              <div className="flex justify-between items-center my-5">
                <Image
                  src={`/qris.jpg`}
                  alt=""
                  width={50}
                  height={50}
                  className="w-[50px]"
                />
                <div
                  className="active:bg-blue-200"
                  onClick={() => setMyQris(true)}
                >
                  via QRIS
                </div>
                <div
                  className="text-xs text-slate-700 italic active:bg-blue-200"
                  onClick={() => setMyQris(true)}
                >
                  Lihat
                </div>
                <div
                  className="active:bg-blue-200"
                  onClick={() => setMyQris(true)}
                >
                  <IoEyeOutline size={20} />
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center text-xs my-4">
              <p>ID : </p>
              <p className="ml-2 font-bold">{transaksi.id}</p>
            </div>
            <div className="mt-2 text-center">
              <p className="text-xs">Total Transaksi : </p>
              <p className="font-bold text-xl">
                {rupiah.format(transaksi.total)}
              </p>
            </div>
            <div className="text-center my-4 bg-stone-100 mx-2 p-2">
              <p>
                Silahkan pilih rekening tujuan, lalu transfer sesuai dengan
                harga total transaksi anda.
              </p>
            </div>
            <div className="text-center text-xs italic text-slate-500 mb-2">
              <p>
                Jika sudah melakukan pembayaran, silahkan konfirmasi ke nomor
                admin di bawah ini.
              </p>
            </div>
            <div className="text-center text-xl">
              <p>+62 859-6238-4140</p>
            </div>
            <div
              onClick={() => handleClick()}
              className="flex justify-center items-center bg-slate-800 p-2 rounded-xl text-white text-center my-6"
            >
              <FaWhatsapp color="white" className="w-7 h-7 md:w-10 md:h-10" />
              <div className="mx-2">Konfirmasi</div>
            </div>
          </div>
          {alertCop == false ? (
            <></>
          ) : (
            <div className="absolute top-20 right-10 bg-slate-900/80 rounded-md flex justify-center items-center p-2">
              <FaCheckCircle size={20} className="text-green-600" />
              <p className="text-white mx-2">
                Nomor rekening berhasil disalin !
              </p>
            </div>
          )}
        </div>
      </div>
      <div
        className={`${
          myQris
            ? `top-0 ease-out opacity-100`
            : `-top-[100%] opacity-0 ease-out`
        } w-full bg-stone-500/80 fixed laptop:w-[80%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setMyQris(!myQris);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer active:bg-blue-200"
            >
              <TfiClose size={20} />
            </button>
          </div>
          <div className="mt-4">
            <p className="font-bold text-xl text-center bg-stone-100 rounded-md p-2">
              QRIS Payment
            </p>
            <div className="my-3">
              <div className="flex justify-center my-4">
                <Image
                  src={`/QrisStatisPenjahit.png`}
                  alt=""
                  width={300}
                  height={300}
                  className="w-[300px]"
                />
              </div>
              <div className="text-center my-4 font-bold underline">
                an. Penjahit
              </div>
            </div>
            <div className="text-center text-xs italic text-slate-500 mb-2">
              <p>Jika sudah melakukan pembayaran, silahkan konfirmasi.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CashPaymentButton;
