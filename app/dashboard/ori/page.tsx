"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ori } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { DeleteButtonOri } from "@/components/dashboard/ori/button";
import { TfiClose } from "react-icons/tfi";
import { BsCopy } from "react-icons/bs";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { FaCheckCircle } from "react-icons/fa";

const kosong: ori = {
  id: "",
  idOri: "",
  title: "",
  year: "",
  madeIn: "",
  productBy: "",
  createdAt: new Date(),
  updatedAt: new Date(),
};

const JenisProdukPage = () => {
  const [jenis, setJenis] = useState<ori[]>([]);
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setJenis(data.jenis);
        });
    };
    fetching(`/api/dashboard/ori`);
  }, []);

  const [klik, setKlik] = useState(false);
  const [myKlik, setMyKlik] = useState<ori>(kosong);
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
  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            ORIGINAL PRODUCT
          </div>
          <Link
            href={`/dashboard/ori/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[20%]">ID</div>
          <div className="w-[40%] px-2">Title</div>
          <div className="flex items-center justify-between w-[30%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {jenis.map((item: ori, no: any) => {
            return (
              <div
                className="flex border-b mx-4 text-sm items-center p-1"
                key={item.id}
              >
                <div className={`w-[10%] px-2 laptop:px-4`}>{no + 1} .</div>
                <div
                  className="w-[20%] px-2"
                  onClick={() => {
                    setKlik(true);
                    setMyKlik(item);
                  }}
                >
                  {item.idOri}
                </div>
                <div className="w-[40%] px-2">{item.title}</div>
                <div className="flex items-center justify-between w-[30%] px-2">
                  <Link
                    href={`/dashboard/ori/edit/${item.id}`}
                    className="w-full hover:opacity-50 mx-1 p-1"
                  >
                    <BiEditAlt size={20} className="text-stone-500" />
                  </Link>
                  <div className="hidden laptop:block">
                    <DeleteButtonOri id={item.id} />
                  </div>
                </div>
              </div>
            );
          })}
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
              MY ORI PRODUCT
            </p>
            <div className="text-center my-10">{myKlik.title}</div>
            <div className="flex justify-between items-center my-5">
              <div className="">{myKlik.id}</div>
              <div className="" onClick={() => setCopy(myKlik.id)}>
                <BsCopy size={20} />
              </div>
            </div>
            <div className="flex justify-between items-center my-5">
              <div className="">{myKlik.idOri}</div>
              <div className="" onClick={() => setCopy(myKlik.idOri)}>
                <BsCopy size={20} />
              </div>
            </div>
          </div>
        </div>
        {alertCop == false ? (
          <></>
        ) : (
          <div className="absolute top-20 right-10 bg-slate-900/80 rounded-md flex justify-center items-center p-2">
            <FaCheckCircle size={20} className="text-green-600" />
            <p className="text-white mx-2">Nomor ID berhasil disalin !</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JenisProdukPage;
