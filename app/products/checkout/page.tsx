"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import {
  city,
  company,
  gambar,
  imgProduk,
  items,
  kurir,
  produk,
  province,
  size,
  tokenDisc,
  transaksiProduk,
} from "@prisma/client";
import Image from "next/image";
import { rupiah } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import { updateDataTransaksi } from "@/components/product/identity/actions";
import { useFormState } from "react-dom";
import { SubmitButtonBeli } from "@/components/product/identity/button";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { ArrowBigDown } from "lucide-react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
interface Props {
  id: string;
  image1: string;
  title: string;
  berat: any;
  harga: any;
}

const CheckoutPage = () => {
  const params = useSearchParams();
  const idUser = params.get("idUser");
  const idProduct = params.get("idProduct");
  const idTransaksi = params.get("idTransaksi");
  const [session, setSession] = useState<any>();
  const [items, setItems] = useState<items[]>([]);
  const [stok, setStok] = useState(0);
  const [size, setSize] = useState<size[]>([]);
  const [allProduk, setAllProduk] = useState<produk[]>([]);
  const [transaksi, setTransaksi] = useState<transaksiProduk>();
  const [province, setProvince] = useState<province[]>([]);
  const [city, setCity] = useState<city[]>([]);
  const [company, setCompany] = useState<company[]>([]);
  const [allImagesPr, setAllImagesPr] = useState<imgProduk[]>([]);
  const [products, setProducts] = useState<produk[]>([]);

  const user = session?.user;
  const role = session?.user.role;

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setItems(data.items);
        setSize(data.size);
        setAllProduk(data.allProduk);
        setTransaksi(data.transaksi);
        setStok(data.stok);
        setProvince(data.province);
        setCity(data.city);
        setCompany(data.company);
        setAllImagesPr(data.allImages);
        setResAddDel("");
      });
  };

  // KUPON DISKON
  const [token, setToken] = useState("");
  const [butToken, setButToken] = useState("");
  const [discKupon, setDiscKupon] = useState(0);
  const [butKupon, setButKupon] = useState(false);
  const [butClaim, setButClaim] = useState(false);
  //res
  const [tokenDisc, setTokenDisc] = useState<tokenDisc>();
  const [resToken, setResToken] = useState("");

  useEffect(() => {
    const fetchTokenDisc = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          idUser,
          products,
        }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setTokenDisc(data.tokenDisc);
          setResToken(data.resToken);
          setButToken("");
          setButClaim(false);
        });
    };
    if (butToken !== "") {
      fetchTokenDisc(`/api/products/checkout/tokenDiscNew`);
    }
  }, [butToken]);

  // KALKULASI
  const persentasePajak = 0.11;
  const [hargaProduk, setHargaProduk] = useState(0);
  const [discPrice, setDiscPrice] = useState(0);
  const [discPercent, setDiscPercent] = useState(0);
  const [pajak, setPajak] = useState(0);
  const [weight, setWeight] = useState(0);

  // items.map((item) => {
  //   const pr = allProduk.filter((data) => data.id === item.idProduk);
  //   products.push(...pr);
  // });
  useEffect(() => {
    if (items.length > 0) {
      const prdk: produk[] = [];
      items.map((item) => {
        const pr = allProduk.filter((data) => data.id === item.idProduk);
        prdk.push(...pr);
      });
      setProducts(prdk);
    }
  }, [items]);

  const taxShow = products.filter((item) => item.isPajak == true);

  const [ongkir, setOngkir] = useState(0);

  const discTotal = discPrice + discPercent + discKupon;
  const subTotal = hargaProduk - discTotal;
  const taxFix = subTotal * persentasePajak;
  const totalSub = subTotal + taxFix + ongkir;
  const [total, setTotal] = useState(0);

  //SET PRODUCT
  const [qty, setQty] = useState(items.length);
  const [addOrDel, setAddOrDel] = useState("");
  const [resAddDel, setResAddDel] = useState("");
  function handleTambahQty() {
    setAddOrDel("tambah");
  }
  function handleKurangQty() {
    setAddOrDel("kurang");
  }
  const fetchAddDel = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setResAddDel(data.res);
        setAddOrDel(data.setBack);
        setStok(data.stok);
      });
  };
  useEffect(() => {
    if (addOrDel !== "") {
      fetchAddDel(
        `/api/products/checkout/addDel?query=${addOrDel}&idTrans=${transaksi?.id}`,
      );
    }
  }, [addOrDel]);

  useEffect(() => {
    setQty(products.length);
  }, [products]);

  const fetchKalkulasi = () => {
    const tot = products.reduce((ttl, item) => {
      return ttl + item.harga;
    }, 0);
    setHargaProduk(tot);
  };
  const fetchDiscountPrice = () => {
    const tot = products.reduce((ttl, item) => {
      return ttl + item.hargaDisc;
    }, 0);
    setDiscPrice(tot);
  };
  const fetchDiscountPercent = () => {
    const tot = products.reduce((ttl, item) => {
      const disP = (item.harga * item.percentDisc) / 100;
      return ttl + disP;
    }, 0);
    setDiscPercent(tot);
  };

  const fetchWeight = () => {
    if (products.length != 0) {
      const wg = products.reduce((x, y) => {
        return x + y.berat;
      }, 0);
      const brt = Math.ceil(wg / 1000);
      setWeight(brt);
    }
  };

  const fetchTotal = () => {
    if (taxShow.length > 0) {
      setPajak(taxFix);
      setTotal(totalSub);
    } else {
      setPajak(0);
      setTotal(subTotal);
    }
  };

  const fetchingKupon = () => {
    if (tokenDisc) {
      if (tokenDisc.forProduct === "all") {
        if (tokenDisc.kategori === "percent") {
          const ds = (hargaProduk * tokenDisc.jumlah) / 100;
          setDiscKupon(ds);
        } else {
          setDiscKupon(tokenDisc.jumlah);
        }
      } else {
        const listProdukDis = products.filter(
          (dt) => dt.id === tokenDisc.forProduct,
        );
        const jmlDiskon = listProdukDis.reduce((a, b) => a + b.harga, 0);
        if (tokenDisc.kategori === "percent") {
          const ds = (jmlDiskon * tokenDisc.jumlah) / 100;
          setDiscKupon(ds);
        } else {
          setDiscKupon(tokenDisc.jumlah);
        }
      }
    }
  };
  useEffect(() => {
    if (resToken === "success") {
      fetchingKupon();
    } else {
      setDiscKupon(0);
    }
  }, [resToken, products]);

  useEffect(() => {
    fetchKalkulasi();
    fetchDiscountPrice();
    fetchDiscountPercent();
    fetchTotal();
    fetchWeight();
    // fetchPajak();
  }, [products, ongkir, discKupon]);

  // SHIPPING
  const [search, setSearch] = useState("");
  const [searchId, setSearchId] = useState("");
  const [result, setResult] = useState<city[]>([]);
  const [idCity, setIdCity] = useState("");
  const [kotaKurir, setKotaKurir] = useState<city>();
  const [kurir, setKurir] = useState<kurir[]>([]);
  const [idKurir, setIdKurir] = useState("");
  const [selectedKurir, setSelectedKurir] = useState<kurir>();
  const [selectedCom, setSelectedCom] = useState<company>();
  const [butSelectedKurir, setButSelectedKurir] = useState(false);

  const { debounce } = useDebounce();
  const searchCity = () => {
    if (searchId !== "") {
      const res = city.filter(
        (data) =>
          data.title.toLowerCase().includes(search.toLowerCase()) ||
          data.title.toLowerCase() === search.toLowerCase(),
      );
      setResult(res);
    } else {
      setResult([]);
    }
  };
  const debounceSearch = debounce(searchCity, 2000);

  const fetchKurir = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setKurir(data.kurir);
        setKotaKurir(data.kotaKurir);
      });
  };

  const fetchSelectedKurir = () => {
    if (idKurir !== "") {
      const kur = kurir.filter((data) => data.id === idKurir)[0];
      setSelectedKurir(kur);
      const comp = company.filter((data) => data.id === kur.idCompany)[0];
      setSelectedCom(comp);
    } else {
      setSelectedKurir({
        id: "",
        idCity: "",
        idCompany: "",
        idProvince: "",
        title: "",
        price: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      setSelectedCom({
        id: "",
        logo: "",
        keyLogo: "",
        title: "",
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }
  };

  const fetchOngkir = () => {
    if (selectedKurir) {
      const ong = selectedKurir.price;
      setOngkir(ong * weight);
    }
  };

  useEffect(() => {
    debounceSearch();
  }, [search]);
  useEffect(() => {
    if (idCity !== "") {
      fetchKurir(`/api/products/checkout/searchKurir?idCity=${idCity}`);
    }
  }, [idCity]);
  useEffect(() => {
    fetchSelectedKurir();
  }, [idKurir]);
  useEffect(() => {
    fetchOngkir();
  }, [weight, selectedKurir]);

  // CREATE TRANSACTION

  const [state, formAction] = useFormState(
    updateDataTransaksi.bind(null, idTransaksi || ""),
    null,
  );

  const [payment, setPaymant] = useState<gambar[]>([]);
  const fetchingPayment = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setPaymant(data.gambar);
      });
  };
  const qris = payment.filter((item) => item.title === "qris");
  const bank = payment.filter((item) => item.title === "bank");
  const [metode, setMetode] = useState("");

  useEffect(() => {
    fetchingPayment(`/api/gateway/paymentBank?id=payment`);
    // setMetode("online");
  }, []);

  useEffect(() => {
    fetching(
      `/api/products/checkout?idUser=${idUser}&idProduct=${idProduct}&idTransaksi=${idTransaksi}`,
    );
  }, [resAddDel]);

  return (
    <div className="">
      <ScrollToTop />
      <Navbar data={user} role={role} images={allImagesPr} />
      <div className="h-20 laptop:h-24"></div>
      <div className="laptop:w-[75%] laptop:mx-4">
        <div className="my-10">
          <div className="mx-4 my-2">
            <div className="text-xl font-bold my-3 border-b">Checkout</div>
            {
              products.map((item: produk) => {
                const qtyItems = items.filter(
                  (data) => data.idProduk === item.id,
                );
                const weight = item.berat * qtyItems.length;
                const sizeSel: size[] = [];
                qtyItems.map((data) => {
                  const sz = size.filter((dt) => dt.id === data.idSize);
                  sizeSel.push(...sz);
                });
                const imgPrd = allImagesPr.filter(
                  (dt) => dt.idProduk === item.id,
                )[0];
                return (
                  <div className="" key={item.id}>
                    <div className="flex">
                      <div className="w-[25%]">
                        <Image
                          src={imgPrd.image}
                          alt=""
                          width={200}
                          height={200}
                          className="m-1 w-[70px] laptop:w-[200px]"
                        />
                      </div>
                      <div className="w-[50%]">
                        <div className="m-1 text-[14px] leading-[15px] font-medium">
                          {item.title}
                        </div>
                        <div className="m-1 text-[12px] text-slate-500 italic">
                          Weight : {weight} gr
                        </div>
                        <div className="m-1 text-[12px] text-slate-500 italic flex">
                          Size :{" "}
                          {
                            sizeSel.map((df) => (
                              <div className="px-1" key={df.id}>
                                {df.title}
                              </div>
                            ))[0]
                          }
                        </div>
                      </div>
                      <div className="w-[25%] m-1 text-sm font-medium text-slate-500">
                        {rupiah.format(hargaProduk) || 0}
                      </div>
                    </div>
                  </div>
                );
              })[0]
            }

            <div className="flex justify-around items-center">
              <div className="flex items-center justify-around p-2">
                <div className="flex items-center p-3 my-3 text-sm font-bold tracking-[2px]">
                  Qty :
                </div>
                {items.length == 1 ? (
                  <div className=""></div>
                ) : (
                  <div
                    className={`${discKupon > 0 ? `hidden` : ``} active:bg-blue-200 bg-stone-100 flex items-center font-bold p-3 rounded-lg my-3 cursor-pointer`}
                    onClick={handleKurangQty}
                  >
                    -
                  </div>
                )}

                <input
                  type="text"
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="w-1/4 text-center border-[1px] border-slate-300 px-3 py-2 rounded-md"
                  disabled
                />
                {stok == 0 ? (
                  <div className=""></div>
                ) : (
                  <div
                    className={`${discKupon > 0 ? `hidden` : ``} active:bg-blue-200 bg-stone-100 flex items-center font-bold p-3 rounded-lg my-3 cursor-pointer`}
                    onClick={handleTambahQty}
                  >
                    +
                  </div>
                )}
              </div>
            </div>
            <p className="text-sm italic text-green-500">{resAddDel}</p>
          </div>
        </div>
        <div className="mb-5">
          <div className="flex items-center py-1 px-4 ">
            <p className="text-xl font-bold w-[70%]">Punya Kupon Diskon ?</p>
            <div
              className="w-[30%] flex justify-center active:bg-blue-200"
              onClick={() => setButKupon(!butKupon)}
            >
              {butKupon ? (
                <IoIosArrowUp size={20} />
              ) : (
                <IoIosArrowDown size={20} />
              )}
            </div>
          </div>
          {butKupon ? (
            <div className="p-4">
              <div className="text-sm mx-2 my-1 font-bold italic">
                # Kupon Discount :
              </div>
              <div className="flex">
                <input
                  type="text"
                  className="py-2 px-4 rounded-md border border-gray-400 w-full"
                  placeholder="Masukan Kupon Jika Punya..."
                  onChange={(e: any) => setToken(e.target.value)}
                />
                {token !== "" ? (
                  <button
                    className={`${butClaim == true ? `bg-slate-500` : `bg-slate-800`} rounded-lg p-2 mx-2 text-white text-sm`}
                    onClick={() => {
                      setButToken("submit");
                      setButClaim(true);
                      setResToken("");
                    }}
                  >
                    {butClaim == true ? `Processing...` : `Claim`}
                  </button>
                ) : (
                  <></>
                )}
              </div>
              <div aria-live="polite" aria-atomic="true">
                <div className="text-sm text-slate-700 mt-2 italic">
                  {resToken === "success" ? (
                    <div className="">
                      Selamat Anda Mendapatkan Diskon Sebesar :{" "}
                      {rupiah.format(discKupon)}
                    </div>
                  ) : (
                    <div className="">{resToken}</div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <></>
          )}
        </div>
        <div className="mx-4 mb-5">
          <div className="flex font-bold border-b">
            <div className="text-xl">Shipping [ Courier ]</div>
          </div>
          <div className="pt-2">
            <p className="text-sm my-2 font-bold">Fill City Address :</p>
            <input
              type="text"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Type Your City..."
              onChange={(e: any) => {
                setSearch(e.target.value);
                setSearchId(e.target.value);
              }}
              value={search}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.idKurir}
              </p>
            </div>
          </div>
          {search !== "" ? (
            <div className="p-2 max-h-[250px] overflow-scroll">
              {result.map((item: city) => {
                const prov = province.filter(
                  (dt) => dt.id === item.idProvince,
                )[0];
                return (
                  <div className="" key={item.id}>
                    {search === item.title ? (
                      <></>
                    ) : (
                      <div
                        className="my-1 flex items-center active:bg-blue-200"
                        key={item.id}
                        onClick={() => {
                          setSearch(item.title);
                          setSearchId("");
                          setIdCity(item.id);
                          setButSelectedKurir(true);
                          setIdKurir("");
                        }}
                      >
                        <div className="text-[18px]">{item.title},</div>
                        <div className="text-slate-500 text-[13px] px-2">
                          {prov.title.toUpperCase()}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <></>
          )}
          <div className="">
            {selectedKurir?.id !== "" ? (
              <div className="even:bg-stone-100">
                <div className="text-sm my-2 font-bold">Selected Courier :</div>
                <div className="my-2 bg-stone-100 p-1">{kotaKurir?.title}</div>
                <div className="flex justify-between mx-4 my-2 p-1 items-center">
                  <Image
                    src={selectedCom?.logo || "/user.jpg"}
                    alt="logo"
                    width={100}
                    height={100}
                    className="w-[50px]"
                  />
                  <div className="">
                    {selectedCom?.title} {selectedKurir?.title}
                  </div>
                  <div className="">
                    {rupiah.format(selectedKurir?.price || 0)}
                  </div>
                </div>
              </div>
            ) : (
              <></>
            )}
          </div>
          {idKurir && (
            <div
              className="flex justify-center active:bg-blue-200"
              onClick={() => setButSelectedKurir(!butSelectedKurir)}
            >
              {!butSelectedKurir ? (
                <IoIosArrowDown size={20} />
              ) : (
                <IoIosArrowUp size={20} />
              )}
            </div>
          )}
          {butSelectedKurir == false ? (
            <></>
          ) : (
            <div className="">
              {kurir.length != 0 ? (
                <div className="mt-5">
                  <div className="text-sm my-4 font-bold">
                    Choose Courier (Klik untuk pilih) :
                  </div>
                  {kurir.map((item) => {
                    const com = company.filter(
                      (data) => data.id === item.idCompany,
                    )[0];
                    return (
                      <div
                        className={
                          item.id === idKurir
                            ? `bg-green-100`
                            : `even:bg-stone-100`
                        }
                        key={item.id}
                      >
                        <div
                          onClick={() => {
                            setIdKurir(item.id);
                            setButSelectedKurir(false);
                          }}
                          className="active:bg-blue-200 flex justify-between mx-4 py-2 items-center"
                        >
                          <Image
                            src={com.logo}
                            alt="logo"
                            width={100}
                            height={100}
                            className="w-[50px]"
                          />
                          <div className="">
                            {com.title} {item.title}
                          </div>
                          <div className="">{rupiah.format(item.price)}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center text-sm italic">
                  <p>Courier tidak tersedia.</p>
                </div>
              )}
            </div>
          )}
        </div>
        <div className="mx-4 my-2">
          <div className="p-1 text-sm">
            {discKupon != 0 || discPercent != 0 || discPrice != 0 ? (
              <div className="flex justify-between items-center">
                <p className="text-slate-600">Jumlah Harga Produk :</p>
                <p className="">{rupiah.format(hargaProduk || 0)}</p>
              </div>
            ) : (
              <></>
            )}
            {discPrice != 0 ? (
              <div className="flex justify-between items-center">
                <p className="italic text-slate-600">Disc (Price) :</p>
                <p className="">-( {rupiah.format(discPrice || 0)} )</p>
              </div>
            ) : (
              <></>
            )}
            {discKupon != 0 ? (
              <div className="flex justify-between items-center">
                <p className="italic text-slate-600">Disc (Kupon) :</p>
                <p className="">-( {rupiah.format(discKupon || 0)} )</p>
              </div>
            ) : (
              <></>
            )}
            {discPercent != 0 ? (
              <div className="flex justify-between items-center border-b mb-2 pb-2">
                <p className="italic text-slate-600">Disc (%) :</p>
                <p className="">-( {rupiah.format(discPercent || 0)} )</p>
              </div>
            ) : (
              <></>
            )}
            <div
              className={
                taxShow.length > 0
                  ? `flex justify-between items-center`
                  : `hidden`
              }
            >
              <p className="text-slate-600">Sub Total :</p>
              <p className="">{rupiah.format(subTotal)}</p>
            </div>
            <div
              className={
                taxShow.length > 0
                  ? `flex justify-between items-center`
                  : `hidden`
              }
            >
              <p className="text-slate-600">Pajak PPN ( 11% ) :</p>
              <p className="italic text-slate-400">{rupiah.format(pajak)}</p>
            </div>
            <div
              className={
                taxShow.length > 0
                  ? `flex justify-between items-center`
                  : `hidden`
              }
            >
              <p className="text-slate-600">Shipping / Courier :</p>
              <p className="">{rupiah.format(ongkir)}</p>
            </div>
            <div className="flex justify-between items-center m-3">
              <p className="text-md font-bold">Total :</p>
              {total > 1 ? (
                <p className="text-md font-bold">{rupiah.format(total)}</p>
              ) : (
                <p className="text-md font-bold">Rp 0,-</p>
              )}
            </div>
          </div>
        </div>
        <div className="">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mx-4 my-2">{state?.message}</p>
          </div>
          <form action={formAction} className={idUser === "" ? `hidden` : ``}>
            <div className="mx-4 my-2">
              <div className="flex p-1 font-bold border-b">
                <div className="mx-2 text-xl">Your Info</div>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-sm p-1">Nama :</p>
                <input
                  type="text"
                  name="nama"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  placeholder="Nama Lengkap..."
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.nama}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-sm p-1">No Telp / WA :</p>
                <input
                  type="text"
                  name="noTelp"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  placeholder="No Telp..."
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.noTelp}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-sm p-1">Alamat Lengkap :</p>
                <input
                  type="text"
                  name="alamat"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  placeholder="Alamat Lengkap..."
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.alamat}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="text-sm p-1">Patokan Rumah :</p>
                <input
                  type="text"
                  name="patokan"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  placeholder="Patokan Rumah..."
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.patokan}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <div className="flex p-1 font-bold border-b">
                  <div className="mx-2 text-xl">Payment Method</div>
                </div>
                {/* <p className="text-xs my-1 italic">
                  Silahkan pilih metode pembayaran anda :
                </p> */}
                <div className={`flex justify-center my-4`}>
                  <option
                    value="cash"
                    className={`${
                      metode === "cash"
                        ? `bg-green-100 font-bold`
                        : `bg-stone-100`
                    } mx-1 py-2 px-8 rounded-md cursor-pointer`}
                    onClick={(e: any) => setMetode(e.target.value)}
                  >
                    Manual
                  </option>
                  <option
                    value="online"
                    className={`${
                      metode === "online"
                        ? `bg-green-100 font-bold`
                        : `bg-stone-100`
                    } mx-1 py-2 px-8 rounded-md cursor-pointer`}
                    onClick={(e: any) => setMetode(e.target.value)}
                  >
                    Gateway
                  </option>
                </div>
                <div className="">
                  {metode === "cash" && (
                    <div className="">
                      <p className="text-sm">
                        Pembayaran dilakukan secara MANUAL dengan cara transfer
                        langsung ke rekening SUHE Apparel dan melakukan
                        konfirmasi ke nomor Whatsapp yang akan disediakan di
                        portal pembayaran.
                      </p>
                      <p className="text-sm italic my-1 text-slate-500">
                        Ket : Tidak dipungut biaya tambahan.
                      </p>
                    </div>
                  )}
                  {metode === "online" && (
                    <div className="">
                      <p className="text-sm">
                        Pembayaran dilakukan secara NON CASH melalui layanan
                        penyedia payment gateway.
                      </p>
                      <div className="my-3">
                        <div className={qris.length > 0 ? `my-1` : `hidden`}>
                          <p className="text-xs font-bold">Digital Payment</p>
                          <div className="flex items-center justify-start my-2">
                            {qris.map((item: gambar) => (
                              <Image
                                src={item.image}
                                alt=""
                                width={50}
                                height={50}
                                className="mx-1"
                                key={item.id}
                              />
                            ))}
                          </div>
                        </div>
                        <div className={bank.length > 0 ? `my-1` : `hidden`}>
                          <p className="text-xs font-bold">M-Banking</p>
                          <div className="flex items-center justify-start my-2">
                            {bank.map((item: gambar) => (
                              <Image
                                src={item.image}
                                alt=""
                                width={50}
                                height={50}
                                className="mx-1"
                                key={item.id}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-sm italic my-1 text-slate-500">
                        Ket : Harga di atas belum termasuk biaya layanan admin
                        payment gate.
                      </p>
                    </div>
                  )}
                </div>
              </div>
              <div className="mb-4 pt-4">
                <SubmitButtonBeli label="upload" />
              </div>
              <div aria-live="polite" aria-atomic="true">
                <p className="text-sm text-red-500 mt-2">
                  {state?.error?.idKurir}
                </p>
              </div>
            </div>
            <input
              type="text"
              name="pajak"
              className="hidden"
              value={pajak}
              readOnly
            />
            <input
              type="text"
              name="disc"
              className="hidden"
              value={discTotal}
              readOnly
            />
            <input
              type="number"
              name="ongkir"
              className="hidden"
              value={ongkir}
              readOnly
            />
            <input
              type="text"
              name="total"
              className="hidden"
              value={total}
              readOnly
            />
            <input
              type="text"
              name="metodeBayar"
              className="hidden"
              defaultValue={metode}
              readOnly
            />
            <input
              type="text"
              name="idUser"
              className="hidden"
              defaultValue={idUser || ""}
            />
            <input
              type="text"
              name="idKurir"
              className="hidden"
              defaultValue={selectedKurir?.id}
              readOnly
            />
          </form>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
