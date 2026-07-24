"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import React from "react";
import { gambar } from "@prisma/client";
import { TfiClose } from "react-icons/tfi";
import { CiMenuBurger } from "react-icons/ci";

const NavbarDashboard = () => {
  const [navbar, setNavbar] = useState(false);
  const [compet, setCompet] = useState(false);
  const [transaksi, setTransaksi] = useState(false);
  const [logo, setLogo] = useState<gambar[]>([]);
  const [navLogoA, setNavLogoA] = useState<gambar>();
  const [navLogoB, setNavLogoB] = useState<gambar>();
  useEffect(() => {
    if (logo.length > 0) {
      setNavLogoA(logo[0]);
      setNavLogoB(logo[1]);
    }
  }, [logo]);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setLogo(data.logo);
      });
  };
  useEffect(() => {
    fetching(`/api/picture/logo?search=navUtama`);
  }, []);

  return (
    <>
      <nav className="px-2 laptop:px-2 py-6 flex bg-white text-xs justify-between laptop:justify-start laptop:items-center w-full z-50 fixed">
        <div
          className="mx-4 laptop:hidden"
          onClick={() => {
            setNavbar(!navbar);
          }}
        >
          {navbar ? (
            <Link href="#">
              <TfiClose
                size={25}
                className={compet || transaksi ? "hidden" : "text-slate-900"}
              />
            </Link>
          ) : (
            <Link href="#">
              <CiMenuBurger
                size={25}
                className={compet || transaksi ? "hidden" : "text-slate-900"}
              />
            </Link>
          )}
        </div>
        <div className="hover:opacity-60 laptop:w-[20%] laptop:flex laptop:justify-center">
          <div className="">
            <Link href="/">
              <Image
                src={navLogoA?.image || "/kosong.png"}
                alt=""
                width={150}
                height={150}
                className="w-auto"
                priority
              />
            </Link>
          </div>
        </div>
        <div className="hidden laptop:flex laptop:justify-start laptop:text-[15px] laptop:m-4 laptop:items-center laptop:w-[80%]">
          <Link href="/" className="mx-4 hover:text-slate-400">
            HOME
          </Link>
        </div>
      </nav>
      <div
        className={`${
          navbar ? `` : `-translate-x-full`
        } mt-20 px-8 py-4 bg-white h-screen w-screen duration-200 ease-out z-40 fixed`}
      >
        <div className="">
          <ul className="my-4 flex justify-between">
            <Link
              href="/dashboard"
              className=""
              onClick={() => setNavbar(!navbar)}
            >
              DASHBOARD
            </Link>
            <Link
              href="/dashboard"
              className=""
              onClick={() => setNavbar(!navbar)}
            ></Link>
          </ul>
          <ul className="my-4 flex justify-between">
            <Link href="/" className="" onClick={() => setNavbar(!navbar)}>
              HOME
            </Link>
          </ul>
        </div>
      </div>
    </>
  );
};

export default NavbarDashboard;
