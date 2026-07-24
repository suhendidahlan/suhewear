"use client";
import React, { useEffect, useState } from "react";
import { FaInfo, FaYoutube } from "react-icons/fa";
import {
  MdFormatAlignLeft,
  MdOutlineGeneratingTokens,
  MdOutlineQrCodeScanner,
  MdOutlineWidgets,
} from "react-icons/md";
import { RiHomeSmileLine } from "react-icons/ri";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
import Link from "next/link";
import {
  imgProduk,
  items,
  produk,
  size,
  transaksiProduk,
  User,
} from "@prisma/client";
import { MenuNavbar, MenuUtama } from "@/components/dashboard/menu/data";
import { LuUsers } from "react-icons/lu";
import { PiNewspaperLight } from "react-icons/pi";
import { FaClipboardUser } from "react-icons/fa6";
import { ImFilePicture } from "react-icons/im";
import { Session } from "inspector/promises";
import Image from "next/image";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { TfiClose } from "react-icons/tfi";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { TbTruckDelivery } from "react-icons/tb";
import { FiEdit } from "react-icons/fi";
import { IoIosResize } from "react-icons/io";
import { TbCategoryPlus } from "react-icons/tb";
import { RiShoppingBag3Line } from "react-icons/ri";
import { RxTimer } from "react-icons/rx";
import { GoChecklist } from "react-icons/go";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCodeImage";

const updateKirim = [
  {
    id: 1,
    title: "belum",
  },
  {
    id: 2,
    title: "Sedang Diproses",
  },
  {
    id: 3,
    title: "Sedang Dikemas",
  },
  {
    id: 4,
    title: "Sedang Dikirim",
  },
  {
    id: 5,
    title: "Delivered",
  },
  {
    id: 6,
    title: "Retur",
  },
  {
    id: 7,
    title: "Refund",
  },
];

const Dashboard = () => {
  const [session, setSession] = useState<Session>();
  const [users, setUsers] = useState<User[]>([]);

  const [produk, setProduk] = useState<produk[]>([]);
  const [images, setImages] = useState<imgProduk[]>([]);
  const [size, setSize] = useState<size[]>([]);
  const [items, setItems] = useState<items[]>([]);

  const [preOrder, setPreOrder] = useState<transaksiProduk[]>([]);
  const [onProcess, setOnProcess] = useState<transaksiProduk[]>([]);
  const [onDeliver, setOnDeliver] = useState<transaksiProduk[]>([]);
  const [completed, setCompleted] = useState<transaksiProduk[]>([]);
  const [allTransaksi, setAllTransaksi] = useState<transaksiProduk[]>([]);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setUsers(data.users);
        setPreOrder(data.preOrder);
        setOnProcess(data.onProcess);
        setOnDeliver(data.onDeliver);
        setCompleted(data.completed);
        setImages(data.images);
        setSize(data.size);
        setItems(data.items);
        setProduk(data.produk);
        setAllTransaksi(data.transaksi);
        setRes("");
        setIdTrans("");
        setSubmit("");
        setButPre(false);
        setButOnPro(false);
        setButOnDel(false);
      });
  };

  useEffect(() => {
    fetching(`/api/dashboard`);
  }, []);

  //
  const [totalTrans, setTotalTrans] = useState(0);
  const [subTotal, setSubTotal] = useState(0);
  const [allPajak, setAllPajak] = useState(0);
  const [allDisc, setAllDisc] = useState(0);
  useEffect(() => {
    if (allTransaksi.length > 0) {
      const ttlTr = allTransaksi.reduce((acc, dt) => acc + dt.total, 0);
      setTotalTrans(ttlTr);
      const subT = allTransaksi.reduce((acc, dt) => acc + dt.harga, 0);
      setSubTotal(subT);
      const pjk = allTransaksi.reduce((acc, dt) => acc + dt.pajak, 0);
      setAllPajak(pjk);
      const allD = allTransaksi.reduce((acc, dt) => acc + dt.disc, 0);
      setAllDisc(allD);
    }
  }, [allTransaksi]);

  //
  const [butPre, setButPre] = useState(false);
  const [butOnPro, setButOnPro] = useState(false);
  const [butOnDel, setButOnDel] = useState(false);

  //
  const [butTrans, setButTrans] = useState(false);
  const [myTrans, setMyTrans] = useState<transaksiProduk>();
  const [mySize, setMySize] = useState<size[]>([]);
  const [myItems, setMyItems] = useState<items[]>([]);

  const [idTrans, setIdTrans] = useState("");
  const [statusKirim, setStatuskirim] = useState("");
  const [resi, setResi] = useState("");

  useEffect(() => {
    if (myTrans) {
      const itm = items.filter((dt) => dt.idTrans === myTrans?.id);
      setMyItems(itm);
      setResi(myTrans.resi || "");
      setStatuskirim(myTrans.updateKirim);
    }
  }, [myTrans]);

  const [submit, setSubmit] = useState("");
  const [loading, setLoading] = useState(false);
  const [res, setRes] = useState("");

  useEffect(() => {
    const fetchTrans = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idTrans, statusKirim, resi }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setRes(data.res);
        });
    };
    if (submit !== "") {
      fetchTrans(`/api/dashboard/transaksi/statusKirim`);
    }
  }, [submit]);

  useEffect(() => {
    if (res === "success") {
      fetching(`/api/dashboard`);
      setButTrans(false);
      setLoading(false);
    }
  }, [res]);

  return (
    <div className="">
      <div className="text-center p-2 font-bold italic">WELCOME Admin</div>
      <div className="laptop:hidden">
        <div className="m-4 bg-stone-100 rounded-xl p-4">
          <div className="flex justify-between items-center my-2">
            <div className="">
              <p className="text-xs text-slate-500">Revenue</p>
              <div className="font-bold text-xl">
                {rupiah.format(totalTrans)}
              </div>
            </div>
            <div className="">
              <Link
                href={`/dashboard/transaksi`}
                className="bg-slate-800 text-white text-center rounded-xl py-1 px-8 text-sm shadow-md active:bg-blue-200"
              >
                See All
              </Link>
            </div>
          </div>
          <div className="my-4 grid grid-cols-3 gap-2">
            <div className="">
              <p className="text-xs text-slate-500">Sub Total</p>
              <div className="text-sm">{rupiah.format(subTotal)}</div>
            </div>
            <div className="">
              <p className="text-xs text-slate-500">PPN</p>
              <div className="text-sm">{rupiah.format(allPajak)}</div>
            </div>
            <div className="">
              <p className="text-xs text-slate-500">Disc</p>
              <div className="text-sm italic">({rupiah.format(allDisc)})</div>
            </div>
            <div className="">
              <p className="text-xs text-slate-500">Total Trans</p>
              <div className="text-sm">{allTransaksi.length}</div>
            </div>
            <div className="">
              <p className="text-xs text-slate-500">Products</p>
              <div className="text-sm">{produk.length}</div>
            </div>
            <div className="">
              <p className="text-xs text-slate-500">Users</p>
              <div className="text-sm">{users.length}</div>
            </div>
          </div>
        </div>
        <div className="mx-8 mb-8">
          <div className="font-bold text-[16px] my-2">Orders</div>
          <div className="">
            <div className="p-3 rounded-xl my-1 text-[16px] bg-stone-100 flex justify-center items-center">
              <div className="">
                <RiShoppingBag3Line size={25} className="opacity-50" />
              </div>
              <div className="mx-4" onClick={() => setButPre(!butPre)}>
                Pre-Orders
              </div>
              {preOrder.length > 0 ? (
                <div className="bg-green-300 py-1 px-4 rounded-md">
                  {preOrder.length}
                </div>
              ) : (
                <></>
              )}
            </div>
            {butPre == true ? (
              <div className="">
                <div
                  className={`${preOrder.length > 0 ? `` : `hidden`} flex even:bg-stone-100 mx-4 text-sm items-center py-2 font-bold`}
                >
                  <div className="w-[15%] px-2 laptop:px-4">No</div>
                  <div className="w-[50%] px-2">Name</div>
                  <div className="flex items-center justify-between w-[35%] px-2">
                    Total
                  </div>
                </div>
                <div className="my-4">
                  {preOrder.map((item: transaksiProduk, no: any) => (
                    <div
                      className="flex border-b mx-4 my-2 text-sm items-center p-1"
                      key={item.id}
                    >
                      <div className="w-[15%] px-2 laptop:px-4">{no + 1} .</div>
                      <div
                        className="w-[50%] px-2"
                        onClick={() => {
                          setButTrans(true);
                          setMyTrans(item);
                          setIdTrans(item.id);
                        }}
                      >
                        {item.nama}
                      </div>
                      <div className="w-[35%] px-2">
                        {rupiah.format(item.total)}
                      </div>
                    </div>
                  ))}
                  {preOrder.length == 0 && (
                    <div className="text-center text-xs italic">
                      No Transactions Found.
                    </div>
                  )}
                </div>
                <div className="my-8 text-center">
                  <button
                    className="active:bg-blue-200"
                    onClick={() => setButPre(false)}
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <></>
            )}
          </div>
          <div className="">
            <div className="p-3 rounded-xl my-1 text-[16px] bg-stone-100 flex justify-center items-center">
              <div className="">
                <RxTimer size={25} className="opacity-50" />
              </div>
              <div className="mx-4" onClick={() => setButOnPro(!butOnPro)}>
                On Process
              </div>
              {onProcess.length > 0 ? (
                <div className="py-1 px-4 rounded-md">{onProcess.length}</div>
              ) : (
                <></>
              )}
            </div>
            {butOnPro == true ? (
              <div className="">
                <div
                  className={`${onProcess.length > 0 ? `` : `hidden`} flex even:bg-stone-100 mx-4 text-sm items-center py-2 font-bold`}
                >
                  <div className="w-[15%] px-2 laptop:px-4">No</div>
                  <div className="w-[50%] px-2">Name</div>
                  <div className="flex items-center justify-between w-[35%] px-2">
                    Total
                  </div>
                </div>
                <div className="my-4">
                  {onProcess.map((item: transaksiProduk, no: any) => (
                    <div
                      className="flex border-b mx-4 my-2 text-sm items-center p-1"
                      key={item.id}
                    >
                      <div className="w-[15%] px-2 laptop:px-4">{no + 1} .</div>
                      <div
                        className="w-[50%] px-2"
                        onClick={() => {
                          setButTrans(true);
                          setMyTrans(item);
                          setIdTrans(item.id);
                        }}
                      >
                        {item.nama}
                      </div>
                      <div className="w-[35%] px-2">
                        {rupiah.format(item.total)}
                      </div>
                    </div>
                  ))}
                  {onProcess.length == 0 && (
                    <div className="text-center text-xs italic">
                      No Transactions Found.
                    </div>
                  )}
                </div>
                <div className="my-8 text-center">
                  <button
                    className="active:bg-blue-200"
                    onClick={() => setButOnPro(false)}
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <></>
            )}
          </div>
          <div className="">
            <div className="p-3 rounded-xl my-1 text-[16px] bg-stone-100 flex justify-center items-center">
              <div className="">
                <TbTruckDelivery size={25} className="opacity-50" />
              </div>
              <div className="mx-4" onClick={() => setButOnDel(!butOnDel)}>
                On Delivery
              </div>
              {onDeliver.length > 0 ? (
                <div className="py-1 px-4 rounded-md">{onDeliver.length}</div>
              ) : (
                <></>
              )}
            </div>
            {butOnDel == true ? (
              <div className="">
                <div
                  className={`${onDeliver.length > 0 ? `` : `hidden`} flex even:bg-stone-100 mx-4 text-sm items-center py-2 font-bold`}
                >
                  <div className="w-[15%] px-2 laptop:px-4">No</div>
                  <div className="w-[50%] px-2">Name</div>
                  <div className="flex items-center justify-between w-[35%] px-2">
                    Total
                  </div>
                </div>
                <div className="my-4">
                  {onDeliver.map((item: transaksiProduk, no: any) => (
                    <div
                      className="flex border-b mx-4 my-2 text-sm items-center p-1"
                      key={item.id}
                    >
                      <div className="w-[15%] px-2 laptop:px-4">{no + 1} .</div>
                      <div
                        className="w-[50%] px-2"
                        onClick={() => {
                          setButTrans(true);
                          setMyTrans(item);
                          setIdTrans(item.id);
                        }}
                      >
                        {item.nama}
                      </div>
                      <div className="w-[35%] px-2">
                        {rupiah.format(item.total)}
                      </div>
                    </div>
                  ))}
                  {onDeliver.length == 0 && (
                    <div className="text-center text-xs italic">
                      No Transactions Found.
                    </div>
                  )}
                </div>
                <div className="my-8 text-center">
                  <button
                    className="active:bg-blue-200"
                    onClick={() => setButOnDel(false)}
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <></>
            )}
          </div>
          <div className="p-3 rounded-xl my-1 text-[16px] bg-stone-100 flex justify-center items-center active:bg-blue-200">
            <div className="">
              <GoChecklist size={25} className="opacity-50" />
            </div>
            <div className="mx-4">
              <Link href={`/dashboard/order`}>Completed</Link>
            </div>
            {completed.length > 0 ? (
              <div className="py-1 px-4 rounded-md">{completed.length}</div>
            ) : (
              <></>
            )}
          </div>
          <div className="p-3 rounded-xl my-1 text-[16px] bg-stone-100 flex justify-center items-center active:bg-blue-200">
            <div className="">
              <GoChecklist size={25} className="opacity-50" />
            </div>
            <div className="mx-4">
              <Link href={`/dashboard/order/retur`}>Retur</Link>
            </div>
          </div>
          <div className="p-3 rounded-xl my-1 text-[16px] bg-stone-100 flex justify-center items-center active:bg-blue-200">
            <div className="">
              <GoChecklist size={25} className="opacity-50" />
            </div>
            <div className="mx-4">
              <Link href={`/dashboard/order/refund`}>Refund</Link>
            </div>
          </div>
        </div>
        <div className="mx-8">
          {MenuUtama.map((item) => {
            const data = MenuNavbar.filter((dt) => dt.idMenu === item.id);
            return (
              <div className="m-1 w-full mb-5" key={item.id}>
                <div className="font-bold text-[16px] my-2">{item.title}</div>
                <div className="grid grid-cols-2 gap-2">
                  {data.map((item) => {
                    const size = 20;
                    return (
                      <div
                        className={`p-4 rounded-xl my-1 text-[16px] bg-stone-100 flex active:bg-blue-200`}
                        key={item.id}
                      >
                        {item.icon === "home" && (
                          <RiHomeSmileLine size={size} />
                        )}
                        {item.icon === "transactions" && (
                          <HiOutlineCurrencyDollar size={size} />
                        )}
                        {item.icon === "users" && <LuUsers size={size} />}
                        {item.icon === "artikel" && (
                          <PiNewspaperLight size={size} />
                        )}

                        {item.icon === "kategori" && (
                          <MdOutlineWidgets size={size} />
                        )}
                        {item.icon === "jenis" && (
                          <TbCategoryPlus size={size} />
                        )}
                        {item.icon === "collabs" && <FaInfo size={size} />}
                        {item.icon === "sub" && <FaClipboardUser size={size} />}
                        {item.icon === "size" && <IoIosResize size={size} />}
                        {item.icon === "product" && (
                          <MdFormatAlignLeft size={size} />
                        )}
                        {item.icon === "courier" && (
                          <TbTruckDelivery size={size} />
                        )}
                        {item.icon === "picture" && (
                          <ImFilePicture size={size} />
                        )}
                        {item.icon === "youtube" && <FaYoutube size={size} />}
                        {item.icon === "transaksi" && (
                          <RiMoneyDollarCircleLine size={size} />
                        )}
                        {item.icon === "sales" && (
                          <RiMoneyDollarCircleLine size={size} />
                        )}
                        {item.icon === "pelunas" && (
                          <MdOutlineQrCodeScanner size={size} />
                        )}
                        {item.icon === "tokenDisc" && (
                          <MdOutlineGeneratingTokens size={size} />
                        )}
                        {item.icon === "custom" && <FiEdit size={size} />}
                        <Link href={item.href} className="mx-1">
                          {item.title}
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div
        className={`${
          butTrans
            ? `top-0 ease-out opacity-100`
            : `-top-[100%] -translate-y-full opacity-0 ease-out`
        } w-full bg-stone-500/80 fixed laptop:w-[80%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setButTrans(false);
                setIdTrans("");
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer active:bg-blue-200"
            >
              <TfiClose size={25} />
            </button>
          </div>
          <div className="mt-4">
            <p className="font-bold text-xl text-center bg-stone-100 rounded-md p-2 mb-5">
              MY TRANSACTION
            </p>
            <div className="h-[500px] overflow-y-scroll">
              <div className="">
                <div className="grid grid-cols-3 gap-1">
                  {myItems.map((itm) => {
                    const img = images.filter(
                      (im) => im.idProduk === itm.idProduk,
                    )[0];
                    return (
                      <div className="" key={itm.id}>
                        <Image
                          src={img.image}
                          alt="img"
                          width={100}
                          height={100}
                          className="w-[100px]"
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="m-2">
                  {myItems.map((item: items, no: any) => {
                    const prod = produk.filter(
                      (pr) => pr.id === item.idProduk,
                    )[0];
                    const ukuran = size.filter(
                      (sz) => sz.id === item.idSize,
                    )[0];
                    return (
                      <div
                        className="flex border-b mx-4 my-2 text-sm items-center p-1"
                        key={item.id}
                      >
                        <div className="w-[15%] px-2 laptop:px-4">
                          {no + 1} .
                        </div>
                        <div className="w-[40%] px-2">{prod.title}</div>
                        <div className="w-[10%] px-2">{ukuran.title}</div>
                        <div className="w-[35%] px-2">
                          {rupiah.format(prod.harga)}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="m-2">
                  <div className="">
                    <div className="text-sm">
                      <p className="text-slate-500">Title :</p>
                      <p className="font-bold">{myTrans?.title}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-y-4 gap-x-2 my-4">
                    <div className="text-sm">
                      <p className="text-slate-500">Name :</p>
                      <p className="font-bold">{myTrans?.nama}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-slate-500">No Telp :</p>
                      <p className="font-bold">{myTrans?.noTelp}</p>
                    </div>
                  </div>
                  <div className="my-2">
                    <div className="text-sm my-2">
                      <p className="text-slate-500">Email :</p>
                      <p className="">{myTrans?.email}</p>
                    </div>
                    <div className="text-sm my-2">
                      <p className="text-slate-500">Pelunas :</p>
                      <p className="">{myTrans?.pelunas}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 my-4">
                    <div className="text-sm">
                      <p className="text-slate-500">Total :</p>
                      <p className="font-bold">
                        {rupiah.format(myTrans?.total || 0)}
                      </p>
                    </div>
                    <div className="text-sm">
                      <p className="text-slate-500">Weight :</p>
                      <p className="font-bold">{myTrans?.berat} gr</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-slate-500">Sub Total :</p>
                      <p className="">{rupiah.format(myTrans?.harga || 0)}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-slate-500">Disc :</p>
                      <p className="">({rupiah.format(myTrans?.disc || 0)})</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-slate-500">Pajak :</p>
                      <p className="">{rupiah.format(myTrans?.pajak || 0)}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-slate-500">Ongkir :</p>
                      <p className="">{rupiah.format(myTrans?.ongkir || 0)}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-slate-500">Courier :</p>
                      <p className="font-bold bg-green-100">{myTrans?.kurir}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-slate-500">City :</p>
                      <p className="">{myTrans?.city}</p>
                    </div>
                  </div>
                  <div className="my-2">
                    <div className="text-sm my-2">
                      <p className="text-slate-500">Alamat :</p>
                      <p className="">{myTrans?.alamatKirim}</p>
                    </div>
                  </div>
                  <div className="my-2">
                    <div className="text-sm my-2">
                      <p className="text-slate-500">Keterangan :</p>
                      <p className="">{myTrans?.keterangan}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-5 gap-y-4 gap-x-2 my-4">
                    {mySize.map((sz) => {
                      const stk = myItems.filter(
                        (dt) => dt.idSize === sz.id && dt.isActive == true,
                      );
                      return (
                        <div className="text-sm" key={sz.id}>
                          <p className="">{sz.title} :</p>
                          <p className="font-bold">{stk.length}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="flex justify-center">
                  <QRCodeImage data={myTrans?.id || "-"} width={130} />
                </div>
                <div className="text-center my-4 text-sm">
                  <p className="text-slate-500">No. Resi :</p>
                  <input
                    type="text"
                    onChange={(e: any) => setResi(e.target.value)}
                    value={resi}
                    className="bg-stone-100 p-2 text-center font-bold"
                  />
                </div>
                <div className="text-center my-4 text-sm">
                  <p className="text-slate-500">Update Kirim :</p>
                  <select
                    value={statusKirim}
                    onChange={(e: any) => setStatuskirim(e.target.value)}
                    className="my-2 bg-stone-100 p-3"
                  >
                    {updateKirim.map((itm) => (
                      <option key={itm.id} value={itm.title}>
                        {itm.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="my-10 text-sm">
                <div
                  className={`${loading == true ? `bg-slate-500` : `bg-slate-800`} text-white rounded-xl p-3 mx-10 text-center`}
                  onClick={() => {
                    setSubmit("submit");
                    setLoading(true);
                  }}
                >
                  {loading == true ? `Submitting...` : `Submit`}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
