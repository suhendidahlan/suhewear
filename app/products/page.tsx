"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { rupiah } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import { useSearchParams } from "next/navigation";
import { aboutus, imgProduk, items, produk } from "@prisma/client";
import { TiDeleteOutline } from "react-icons/ti";
import { RiSearch2Line } from "react-icons/ri";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { FiArrowRight, FiX } from "react-icons/fi";
import { CiFilter } from "react-icons/ci";
import { TfiArrowLeft, TfiClose } from "react-icons/tfi";

const ShopPage = () => {
  const params = useSearchParams();
  const category = params.get("category");
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role = user ? user.role : "user";
  const [products, setProducts] = useState<produk[]>([]);
  const [result, setResult] = useState<produk[]>([]);
  const [allProducts, setAllProducts] = useState<produk[]>([]);
  const [allItems, setAllItems] = useState<items[]>([]);
  const [imgProduk, setImgProduk] = useState<imgProduk[]>([]);
  const [judul, setJudul] = useState("");
  const [highestPrice, setHighestPrice] = useState(0);
  const [lowestPrice, setLowestPrice] = useState(0);

  // SEARCH PAGE
  const [cari, setCari] = useState("");
  const [butCari, setButCari] = useState("");
  const { debounce } = useDebounce();

  const fetchCari = () => {
    if (cari !== "") {
      const cariProduk = allProducts.filter((data) =>
        data.title.toLowerCase().includes(cari.toLowerCase()),
      );
      setResult(cariProduk);
      setButCari("");
    } else {
      setResult(allProducts);
      setButCari("");
    }
  };

  useEffect(() => {
    const debounceSearch = debounce(fetchCari, 3000);
    if (butCari !== "") {
      debounceSearch();
    }
  }, [butCari]);

  // FILTER & SORT
  const [butFilter, setButFilter] = useState(false);
  const [filterDisc, setFilterDisc] = useState("");

  useEffect(() => {
    const fetchFilterDisc = () => {
      if (filterDisc !== "") {
        const filPro = products.filter(
          (dt) => dt.hargaDisc > 0 || dt.percentDisc > 0,
        );
        setResult(filPro);
        setFilterDisc("");
      }
    };
    if (filterDisc !== "") {
      fetchFilterDisc();
    }
  }, [filterDisc]);
  //
  const [butFilterPrice, setButFilterPrice] = useState(false);
  const [filterPriceFrom, setFilterPriceFrom] = useState(0);
  const [filterPriceTo, setFilterPriceTo] = useState(0);
  const [filterPriceGo, setFilterPriceGo] = useState("");

  useEffect(() => {
    const fetchFilterPrice = () => {
      if (filterPriceFrom > 0 && filterPriceTo > 0) {
        const fil = products.filter(
          (dt) => dt.harga > filterPriceFrom && dt.harga < filterPriceTo,
        );
        setResult(fil);
      }
    };
    if (filterPriceGo !== "") {
      fetchFilterPrice();
    }
  }, [filterPriceGo]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setAllItems(data.allItems);
          setProducts(data.products);
          setResult(data.products);
          setJudul(data.judul);
          setAllProducts(data.products);
          setImgProduk(data.imgProduk);
          setHighestPrice(data.highestPrice);
          setLowestPrice(data.lowestPrice);
        });
    };
    fetching(`/api/products?category=${category}&search=${search}`);
  }, [search]);

  //
  const [lastScrollY, setLastScrollY] = useState(0);
  const controlNavbar = () => {
    setLastScrollY(window.scrollY);
  };
  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  return (
    <div className="">
      {/* <ScrollToTop /> */}
      <Navbar data={user} role={role} images={imgProduk} />
      <div className="h-20"></div>
      <div className="mt-[25px] px-5 pb-2 text-3xl font-bold tracking-[1px]">
        {judul}
      </div>
      <div className="flex justify-between items-center w-full">
        <div className="text-[15px] text-slate-600 w-1/2 px-4 underline">
          {result.length} Product{result.length > 1 ? `s` : ``}
        </div>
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
      {judul === "Search" && (
        <div className="mx-5 mt-2 mb-10">
          <div className="shadow-md flex justify-between items-center border border-gray-300 rounded-sm focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
            <div className="px-2 py-1 w-[70%]">
              <p className="text-xs text-stone-600">Search</p>
              <input
                type="text"
                name="isi"
                className="w-full focus:outline-none"
                onChange={(e: any) => {
                  setCari(e.target.value);
                }}
                value={cari}
              />
            </div>
            <div className="w-[30%] flex justify-around">
              <button
                onClick={() => {
                  setCari("");
                  setButCari("go");
                }}
              >
                <TiDeleteOutline
                  size={25}
                  className="opacity-30 active:bg-blue-200"
                />
              </button>
              <div className="text-stone-400">|</div>
              <button
                className="active:bg-blue-200"
                onClick={() => setButCari("go")}
                type="submit"
              >
                <RiSearch2Line size={25} className="opacity-30" />
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="container grid grid-cols-2 tablet:grid-cols-3 laptop:grid-cols-4 max-w-full my-4">
        {result.map((data: produk, i) => {
          const items = allItems.filter((item) => item.idProduk === data.id);
          const imgP = imgProduk.filter((dt) => dt.idProduk === data.id)[0];
          return (
            <div
              className={`m-0.5 block text-center rounded-md duration-300 ease-out`}
              key={data.id}
            >
              <div className="p-2 flex justify-center">
                {data.status === "sold out" || items.length == 0 ? (
                  <div>
                    <div className="bg-slate-700 text-white text-xs rounded-lg p-1.5 italic absolute">
                      sold out
                    </div>
                    <div>
                      <Image
                        className="rounded-md opacity-50 grayscale tablet:w-[300px] laptop:w-[400px]"
                        src={imgP.image || "/user.jpg"}
                        alt={data.title}
                        width={160}
                        height={20}
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    {data.percentDisc == 0 ? (
                      <div>
                        <Link href={`/products/${data.id}`}>
                          <Image
                            className="rounded-md tablet:w-[300px] laptop:w-[400px]"
                            src={imgP.image}
                            alt={data.title}
                            width={160}
                            height={200}
                          />
                        </Link>
                      </div>
                    ) : (
                      <div>
                        <div className="bg-red-600 text-white text-xs absolute p-1.5 italic">
                          - {data.percentDisc} %
                        </div>
                        <Link href={`/products/${data.id}`}>
                          <Image
                            className="rounded-md tablet:w-[300px] laptop:w-[400px]"
                            src={imgP.image}
                            alt={data.title}
                            width={160}
                            height={200}
                          />
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div className="py-1 px-2 text-[13px] font-bold">
                {data.status === "sold out" || items.length == 0 ? (
                  <div>{data.title}</div>
                ) : (
                  <Link
                    className="active:bg-blue-200"
                    href={`/products/${data.id}`}
                  >
                    {data.title}
                  </Link>
                )}
              </div>
              {data.percentDisc > 0 ? (
                <div className="flex justify-around items-center mb-4 py-0.5 px-2">
                  <div
                    className="text-xs font-light"
                    style={{ textDecoration: "line-through" }}
                  >
                    {rupiah.format(data.harga)}
                  </div>
                  <div className="text-sm font-normal">
                    {rupiah.format(
                      data.harga - (data.harga * data.percentDisc) / 100,
                    )}
                  </div>
                </div>
              ) : (
                <div className="">
                  {data.hargaDisc > 0 ? (
                    <div className="flex justify-around items-center mb-4 py-0.5 px-2">
                      <div
                        className="text-xs font-light text-red-500"
                        style={{ textDecoration: "line-through" }}
                      >
                        {rupiah.format(data.harga)}
                      </div>
                      <div className="text-sm font-normal">
                        {rupiah.format(data.harga - data.hargaDisc)}
                      </div>
                    </div>
                  ) : (
                    <div className="mb-4 py-0.5 px-2 text-sm font-normal">
                      {rupiah.format(data.harga)}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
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
              onClick={() => setButFilter(false)}
            >
              <TfiClose size={25} opacity={50} />
            </div>
          </div>
          <div className="my-14">
            <div
              className="flex justify-between items-center my-4"
              onClick={() => {
                setFilterDisc("search");
                setButFilter(false);
              }}
            >
              <div className="active:bg-blue-200">Discount</div>
              <FiArrowRight className="opacity-50 active:bg-blue-200" />
            </div>
            <div
              className="flex justify-between items-center my-4"
              onClick={() => setButFilterPrice(!butFilterPrice)}
            >
              <div className="active:bg-blue-200">Price</div>
              <FiArrowRight className="opacity-50 active:bg-blue-200" />
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${
          butFilterPrice ? `` : `-translate-x-full`
        } bg-stone-500/70 h-screen w-full duration-200 absolute top-0 ease-out z-40 text-[18px]`}
      >
        <div className="bg-white w-[80%] mt-20 px-8 py-4 h-screen">
          <div className="flex justify-between items-center py-4 border-b">
            <div className="text-[15px] italic">Filter Price</div>
            <div
              className="active:bg-blue-200"
              onClick={() => setButFilterPrice(false)}
            >
              <TfiArrowLeft size={25} opacity={50} />
            </div>
          </div>
          <div className="my-14">
            <div className="my-4">
              <p className="text-[15px] font-bold mb-2 mx-2">From :</p>
              <div className="relative mb-3 w-full">
                <input
                  type="number"
                  className="shadow-md py-2 px-4 text-sm rounded-md border border-gray-200 w-full"
                  placeholder="From"
                  onChange={(e: any) => setFilterPriceFrom(e.target.value)}
                />
              </div>
            </div>
            <div className="my-4">
              <p className="text-[15px] font-bold mb-2 mx-2">To :</p>
              <div className="relative mb-3 w-full">
                <input
                  type="number"
                  className="shadow-md py-2 px-4 text-sm rounded-md border border-gray-200 w-full"
                  placeholder="To"
                  onChange={(e: any) => setFilterPriceTo(e.target.value)}
                />
              </div>
            </div>
            <div className="my-8">
              {filterPriceFrom > 0 && filterPriceTo > 0 ? (
                <button
                  className="px-8 py-2 bg-slate-700 rounded-md text-white"
                  onClick={() => {
                    setFilterPriceGo("go");
                    setButFilterPrice(false);
                    setButFilter(false);
                  }}
                >
                  Set
                </button>
              ) : (
                <></>
              )}
            </div>
            <div className="my-10 text-[15px]">
              <div className="my-2">
                <p className="underline">
                  Lowest Price {rupiah.format(lowestPrice)}
                </p>
              </div>
              <div className="my-2">
                <p className="underline">
                  Highest Price {rupiah.format(highestPrice)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {result.length == 0 && (
        <div className="text-center italic my-10">No Product Found</div>
      )}
    </div>
  );
};

export default ShopPage;
