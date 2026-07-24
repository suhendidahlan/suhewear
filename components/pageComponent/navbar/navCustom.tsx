"use client";
import Image from "next/image";
import Link from "next/link";
import { FaRegUserCircle } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { useEffect, useState } from "react";
import React from "react";
import { logOut } from "./sign-out";
import { gambar, imgProduk, kategoriProduk, User } from "@prisma/client";
import { TfiClose } from "react-icons/tfi";
import { CiMenuBurger } from "react-icons/ci";
import { BsArrowLeft } from "react-icons/bs";
import useDebounce from "../debounce/useDebounce";

interface Props {
  data: User | undefined;
  role: string | null;
}

const NavbarCustom = ({ data, role }: Props) => {
  const [navbar, setNavbar] = useState(false);
  const [kategoriBut, setKategoriBut] = useState(false);
  const [isActive, setIsActive] = useState("");

  const [logo, setLogo] = useState<gambar[]>([]);

  const [navLogoA, setNavLogoA] = useState<gambar>();
  const [navLogoB, setNavLogoB] = useState<gambar>();
  useEffect(() => {
    if (logo.length > 0) {
      setNavLogoA(logo[2]);
      setNavLogoB(logo[3]);
    }
  }, [logo]);

  const [kategori, setKategori] = useState<kategoriProduk[]>([]);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setLogo(data.logo);
        setKategori(data.kategori);
      });
  };

  // SHOW SCROLL
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const controlNavbar = () => {
    setShow(window.scrollY < lastScrollY);
    setLastScrollY(window.scrollY);
  };
  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);
  const { debounce } = useDebounce();
  const killShow = () => {
    setShow(true);
  };
  const debShow = debounce(killShow, 2000);
  useEffect(() => {
    debShow();
  }, [lastScrollY]);

  useEffect(() => {
    fetching(`/api/custom/navbar?search=navUtama`);
  }, []);

  return (
    <>
      <nav
        className={`${show ? `translate-y-0 duration-300 ease-out` : `-translate-y-full`} px-2 laptop:px-1 py-5 flex bg-white text-xs justify-between laptop:justify-around items-center w-full z-50 fixed`}
      >
        <div
          className="mx-4 laptop:hidden active:bg-blue-200"
          onClick={() => {
            setNavbar(!navbar);
          }}
        >
          {navbar ? (
            <TfiClose
              size={25}
              opacity={50}
              onClick={() => setIsActive("")}
              className={kategoriBut ? "opacity-0" : "text-slate-900"}
            />
          ) : (
            <CiMenuBurger
              size={25}
              onClick={() => setIsActive("")}
              className={kategoriBut ? "opacity-0" : "text-slate-900"}
            />
          )}
        </div>
        <div className="hover:opacity-60 active:bg-blue-200">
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
        <div className="hidden laptop:flex laptop:justify-around laptop:text-[15px] laptop:m-4 laptop:items-center">
          {role === "admin" && (
            <Link href="/dashboard" className="mx-4 hover:text-slate-400">
              DASHB
            </Link>
          )}
          <Link href="/news" className="mx-4 hover:text-slate-400">
            NEWS
          </Link>
          <Link href={`/catalog`} className="mx-4 hover:text-slate-400">
            SHOP
          </Link>
          <Link href="/about" className="mx-4 hover:text-slate-400">
            ABOUT US
          </Link>
          {data && (
            <div>
              <Link
                href="/products/checkout/transaksi"
                className="mx-4 hover:text-slate-400 font-bold"
              >
                TRANSACTIONS
              </Link>
              <Link href="" className="mx-4 hover:text-slate-400 font-bold">
                MyTicket
              </Link>
            </div>
          )}
        </div>
        <div className="hidden laptop:flex">
          {data ? (
            <div className="laptop:flex laptop:items-center laptop:justify-around laptop:mx-2">
              <div className="mx-2">
                {data.image ? (
                  <Link href={`/user`}>
                    <div className="active:bg-blue-200 laptop:rounded-full laptop:w-[50px] laptop:h-[50px] laptop:overflow-hidden">
                      <Image
                        src={data.image}
                        alt="user image"
                        width={70}
                        height={70}
                        className="laptop:w-[50px]"
                      />
                    </div>
                  </Link>
                ) : (
                  <Link className="active:bg-blue-200" href={`/user`}>
                    <FaRegUserCircle size={30} className="laptop:mx-1" />
                  </Link>
                )}
              </div>
              <div
                className="active:bg-blue-200 laptop:mx-1 laptop:bg-slate-200 laptop:p-1 laptop:text-center laptop:font-bold laptop:rounded-md laptop:cursor-pointer"
                onClick={() => {
                  logOut();
                }}
              >
                Log Out
              </div>
            </div>
          ) : (
            <div className="flex justify-around items-center">
              <Link href={`/login`}>
                <FaRegUserCircle size={30} className="mx-4" />
              </Link>
              <Link
                href={`/login`}
                className="bg-slate-200 text-[15px] p-2 rounded-md font-bold italic"
              >
                Login
              </Link>
            </div>
          )}
        </div>
      </nav>
      <div
        className={`${
          navbar ? `` : `-translate-x-full`
        } mt-20 py-4 bg-white h-screen w-screen duration-200 ease-out z-40 fixed text-[19px]`}
      >
        <div className="">
          {role === "admin" && (
            <ul className="my-4 flex justify-between px-8">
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
          )}
          <ul className="py-2 flex justify-between px-8">
            <Link
              href="/custom"
              className="active:bg-blue-200"
              onClick={() => setNavbar(!navbar)}
            >
              HOME
            </Link>
          </ul>
          <ul className="py-2 flex justify-between px-8">
            <Link
              href="/"
              className="active:bg-blue-200"
              onClick={() => setNavbar(!navbar)}
            >
              SUHE STORE
            </Link>
          </ul>
          <ul
            className={`${isActive === "featured" ? `bg-stone-100` : ``} px-8 py-2 flex justify-between`}
          >
            <div
              className="active:bg-blue-200"
              onClick={() => {
                setKategoriBut(!kategoriBut);
                setNavbar(!navbar);
                setIsActive("featured");
              }}
            >
              MY CUSTOM
            </div>
            <div
              className=""
              onClick={() => {
                setKategoriBut(!kategoriBut);
                setNavbar(!navbar);
                setIsActive("featured");
              }}
            >
              <FiArrowRight className="opacity-50 active:bg-blue-200" />
            </div>
          </ul>
        </div>
        {data ? (
          <div className="mt-10 flex justify-between items-cente px-6">
            <div className="flex justify-start items-center">
              {data.image ? (
                <Link href={`/user`} onClick={() => setNavbar(!navbar)}>
                  <div className="active:bg-blue-200 rounded-full w-[50px] h-[50px] overflow-hidden">
                    <Image
                      src={data.image}
                      alt="user image"
                      width={50}
                      height={50}
                      className="rounded-xl w-[50px]"
                    />
                  </div>
                </Link>
              ) : (
                <Link href={`/user`} onClick={() => setNavbar(!navbar)}>
                  <FaRegUserCircle
                    size={30}
                    className="mx-4 active:bg-blue-200"
                  />
                </Link>
              )}
              <Link
                href={`/user`}
                className="p-2 italic text-sm font-medium active:bg-blue-200"
                onClick={() => setNavbar(!navbar)}
              >
                {data.name}
              </Link>
            </div>
            <div
              className="active:bg-blue-200 ml-1 text-sm font-bold bg-slate-100 p-1 text-center rounded-lg cursor-pointer"
              onClick={() => {
                logOut();
                setNavbar(!navbar);
              }}
            >
              Log Out
            </div>
          </div>
        ) : (
          <div className="mt-40 flex justify-between items-center px-6">
            <div className="flex justify-start items-center">
              <FaRegUserCircle size={30} className="mx-4" />
              <Link
                href="/login"
                className="p-2 italic text-sm font-medium active:bg-blue-200"
                onClick={() => setNavbar(!navbar)}
              >
                Login
              </Link>
            </div>
          </div>
        )}
      </div>

      <div
        className={`${
          kategoriBut ? `` : `translate-x-full`
        } mt-20 py-4 bg-white h-screen w-screen duration-200 ease-out z-40 fixed text-[19px]`}
      >
        <div className="">
          <ul className="my-2 bg-stone-100 py-2 px-8">
            <div
              className="active:bg-blue-200 flex items-center"
              onClick={() => {
                setKategoriBut(!kategoriBut);
                setNavbar(!navbar);
              }}
            >
              <BsArrowLeft className="text-slate-600" size={25} />
              <div className="mx-3 text-sm text-slate-600">MY CUSTOM</div>
            </div>
          </ul>
          {kategori.map((item: kategoriProduk) => (
            <ul className="my-4 flex justify-between px-8" key={item.id}>
              <Link
                href={`/custom/jenis?search=${item.id}`}
                className="active:bg-blue-200"
                onClick={() => {
                  setKategoriBut(!kategoriBut);
                  setNavbar(false);
                }}
              >
                {item.title.toUpperCase()}
              </Link>
            </ul>
          ))}
        </div>
      </div>
    </>
  );
};

export default NavbarCustom;
