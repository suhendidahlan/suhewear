"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { classCus, jenisCus, subClassCus } from "@prisma/client";
import { FiArrowRight, FiX } from "react-icons/fi";
import { CiFilter } from "react-icons/ci";
import { TfiArrowLeft, TfiClose } from "react-icons/tfi";
import NavbarCustom from "@/components/pageComponent/navbar/navCustom";

const ShopPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role = user ? user.role : "user";
  const [jenis, setJenis] = useState<jenisCus>();
  const [kelas, setKelas] = useState<classCus[]>([]);
  const [sub, setSub] = useState<subClassCus[]>([]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setJenis(data.jenis);
          setKelas(data.kelas);
          setSub(data.sub);
        });
    };
    fetching(`/api/custom/jenis?search=${search}`);
  }, [search]);

  // FILTER & SORT
  const [butFilter, setButFilter] = useState(false);
  const [butFilterSub, setButFilterSub] = useState(false);
  const [idKelas, setIdKelas] = useState("");
  const [titleClass, setTitleClass] = useState<classCus>();
  const [subClass, setSubClass] = useState<subClassCus[]>([]);

  useEffect(() => {
    const fetchKelas = () => {
      if (idKelas !== "") {
        const kls = sub.filter((dt) => dt.idClassCus === idKelas);
        setSubClass(kls);
        const ttl = kelas.filter((kl) => kl.id === idKelas)[0];
        setTitleClass(ttl);
      }
    };
    if (idKelas !== "") {
      fetchKelas();
    }
  }, [idKelas]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="">
      {/* <ScrollToTop /> */}
      <NavbarCustom data={user} role={role} />
      <div className="h-20"></div>
      <div className="px-5 pb-2 text-3xl font-bold tracking-[1px]">{``}</div>

      <div className="flex justify-between items-center w-full">
        <div className="w-1/2 px-2 py-6 flex justify-end items-center bg-white text-[15px] md:justify-around w-full md:m-6">
          <div
            className="mx-4 md:hidden active:bg-blue-200"
            onClick={() => setButFilter(!butFilter)}
          >
            {butFilter ? (
              <Link href="#">
                <FiX size={25} />
              </Link>
            ) : (
              <Link href="#">
                <CiFilter size={25} />
              </Link>
            )}
          </div>
          <p
            className="pr-4 active:bg-blue-200"
            onClick={() => setButFilter(!butFilter)}
          >
            Filter & Sort
          </p>
        </div>
      </div>
      <div className="m-0.5 block text-center rounded-md" key={jenis?.id}>
        <div className="p-2">
          <Link href={`/custom/jenis?search=${jenis?.id}`}>
            <Image
              className="rounded-md laptop:w-[330px] active:grayscale-100"
              src={jenis?.image || "/empty.jpg"}
              alt=""
              width={400}
              height={400}
            />
          </Link>
        </div>
        <div className="py-1 px-2 text-2xl font-bold italic">
          <div className="">{jenis?.title}</div>
        </div>
      </div>
      <div className="my-4 p-2 bg-stone-100">
        <div className="m-4 text-center font-bold text-xl border-b border-stone-400 py-2">
          TERMS & CONDITIONS
        </div>
        <div className="text-center my-3">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet nisi
          nulla voluptatem nesciunt.
        </div>
        <div className="text-center my-3">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet nisi
          nulla voluptatem nesciunt.
        </div>
        <div className="text-center my-3">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet nisi
          nulla voluptatem nesciunt.
        </div>
      </div>
      <div
        className={`${
          butFilter ? `` : `-translate-x-full`
        } bg-stone-500/70 h-screen w-full duration-200 absolute top-0 ease-out z-40 text-[18px]`}
      >
        <div className="bg-white w-[80%] mt-20 px-8 py-4 h-screen">
          <div className="flex justify-between items-center py-4 border-b">
            <div className="text-[15px] italic font-bold">Filter & Sort</div>
            <div
              className="active:bg-blue-200"
              onClick={() => {
                setButFilter(false);
                setIdKelas("");
              }}
            >
              <TfiClose size={25} opacity={50} />
            </div>
          </div>
          <div className="my-14">
            {kelas.map((item) => {
              return (
                <div
                  className={`flex justify-between items-center my-4 ${item.id === idKelas ? `bg-stone-100 font-bold text-2xl` : ``}`}
                  onClick={() => {
                    setIdKelas(item.id);
                    setButFilterSub(true);
                  }}
                  key={item.id}
                >
                  <div className="active:bg-blue-200">{item.title}</div>
                  <FiArrowRight className="opacity-50 active:bg-blue-200" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div
        className={`${
          butFilterSub ? `` : `-translate-x-full`
        } bg-stone-500/70 h-screen w-full duration-200 absolute top-0 ease-out z-40 text-[18px]`}
      >
        <div className="bg-white w-[80%] mt-20 px-8 py-4 h-screen">
          <div className="flex justify-between items-center py-4 border-b">
            <div className="text-[15px] italic">{titleClass?.title}</div>
            <div
              className="active:bg-blue-200"
              onClick={() => setButFilterSub(false)}
            >
              <TfiArrowLeft size={25} opacity={50} />
            </div>
          </div>
          <div className="my-14">
            {subClass.map((item) => {
              return (
                <div
                  className="flex justify-between items-center my-4"
                  onClick={() => {
                    setButFilter(false);
                    setButFilterSub(false);
                    setIdKelas("");
                  }}
                  key={item.id}
                >
                  <div className="active:bg-blue-200">
                    <Link
                      href={`/custom/sub?idJenisCus=${item.idJenisCus}&search=${item.id}`}
                    >
                      {item.title}
                    </Link>
                  </div>
                  <FiArrowRight className="opacity-50 active:bg-blue-200" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
