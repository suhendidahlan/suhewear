"use client";
import React, { useEffect, useState } from "react";
import { RiQuestionnaireFill } from "react-icons/ri";
import Link from "next/link";
import {
  imgProduk,
  items,
  produk,
  size,
  transaksiProduk,
  User,
} from "@prisma/client";
import { useRouter } from "next/navigation";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import Image from "next/image";
import { BiEditAlt } from "react-icons/bi";
import { PaginationWithLinks } from "@/components/pagination/pagination-with-link";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { IoMdClose } from "react-icons/io";
import {
  DeleteButtonMenungguPembayaran,
  DeleteButtonTransaksiProduk,
} from "@/components/transaksi/product/button";
import { TfiClose } from "react-icons/tfi";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCodeImage";
import { BsCopy } from "react-icons/bs";

const DELAY = 2000;

interface HomeProps {
  searchParams: { [key: string]: string | undefined };
}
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

const Dashboard = ({ searchParams }: HomeProps) => {
  const params = useRouter();
  const [user, setUser] = useState<User>();
  const [akses, setAkses] = useState<boolean>(true);

  const currentPage = parseInt((searchParams.page as string) || "1");
  const postsPerPage = parseInt((searchParams.pageSize as string) || "10");
  const [totalTransaksi, setTotalTransaksi] = useState<number>(0);
  const [transaksiPag, setTransaksiPag] = useState<transaksiProduk[]>([]);

  const [transaksi, setTransaksi] = useState<transaksiProduk[]>([]);
  const [search, setSearch] = useState("");
  const [result, setResult] = useState<transaksiProduk[]>([]);
  const { debounce } = useDebounce();
  const [klik, setKlik] = useState(false);
  const [trans, setTrans] = useState<transaksiProduk>();

  const [images, setImages] = useState<imgProduk[]>([]);
  const [size, setSize] = useState<size[]>([]);
  const [items, setItems] = useState<items[]>([]);
  const [produk, setProduk] = useState<produk[]>([]);

  if (akses == false) {
    params.push("/notFound");
  }

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setUser(data.user);
          setAkses(data.akses);
          setTransaksi(data.transaksi);
          setTransaksiPag(data.transaksiPag);
          setTotalTransaksi(data.totalTransaksi);
          setProduk(data.produk);
          setImages(data.images);
          setItems(data.items);
          setSize(data.size);
          setRes("");
          setIdTrans("");
          setSubmit("");
        });
    };
    fetching(
      `/api/dashboard/transaksi/menungguPembayaran?page=${currentPage}&perPage=${postsPerPage}`,
    );
  }, []);

  useEffect(() => {
    const performSearch = () => {
      if (search !== "") {
        const data = transaksi.filter((item) => {
          return (
            item.id?.toLowerCase().includes(search.toLowerCase()) ||
            item.nama?.toLowerCase().includes(search.toLowerCase())
          );
        });
        setResult(data);
      } else {
        setResult(transaksiPag);
      }
    };
    const debouncedSearch = debounce(performSearch, DELAY);
    debouncedSearch();
  }, [transaksiPag, search]);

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
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setUser(data.user);
          setAkses(data.akses);
          setTransaksi(data.transaksi);
          setTransaksiPag(data.transaksiPag);
          setTotalTransaksi(data.totalTransaksi);
          setProduk(data.produk);
          setImages(data.images);
          setItems(data.items);
          setSize(data.size);
          setRes("");
          setIdTrans("");
          setSubmit("");
        });
    };
    if (res === "success") {
      fetching(
        `/api/dashboard/transaksi/menungguPembayaran?page=${currentPage}&perPage=${postsPerPage}`,
      );
      setButTrans(false);
      setLoading(false);
    }
  }, [res]);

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
        <div className="flex justify-between items-center laptop:m-4 mt-14 mx-2">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            MENUNGGU PEMBAYARAN
          </div>
          <div className="bg-red-500 text-white px-4 py-2 font-bold text-[12px] rounded-lg">
            <Link href={`/dashboard/transaksi/failedTrans`}>Failed Trans</Link>
          </div>
        </div>
        <div className="px-5 pb-5">
          <p>Search Transaction :</p>
          <input
            type="text"
            onChange={(e: any) => setSearch(e.target.value)}
            className="bg-stone-100 rounded-md p-2"
          />
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm laptop:text-[12px] items-center py-2 font-bold">
          <div className="w-[10%] laptop:w-[5%] px-2 laptop:px-4">No</div>
          <div className="w-[60%] laptop:w-[10%]">Nama</div>
          <div className="laptop:w-[20%] hidden laptop:block">Title</div>
          <div className="laptop:w-[10%] hidden laptop:block">Price</div>
          <div className="laptop:w-[15%] hidden laptop:block">Kurir</div>
          <div className="laptop:w-[10%] hidden laptop:block">Status Kirim</div>
          <div className="laptop:w-[15%] hidden laptop:block">Resi</div>
          <div className="w-[30%] flex items-center justify-between laptop:w-[15%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {result.map((item: transaksiProduk, no: any) => (
            <div
              className="flex laptop:text-[12px] border-b mx-4 text-sm items-center p-1"
              key={item.id}
            >
              <div className="w-[10%] laptop:w-[5%] laptop:px-4">
                {no + 1} .
              </div>
              <div
                className="w-[60%] laptop:w-[10%]"
                onClick={() => {
                  setButTrans(!butTrans);
                  setMyTrans(item);
                }}
              >
                {item.nama}
              </div>
              <div
                className="laptop:w-[20%] hidden laptop:block"
                onClick={() => {
                  setButTrans(!butTrans);
                  setMyTrans(item);
                }}
              >
                {item.title}
              </div>
              <div className="laptop:w-[10%] font-bold hidden laptop:block">
                {rupiah.format(item.total)}
              </div>
              <div className="laptop:w-[15%] hidden laptop:block">
                {item.kurir} ({rupiah.format(item.ongkir)})
              </div>
              <div className="laptop:w-[10%] hidden laptop:block">
                {item.updateKirim}
              </div>
              <div className="laptop:w-[15%] hidden laptop:block">
                {item.resi}
              </div>
              <div className="w-[30%] flex items-center justify-between laptop:w-[15%] px-2">
                <Link
                  href={`/dashboard/transaksi/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <div className="hidden laptop:block">
                  <DeleteButtonMenungguPembayaran id={item.id} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8">
        <PaginationWithLinks
          page={currentPage}
          pageSize={postsPerPage}
          totalCount={totalTransaksi}
          pageSizeSelectOptions={{
            pageSizeOptions: [5, 10, 25, 50],
          }}
        />
      </div>
      <div
        className={`${
          butTrans ? `top-0 ease-out` : `-top-[100%] hidden ease-out`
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
                <div className="flex justify-between items-center my-5">
                  <div className="">{myTrans?.id}</div>
                  <div className="" onClick={() => setCopy(myTrans?.id || "")}>
                    <BsCopy size={20} />
                  </div>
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
