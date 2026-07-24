"use client";
import React, { useEffect, useRef, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import Link from "next/link";
import Image from "next/image";
import {
  aboutus,
  imgProduk,
  items,
  produk,
  size,
  tipeSize,
} from "@prisma/client";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { SubmitButtonCheckout } from "@/components/dashboard/product/button";
import { useFormState } from "react-dom";
import { storeDataCheckout } from "@/components/product/checkout/actions";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { FaCheckCircle } from "react-icons/fa";
import {
  IoIosArrowDropleftCircle,
  IoIosArrowDroprightCircle,
} from "react-icons/io";

export default function ProdukPage({ params }: { params: { id: string } }) {
  const [produk, setProduk] = useState<produk>();
  const [sizeList, setSizeList] = useState<size[]>([]);
  const [items, setItems] = useState<items[]>([]);
  const [tipeSize, setTipeSize] = useState<tipeSize>();
  const [imgProduk, setImgProduk] = useState<imgProduk[]>([]);
  const [term, setTerm] = useState<aboutus[]>([]);

  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role = user ? user.role : "user";
  const [idUserMe, setIdUserMe] = useState("");
  const [inputIdUser, setInputIdUser] = useState("");
  const [nonUserBut, setNonUserBut] = useState(false);

  const [state, formAction] = useFormState(storeDataCheckout, null);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setProduk(data.produk);
        setSizeList(data.sizeList);
        setItems(data.items);
        setTipeSize(data.tipeSize);
        setImgProduk(data.imgProduk);
        setTerm(data.term);
      });
  };

  const [myImages, setMyImages] = useState<imgProduk[]>([]);

  useEffect(() => {
    const fetchIdUserMe = () => {
      if (!user) {
        if (inputIdUser !== "") {
          setIdUserMe(inputIdUser);
        }
      } else {
        setIdUserMe(user.id);
      }
    };
    fetchIdUserMe();
  }, [inputIdUser]);

  //pilih size
  const [pilihSize, setPilihSize] = useState("");
  const [stok, setStok] = useState(1);
  const clickSize = (idPilih: string) => {
    const jmlStok = items.filter((item) => item.idSize === idPilih);
    setStok(jmlStok.length);
  };

  const [errSize, setErrSize] = useState("");

  const [qty, setQty] = useState(1);
  function handleTambahQty() {
    if (pilihSize) {
      if (qty < stok) {
        setQty(qty + 1);
      }
    }
  }
  function handleKurangQty() {
    if (pilihSize) {
      if (qty > 1) {
        setQty(qty - 1);
      } else {
        setQty(1);
      }
    }
  }

  // ADD TO CART
  const [resCart, setResCart] = useState("");
  const [respon, setRespon] = useState(true);
  const [klikAdd, setKilkAdd] = useState("");
  const [loadAdd, setLoadAdd] = useState(false);

  useEffect(() => {
    const addToCart = async () => {
      await fetch(
        `/api/products/cart/add?idProduk=${produk?.id}&idUser=${user.id}&idSize=${pilihSize}&qty=${qty}`,
      )
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResCart(data.res);
          setRespon(data.respon);
          setKilkAdd("");
          setLoadAdd(false);
        });
    };
    if (klikAdd) {
      addToCart();
    }
  }, [klikAdd]);

  useEffect(() => {
    setQty(1);
  }, [pilihSize]);

  useEffect(() => {
    const fetchImgProduk = () => {
      const im = imgProduk.filter((dt) => dt.idProduk === produk?.id);
      setMyImages(im);
    };
    fetchImgProduk();
  }, [produk]);

  useEffect(() => {
    fetching(`/api/products/id?search=${params.id}`);
    setResCart("");
    setPilihSize("");
    setQty(1);
  }, [resCart, state]);

  //CART CLICK
  const { debounce } = useDebounce();
  const [alertCart, setAlertCart] = useState(false);

  useEffect(() => {
    const cartClick = () => {
      setAlertCart(true);
    };
    if (resCart !== "") {
      if (respon == true) {
        cartClick();
      }
    }
  }, [resCart]);
  useEffect(() => {
    const killAlert = () => {
      setAlertCart(false);
    };
    const debounceKill = debounce(killAlert, 3000);
    if (alertCart == true) {
      debounceKill();
    }
  }, [alertCart]);

  //
  const [next, setNext] = useState(false);
  const [back, setBack] = useState(false);
  const itemRefs = useRef(new Map());
  const [indexMe, setIndexMe] = useState(0);
  useEffect(() => {
    const node = itemRefs.current.get(indexMe);
    if (node) {
      node.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [indexMe]);
  useEffect(() => {
    if (next) {
      if (indexMe == myImages.length) {
        setIndexMe(indexMe);
        setNext(false);
      } else {
        setIndexMe(indexMe + 1);
        setNext(false);
      }
    }
  }, [next]);
  useEffect(() => {
    if (back) {
      if (indexMe == 0) {
        setIndexMe(indexMe);
        setBack(false);
      } else {
        setIndexMe(indexMe - 1);
        setBack(false);
      }
    }
  }, [back]);

  return (
    <div>
      <ScrollToTop />
      <Navbar data={user} role={role} images={imgProduk} />
      <div className="h-20"></div>
      <div className="">
        <div className="px-5 tablet:px-10 laptop:px-14">
          <div className="laptop:flex laptop:justify-between">
            <div className="laptop:w-1/2 laptop:m-4">
              <div className="py-5 px-2 flex overflow-x-hidden">
                {myImages.map((img, i) => (
                  <div
                    className="min-w-full m-1"
                    key={i}
                    ref={(el) => {
                      if (el) {
                        itemRefs.current.set(i, el);
                      } else {
                        itemRefs.current.delete(i);
                      }
                    }}
                  >
                    <Image
                      src={img.image}
                      alt=""
                      width={500}
                      height={500}
                      className="w-screen laptop:w-[500px]"
                    />
                  </div>
                ))}
              </div>
              <div
                className={`flex justify-center text-sm text-slate-600 ${myImages.length == 0 ? `hidden` : ``}`}
              >
                <p>{indexMe + 1}</p>
                <p className="mx-1">/</p>
                <p>{myImages.length}</p>
              </div>
              <div
                className={`active:bg-blue-200 absolute top-[230px] left-0 ${myImages.length == 0 ? `hidden` : ``}`}
                onClick={() => setBack(true)}
              >
                <IoIosArrowDropleftCircle size={35} className="opacity-50" />
              </div>
              <div
                className={`active:bg-blue-200 absolute top-[230px] right-0 ${myImages.length == 0 ? `hidden` : ``}`}
                onClick={() => setNext(true)}
              >
                <IoIosArrowDroprightCircle size={35} className="opacity-50" />
              </div>
              <div className="flex laptop:m-4 overflow-x-scroll">
                {myImages.map((item: imgProduk, i) => (
                  <div
                    className={`${i == indexMe ? `border border-stone-500 border-[1px]` : ``}`}
                    key={item.id}
                    onClick={() => setIndexMe(i)}
                  >
                    <Image
                      src={item.image || "/user.jpg"}
                      alt=""
                      width={100}
                      height={100}
                      className="m-1 cursor-pointer active:bg-blue-200 w-[100px] h-auto"
                      unoptimized
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="laptop:w-1/2 laptop:m-4">
              <div className="p-2">
                <div className="text-2xl font-bold py-3">{produk?.title}</div>
                {produk?.percentDisc != 0 ? (
                  <div className="">
                    <div className="bg-red-600 text-white text-sm p-1.5 italic w-1/5">
                      - {produk?.percentDisc} %
                    </div>
                    <div className="my-2">
                      <div
                        className="text-md font-normal text-slate-400"
                        style={{ textDecoration: "line-through" }}
                      >
                        {rupiah.format(produk?.harga || 0)}
                      </div>
                      <div className="text-lg font-medium text-slate-600">
                        {rupiah.format(
                          produk
                            ? produk.harga -
                                (produk.harga * produk.percentDisc) / 100
                            : 0,
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="">
                    {produk?.hargaDisc != 0 ? (
                      <div className="my-2">
                        <div
                          className="text-md font-normal text-red-500"
                          style={{ textDecoration: "line-through" }}
                        >
                          {rupiah.format(produk?.harga || 0)}
                        </div>
                        <div className="text-lg font-medium text-slate-600">
                          {rupiah.format(
                            produk ? produk.harga - produk.hargaDisc : 0,
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="my-2 text-lg font-medium text-slate-600">
                        {rupiah.format(produk?.harga || 0)}
                      </div>
                    )}
                  </div>
                )}

                <div className="text-xs italic">
                  {produk?.isPajak == true
                    ? `* Belum termasuk PPN dan Ongkir`
                    : `* Belum termasuk ongkos kirim (shipping)`}
                </div>
                <div className="">
                  <p className="text-[14px] py-1">Pilih Size (Tersedia) :</p>
                  <div className="grid grid-cols-4">
                    {sizeList.map((item: size) => {
                      const jmlStok = items.filter(
                        (data: items) => data.idSize === item.id,
                      );
                      const currentStok = jmlStok.length;
                      return (
                        <option
                          className={
                            !currentStok
                              ? `hidden`
                              : `${item.id === pilihSize ? `bg-slate-800 text-white` : ``} text-center border-[1px] border-slate-500 py-2 px-6 rounded-xl m-1 text-[17px]`
                          }
                          key={item.id}
                          onClick={() => {
                            setPilihSize(item.id);
                            clickSize(item.id);
                            setErrSize("");
                          }}
                        >
                          {item.title}
                        </option>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="flex justify-around items-center">
                <div className="flex items-center justify-around p-2">
                  <p className="flex items-center p-3 my-3 text-sm font-bold tracking-[1px]">
                    Qty:
                  </p>
                  <div
                    className={`active:bg-blue-200 bg-stone-100 flex items-center font-bold p-3 rounded-lg my-3 cursor-pointer ${pilihSize !== "" ? `opacity-100` : `opacity-0`}`}
                    onClick={handleKurangQty}
                  >
                    -
                  </div>
                  <input
                    type="text"
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                    className="w-1/4 text-center border-[1px] border-slate-300 px-3 py-2 rounded-md"
                    disabled
                  />
                  <div
                    className={`active:bg-blue-200 bg-stone-100 flex items-center font-bold p-3 rounded-lg my-3 cursor-pointer ${pilihSize !== "" ? `opacity-100` : `opacity-0`}`}
                    onClick={handleTambahQty}
                  >
                    +
                  </div>
                </div>
              </div>
              {pilihSize ? (
                <div className="">
                  {stok > 10 ? (
                    <div className="">( In Stock )</div>
                  ) : (
                    <div className="italic">( Out of Stock )</div>
                  )}
                </div>
              ) : (
                <></>
              )}
              <div className="my-3">
                {session ? (
                  <form action={formAction}>
                    <input
                      type="text"
                      name="idUser"
                      value={user.id}
                      className="hidden"
                      readOnly
                    />
                    <input
                      type="text"
                      name="idProduk"
                      defaultValue={produk?.id}
                      className="hidden"
                    />
                    <input
                      type="text"
                      name="idSize"
                      value={pilihSize}
                      className="hidden"
                      onChange={() => setPilihSize(pilihSize)}
                    />
                    <input
                      type="text"
                      name="qty"
                      value={qty}
                      className="hidden"
                      onChange={() => setQty(qty)}
                    />
                    <div className="flex justify-around">
                      <SubmitButtonCheckout label="upload" />
                      {pilihSize ? (
                        <div
                          onClick={() => {
                            setKilkAdd("add");
                            setLoadAdd(true);
                          }}
                          className={`bg-slate-100 text-slate-700 font-medium py-2.5 px-6 text-base rounded-md text-center cursor-pointer w-full`}
                        >
                          {loadAdd == true ? `Adding...` : `Add to Chart`}
                        </div>
                      ) : (
                        <div
                          onClick={() =>
                            setErrSize("Pilih Size Terlebih Dahulu !")
                          }
                          className="bg-slate-100 text-slate-700 font-medium py-2.5 px-6 text-base rounded-md text-center cursor-pointer w-full"
                        >
                          Add to Chart
                        </div>
                      )}
                    </div>
                    <div aria-live="polite" aria-atomic="true">
                      <p className="text-sm text-red-500 mt-2">
                        {state?.error?.idSize}
                      </p>
                    </div>
                    <div aria-live="polite" aria-atomic="true">
                      <p className="text-sm text-red-500 mt-2">{errSize}</p>
                    </div>
                    <div aria-live="polite" aria-atomic="true">
                      <p className="text-sm text-red-500 mt-2">
                        {!respon && (
                          <div className="">
                            Cart tidak tersedia. Silahkan Buy Now.
                          </div>
                        )}
                      </p>
                    </div>
                  </form>
                ) : (
                  <div className="">
                    <form action={formAction}>
                      <input
                        type="text"
                        name="idUser"
                        value={idUserMe}
                        className="hidden"
                        readOnly
                      />
                      <input
                        type="text"
                        name="idProduk"
                        defaultValue={produk?.id}
                        className="hidden"
                      />
                      <input
                        type="text"
                        name="idSize"
                        value={pilihSize}
                        className="hidden"
                        onChange={() => setPilihSize(pilihSize)}
                      />
                      <input
                        type="text"
                        name="qty"
                        value={qty}
                        className="hidden"
                        onChange={() => setQty(qty)}
                      />
                      <div className="">
                        {!nonUserBut ? (
                          <div className="">
                            <button
                              onClick={() => setNonUserBut(!nonUserBut)}
                              className={`bg-slate-800 text-white w-full font-medium py-2.5 px-6 text-base rounded-md hover:bg-slate-600`}
                            >
                              Checkout
                            </button>
                          </div>
                        ) : (
                          <div className="">
                            <p className="text-sm p-2 bg-stone-100 italic">
                              Anda belum login account. Transaksi diproses
                              melalui Non User Gate. Silahkan masukkan email
                              untuk ID Transaksi anda.
                            </p>
                            <div className="my-3 px-2 py-1 border-[1px] border-slate-600 rounded-md focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                              <p className="text-xs text-stone-600">Email :</p>
                              <input
                                type="email"
                                className="w-full focus:outline-none"
                                onChange={(e: any) => {
                                  setInputIdUser(e.target.value);
                                }}
                              />
                            </div>
                            {inputIdUser !== "" && (
                              <SubmitButtonCheckout label="upload" />
                            )}
                          </div>
                        )}
                      </div>
                      <div aria-live="polite" aria-atomic="true">
                        <p className="text-sm text-red-500 mt-2">
                          {state?.error?.idSize}
                        </p>
                      </div>
                      <div aria-live="polite" aria-atomic="true">
                        <p className="text-sm text-red-500 mt-2">{errSize}</p>
                      </div>
                      <div aria-live="polite" aria-atomic="true">
                        <p className="text-sm text-red-500 mt-2">
                          {!respon && (
                            <div className="">
                              Cart tidak tersedia. Silahkan Buy Now.
                            </div>
                          )}
                        </p>
                      </div>
                    </form>
                  </div>
                )}
              </div>
              <div className="my-10">
                <div className="">
                  <p className="m-2 py-2 text-xl font-bold border-b">
                    Detail Product
                  </p>
                  <p
                    dangerouslySetInnerHTML={{
                      __html: produk?.deskripsi || "",
                    }}
                    className="text-justify mx-2"
                  ></p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 mb-2 mx-2 bg-slate-100">
            <div className="px-5 py-2 text-slate-800 font-bold text-xl text-center">
              Size Chart
            </div>
            <p className="px-3 text-center text-[13px] text-slate-600 italic">
              List Ukuran Jersey by SUHE Apparel
            </p>
            <Link
              href={tipeSize?.image || `/user.jpg`}
              className="flex justify-center"
            >
              <Image
                src={tipeSize?.image || `/user.jpg`}
                alt="size"
                width={600}
                height={600}
                className="m-2 w-[320px] laptop:w-[600px]"
              />
            </Link>
          </div>
          <div className="mb-6">
            {term.map((trm) => (
              <div className="" key={trm.id}>
                <p className="m-2 py-2 text-xl font-bold border-b">
                  {trm.subTitle}
                </p>
                <p
                  dangerouslySetInnerHTML={{ __html: trm.isi }}
                  className="p-2 text-[14px] text-slate-600"
                ></p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {alertCart == false ? (
        <></>
      ) : (
        <div className="absolute top-[720px] right-14 bg-slate-900/80 rounded-md flex justify-center items-center p-2">
          <FaCheckCircle size={20} className="text-green-600" />
          <p className="text-white mx-2">Cart berhasil ditambahkan !</p>
        </div>
      )}
    </div>
  );
}
