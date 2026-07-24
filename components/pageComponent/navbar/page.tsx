"use client";
import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { FaRegUserCircle } from "react-icons/fa";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { RiDeleteBin2Line, RiSearch2Line } from "react-icons/ri";
import { IoIosArrowDown, IoMdClose } from "react-icons/io";
import { FiArrowRight } from "react-icons/fi";
import { useEffect, useState } from "react";
import React from "react";
import { logOut } from "./sign-out";
import {
  collabsProduk,
  gambar,
  imgProduk,
  items,
  jenisProduk,
  kategoriProduk,
  produk,
  size,
  User,
} from "@prisma/client";
import { rupiah } from "../intl/intl";
import { deleteDataCart } from "@/components/product/cart/actions";
import { useFormState, useFormStatus } from "react-dom";
import { storeDataCheckoutCart } from "@/components/product/checkout/actions";
import { SubmitButtonCheckout } from "@/components/dashboard/product/button";
import { TfiClose } from "react-icons/tfi";
import { CiMenuBurger } from "react-icons/ci";
import { BsArrowLeft } from "react-icons/bs";
import useDebounce from "../debounce/useDebounce";
import { ImagePemain } from "../image/imagePemain";

interface Props {
  data: User | undefined;
  role: string | null;
  images: imgProduk[];
}

interface PropsCart {
  id: string;
  title: string;
  size: string;
  weight: number;
  qty: number;
  price: number;
}

const Navbar = ({ data, role, images }: Props) => {
  const [navbar, setNavbar] = useState(false);
  const [competNav, setCompetNav] = useState(false);
  const [kategoriBut, setKategoriBut] = useState(false);
  const [jenisBut, setJenisBut] = useState(false);
  const [collabsBut, setCollabsBut] = useState(false);
  const [cartBut, setCartBut] = useState(false);
  const [isActive, setIsActive] = useState("");

  const [logo, setLogo] = useState<gambar[]>([]);

  const [navLogoA, setNavLogoA] = useState<gambar>();
  const [navLogoB, setNavLogoB] = useState<gambar>();
  useEffect(() => {
    if (logo.length > 0) {
      setNavLogoA(logo[0]);
      setNavLogoB(logo[1]);
    }
  }, [logo]);

  const [kategori, setKategori] = useState<kategoriProduk[]>([]);
  const [jenis, setJenis] = useState<jenisProduk[]>([]);
  const [collabs, setCollabs] = useState<collabsProduk[]>([]);

  //CART
  const [itemsCart, setItemsCart] = useState<items[]>([]);
  const [items, setItems] = useState<items[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const totalPriceCart: number[] = [];
  const [allProduk, setAllProduk] = useState<produk[]>([]);
  const [allSize, setAllSize] = useState<size[]>([]);
  useEffect(() => {
    if (items.length > 0) {
      const itm = items.filter((obj, i, arr) => {
        return (
          arr.findIndex(
            (dt) => dt.idProduk === obj.idProduk && dt.idSize === obj.idSize,
          ) === i
        );
      });
      setItemsCart(itm);
    } else {
      setItemsCart([]);
    }
  }, [items]);
  useEffect(() => {
    if (totalPriceCart.length > 0) {
      const ttlP = totalPriceCart.reduce((x, y) => x + y, 0);
      setTotalPrice(ttlP);
    }
  }, [totalPriceCart]);
  //delete cart
  const [resDel, setResDel] = useState("");
  const { pending } = useFormStatus();

  const [myItemDel, setMyItemDel] = useState<items>();
  const [itemsDel, setItemsDel] = useState<items[]>([]);
  useEffect(() => {
    if (myItemDel) {
      const itmD = items.filter(
        (dt) =>
          dt.idProduk === myItemDel.idProduk && dt.idSize === myItemDel.idSize,
      );
      setItemsDel(itmD);
    }
  }, [myItemDel]);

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

  // CHECKOUT
  const [state, formAction] = useFormState(storeDataCheckoutCart, null);

  useEffect(() => {
    const fetchItems = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setItems(data.items);
          setAllProduk(data.allProduk);
          setAllSize(data.allSize);
        });
    };
    if (data) {
      fetchItems(`/api/products/cart?idUser=${data.id}`);
    }
    setResDel("");
  }, [data, resDel]);

  useEffect(() => {
    const handleDeleteCart = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(itemsDel),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResDel(data.res);
        });
    };
    if (itemsDel.length > 0) {
      handleDeleteCart(`/api/products/cart/delete`);
    }
  }, [itemsDel]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setLogo(data.logo);
          setKategori(data.kategori);
          setJenis(data.jenis);
          setCollabs(data.collabs);
        });
    };
    fetching(`/api/navbar?search=navUtama`);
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
              className={
                kategoriBut || jenisBut || collabsBut
                  ? "opacity-0"
                  : "text-slate-900"
              }
            />
          ) : (
            <CiMenuBurger
              size={25}
              onClick={() => setIsActive("")}
              className={
                kategoriBut || jenisBut || collabsBut
                  ? "opacity-0"
                  : "text-slate-900"
              }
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
          <div
            className="mx-4"
            onMouseEnter={() => setCompetNav(true)}
            onMouseLeave={() => setCompetNav(false)}
          >
            <div className="flex justify-center items-center hover:text-slate-400">
              <div className="">COMPETITION</div>
              <IoIosArrowDown size={20} className="text-slate-900" />
            </div>
            <div
              className={
                competNav ? "bg-stone-100 absolute px-4 py-2" : "hidden"
              }
            >
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href="/matches/pertandingan" className="">
                  Jadwal&Result
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/teams`} className="">
                  Teams
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/matches/standings`} className="">
                  Klasemen
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/matches/bagan`} className="">
                  Bagan
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/matches/topscorer`} className="">
                  Top Scorer
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/supportive`} className="">
                  Supportive
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/matches/regulation`} className="">
                  Regulation
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/gallery`} className="">
                  Gallery
                </Link>
              </ul>
              <ul className="my-4 flex justify-between hover:text-slate-400 hover:underline">
                <Link href={`/registration/team`} className="">
                  Registrasi Tim
                </Link>
              </ul>
            </div>
          </div>
          <Link href="/ticket" className="mx-4 hover:text-slate-400">
            TICKETS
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
        <div className="flex laptop:items-center">
          <Link
            href={`/products?category=other&search=search`}
            className="px-4 active:bg-blue-200"
          >
            <RiSearch2Line size={30} className="text-slate-900" />
          </Link>
          <div
            className="px-4 active:bg-blue-200"
            onClick={() => setCartBut(!cartBut)}
          >
            <HiOutlineShoppingBag
              size={30}
              className={`text-slate-900 laptop:${
                data ? "hidden" : "text-slate-900"
              }`}
            />
            {itemsCart.length > 0 && (
              <button className="p-1 font-bold text-[14px] bg-slate-200 rounded-md absolute top-12">
                {itemsCart.length}
              </button>
            )}
          </div>
        </div>
        <div className="hidden laptop:flex">
          {data ? (
            <div className="laptop:flex laptop:items-center laptop:justify-around laptop:mx-2">
              <div className="mx-2">
                {data.image ? (
                  <Link href={`/user`}>
                    <div className="active:bg-blue-200 laptop:rounded-full laptop:w-[50px] laptop:h-[50px] laptop:overflow-hidden">
                      <ImagePemain
                        src={data.keyImage || "/user.jpg"}
                        alt="user image"
                        width={70}
                        height={70}
                        myClass="laptop:w-[50px]"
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
              href="/"
              className="active:bg-blue-200"
              onClick={() => setNavbar(!navbar)}
            >
              HOME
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
              FEATURED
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
          <ul
            className={`${isActive === "jenis" ? `bg-stone-100` : ``} px-8 py-2 flex justify-between`}
          >
            <div
              className="active:bg-blue-200"
              onClick={() => {
                setJenisBut(!jenisBut);
                setNavbar(!navbar);
                setIsActive("jenis");
              }}
            >
              SHOP NOW
            </div>
            <div
              className=""
              onClick={() => {
                setJenisBut(!jenisBut);
                setNavbar(!navbar);
                setIsActive("jenis");
              }}
            >
              <FiArrowRight className="opacity-50 active:bg-blue-200" />
            </div>
          </ul>
          <ul
            className={`${isActive === "collabs" ? `bg-stone-100` : ``} px-8 py-2 flex justify-between`}
          >
            <div
              className="active:bg-blue-200"
              onClick={() => {
                setCollabsBut(!collabsBut);
                setNavbar(!navbar);
                setIsActive("collabs");
              }}
            >
              COLLABORATION
            </div>
            <div
              className=""
              onClick={() => {
                setCollabsBut(!collabsBut);
                setNavbar(!navbar);
                setIsActive("collabs");
              }}
            >
              <FiArrowRight className="opacity-50 active:bg-blue-200" />
            </div>
          </ul>
          <ul className={`px-8 py-2 flex justify-between`}>
            <Link
              href="/news"
              className="active:bg-blue-200"
              onClick={() => setNavbar(!navbar)}
            >
              ARTICLES
            </Link>
          </ul>
          <ul className={`px-8 py-2 flex justify-between`}>
            <Link
              href="/custom"
              className="active:bg-blue-200"
              onClick={() => setNavbar(!navbar)}
            >
              CUSTOM
            </Link>
          </ul>
          <div>
            <ul className={`px-8 py-2 flex justify-between`}>
              <Link
                href={
                  data
                    ? `/transaksi/products`
                    : `/transaksi/products/inputEmail`
                }
                className="active:bg-blue-200"
                onClick={() => setNavbar(!navbar)}
              >
                TRANSACTIONS
              </Link>
            </ul>
          </div>
          {data && (
            <div className="">
              <ul className={`px-8 py-2 flex justify-between`}>
                <Link
                  href={`/user`}
                  className="active:bg-blue-200"
                  onClick={() => setNavbar(!navbar)}
                >
                  MY ACCOUNT
                </Link>
              </ul>
            </div>
          )}
        </div>
        {data ? (
          <div className="mt-10 flex justify-between items-cente px-6">
            <div className="flex justify-start items-center">
              {data.image ? (
                <Link href={`/user`} onClick={() => setNavbar(!navbar)}>
                  <div className="active:bg-blue-200 rounded-full w-[50px] h-[50px] overflow-hidden">
                    <ImagePemain
                      src={data.keyImage || "/user.jpg"}
                      alt="user image"
                      width={50}
                      height={50}
                      myClass="rounded-xl w-[50px]"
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
          <ul className="my-2 bg-stone-100 py-4 px-8">
            <div
              className="active:bg-blue-200 flex items-center"
              onClick={() => {
                setKategoriBut(!kategoriBut);
                setNavbar(!navbar);
              }}
            >
              <BsArrowLeft className="text-slate-600" size={25} />
              <div className="mx-3 text-sm text-slate-600">FEATURED</div>
            </div>
          </ul>
          <ul className="my-4 flex justify-between px-8">
            <Link
              href={`/products?category=other&search=all`}
              className="active:bg-blue-200"
              onClick={() => {
                setKategoriBut(!kategoriBut);
                setNavbar(false);
              }}
            >
              NEW ARRIVALS
            </Link>
          </ul>
          {kategori.map((item: kategoriProduk) => (
            <ul className="my-4 flex justify-between px-8" key={item.id}>
              <Link
                href={`/products?category=featured&search=${item.id}`}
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

      <div
        className={`${
          jenisBut ? `` : `translate-x-full`
        } mt-20 py-4 bg-white h-screen w-screen duration-200 ease-out z-40 fixed text-[19px]`}
      >
        <div className="">
          <ul className="my-2 bg-stone-100 py-4 px-8">
            <div
              className="active:bg-blue-200 flex items-center"
              onClick={() => {
                setJenisBut(!jenisBut);
                setNavbar(!navbar);
              }}
            >
              <BsArrowLeft className="text-slate-600" size={25} />
              <div className="mx-3 text-sm text-slate-600">SHOP NOW</div>
            </div>
          </ul>
          {jenis.map((item: jenisProduk) => (
            <ul className="my-4 flex justify-between px-8" key={item.id}>
              <Link
                href={`/products?category=${`shop now`}&search=${item.id}`}
                className="active:bg-blue-200"
                onClick={() => setJenisBut(false)}
              >
                {item.title.toUpperCase()}
              </Link>
            </ul>
          ))}
        </div>
      </div>

      <div
        className={`${
          collabsBut ? `` : `translate-x-full`
        } mt-20 py-4 bg-white h-screen w-screen duration-200 ease-out z-40 fixed text-[19px]`}
      >
        <div className="">
          <ul className="my-2 bg-stone-100 py-4 px-8">
            <div
              className="active:bg-blue-200 flex items-center"
              onClick={() => {
                setCollabsBut(!collabsBut);
                setNavbar(!navbar);
              }}
            >
              <BsArrowLeft className="text-slate-600" size={25} />
              <div className="mx-3 text-sm text-slate-600">COLLABORATION</div>
            </div>
          </ul>
          {collabs.map((item: collabsProduk) => (
            <ul className="my-4 flex justify-between px-8" key={item.id}>
              <Link
                href={`/products?category=collabs&search=${item.id}`}
                className="active:bg-blue-200"
                onClick={() => setCollabsBut(false)}
              >
                {item.title.toUpperCase()}
              </Link>
            </ul>
          ))}
        </div>
      </div>

      <div
        className={`${
          cartBut ? `opacity-100` : `-translate-y-full opacity-0`
        } w-full bg-stone-500/80 fixed laptop:w-[80%] h-screen z-50 duration-300 delay-300 ease-out`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[90%]">
          <div className="flex justify-between my-2">
            <button
              onClick={() => {
                setCartBut(!cartBut);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer active:bg-blue-200"
            >
              <TfiClose size={25} />
            </button>
          </div>
          <p className="font-bold text-xl text-center bg-stone-100 rounded-md p-2 mb-5">
            MY CART
          </p>
          <div className="mt-4 h-[600px] overflow-y-scroll">
            {itemsCart.map((item: items) => {
              const newObj = allProduk.filter(
                (data) => data.id === item.idProduk,
              )[0];
              const newSize = allSize.filter(
                (data) => data.id === item.idSize,
              )[0];
              const img = images.filter(
                (dt) => dt.idProduk === item.idProduk,
              )[0];
              const qty = items.filter(
                (dt) =>
                  dt.idProduk === item.idProduk && dt.idSize === item.idSize,
              );
              const hargaDisPersen = (newObj.harga * newObj.percentDisc) / 100;
              const priceDispersen = newObj.harga - hargaDisPersen;
              const priceDisCut = newObj.harga - newObj.hargaDisc;
              if (newObj.percentDisc > 0) {
                totalPriceCart.push(priceDispersen * qty.length);
              } else if (newObj.hargaDisc > 0 && newObj.percentDisc == 0) {
                totalPriceCart.push(priceDisCut * qty.length);
              } else {
                totalPriceCart.push(newObj.harga * qty.length);
              }
              return (
                <div className="my-2" key={item.id}>
                  <div className="flex justify-around items-start">
                    <div className="w-[10%]">
                      <button
                        onClick={() => {
                          setMyItemDel(item);
                        }}
                        disabled={pending}
                        className="font-bold p-1 text-stone-500 rounded-md cursor-pointer active:bg-blue-200"
                      >
                        {pending ? "Del.." : <RiDeleteBin2Line size={20} />}
                      </button>
                    </div>
                    <div className="w-[25%]">
                      <Image
                        src={img.image}
                        alt=""
                        width={200}
                        height={200}
                        className="m-1 w-[70px] laptop:w-[200px]"
                      />
                    </div>
                    <div className="w-[40%]">
                      <div className="my-1 text-[13px] font-medium">
                        {newObj.title}
                      </div>
                      <div className="text-[11px] text-slate-500 italic">
                        Weight : {newObj.berat * qty.length} gr
                      </div>
                      <div className="text-[11px] text-slate-500 italic">
                        Size : {newSize.title}
                      </div>
                      <div className="text-[11px] italic bg-stone-100">
                        Qty : {qty.length} pcs
                      </div>
                      <div className="w-3/4 my-1">
                        {newObj.percentDisc > 0 && (
                          <div className="bg-red-600 text-white text-xs p-1.5 italic">
                            - {newObj.percentDisc} %
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="w-[25%]">
                      {newObj.percentDisc > 0 ? (
                        <div className="">
                          <div
                            className="m-1 text-sm font-medium text-slate-400 italic"
                            style={{ textDecoration: "line-through" }}
                          >
                            {rupiah.format(newObj.harga * qty.length) || 0}
                          </div>
                          <div className="m-1 text-sm font-medium text-slate-500">
                            {rupiah.format(priceDispersen * qty.length) || 0}
                          </div>
                        </div>
                      ) : (
                        <div className="">
                          {newObj.hargaDisc > 0 ? (
                            <div className="">
                              <div
                                className="m-1 text-sm font-medium text-red-600"
                                style={{ textDecoration: "line-through" }}
                              >
                                {rupiah.format(newObj.harga * qty.length) || 0}
                              </div>
                              <div className="m-1 text-sm font-medium text-slate-500">
                                {rupiah.format(priceDisCut * qty.length) || 0}
                              </div>
                            </div>
                          ) : (
                            <div className="m-1 text-sm font-medium text-slate-500">
                              {rupiah.format(newObj.harga * qty.length) || 0}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="border-t py-2">
              {itemsCart.length > 0 && (
                <div className="text-center text-xl italic">
                  Total : {rupiah.format(totalPrice)}
                </div>
              )}
            </div>
            <div className="">
              {itemsCart.length == 0 && (
                <div className="text-center font-bold text-2xl italic">
                  Cart is empty
                </div>
              )}
            </div>
            {data ? (
              <form action={formAction} className="my-5">
                <input
                  type="text"
                  name="idUser"
                  className="hidden"
                  defaultValue={data.id}
                />
                {itemsCart.length == 0 ? (
                  <></>
                ) : (
                  <div className="px-10">
                    <SubmitButtonCheckout label="update" />
                  </div>
                )}
              </form>
            ) : (
              <></>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
