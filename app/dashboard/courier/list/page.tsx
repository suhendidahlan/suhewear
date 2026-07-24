"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { city, company, kurir, province } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { getDataProvince } from "@/components/dashboard/courier/data";
import { DeleteButtonProvince } from "@/components/dashboard/courier/province/button";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { RiDeleteBinLine } from "react-icons/ri";
export const dynamic = "force-dynamic";
const SizeProdukPage = () => {
  const [province, setProvince] = useState<province[]>([]);
  const [city, setCity] = useState<city[]>([]);
  const [company, setCompany] = useState<company[]>([]);
  const [kurir, setKurir] = useState<kurir[]>([]);

  //ADD KURIR
  const [idCompany, setIdCompany] = useState("");
  const [idCity, setIdCity] = useState("");
  const [submit, setSubmit] = useState("");
  const [res, setRes] = useState("");

  useEffect(() => {
    const addKurir = async (url: string) => {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idCity, idCompany }),
      });
      const data = await res.json();
      setRes(data.res);
      setSubmit("");
    };
    if (submit !== "") {
      addKurir(`/api/dashboard/couriers/addKurir`);
    }
  }, [submit]);

  // DELETE & EDIT KURIR
  const [idKurir, setIdKurir] = useState("");
  const [delBut, setDelBut] = useState("");
  const [butEdit, setButEdit] = useState(false);
  const [titleEdit, setTitleEdit] = useState("");
  const [priceEdit, setPriceEdit] = useState(0);
  const [updateBut, setUpdateBut] = useState("");

  useEffect(() => {
    const delKurir = async (url: string) => {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idKurir }),
      });
      const data = await res.json();
      setRes(data.res);
      setDelBut("");
    };
    if (delBut !== "") {
      delKurir(`/api/dashboard/couriers/delKurir`);
    }
  }, [delBut]);

  useEffect(() => {
    const editKurir = async (url: string) => {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idKurir, titleEdit, priceEdit }),
      });
      const data = await res.json();
      setRes(data.res);
      setUpdateBut("");
    };
    if (updateBut !== "") {
      editKurir(`/api/dashboard/couriers/editKurir`);
    }
  }, [updateBut]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setProvince(data.province);
          setCity(data.city);
          setCompany(data.company);
          setKurir(data.kurir);
          setRes("");
          setButEdit(false);
        });
    };
    fetching(`/api/dashboard/couriers/list`);
  }, [res]);

  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="fixed bg-white w-full py-2 px-4">
          <div className="">id City: {idCity}</div>
          <div className="">id Company: {idCompany}</div>
          <div className="flex">
            {company.map((compa) => (
              <div
                className="mx-2"
                key={compa.id}
                onClick={() => setIdCompany(compa.id)}
              >
                <Image
                  src={compa.logo}
                  alt=""
                  width={100}
                  height={100}
                  className="w-[30px]"
                />
              </div>
            ))}
          </div>
          {idCity !== "" && idCompany !== "" ? (
            <button
              onClick={() => setSubmit("go")}
              className="p-2 bg-slate-800 text-white text-center rounded-md"
            >
              Add
            </button>
          ) : (
            <></>
          )}
        </div>
        <div className="mb-20">.................</div>
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            PROVINCE LIST
          </div>
        </div>

        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[15%] px-2">Province</div>
          <div className="w-[15%] px-2">City</div>
          <div className="w-[20%] px-2">Kurir</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4 overflow-x-scroll">
          {province.map((item: province, no: any) => {
            const cities = city.filter((dt) => dt.idProvince === item.id);
            return (
              <div
                className="even:bg-stone-100 flex border-b mx-4 text-sm items-center p-1 w-full"
                key={item.id}
              >
                <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
                <div className="w-[15%] px-2">{item.title}</div>
                <div className="w-[75%] px-2">
                  {cities.map((ct) => {
                    const courier = kurir.filter((kr) => kr.idCity === ct.id);
                    return (
                      <div
                        className="flex items-center even:bg-stone-100 p-1 w-full"
                        key={ct.id}
                      >
                        <div
                          className="w-[30%]"
                          onClick={() => {
                            setIdCity(ct.id);
                          }}
                        >
                          {ct.title}
                        </div>
                        <div className="w-[70%]">
                          {courier.map((kur) => {
                            const comp = company.filter(
                              (cmp) => cmp.id === kur.idCompany,
                            )[0];
                            return (
                              <div
                                className="flex justify-around items-center p-1"
                                key={kur.id}
                              >
                                <div className="w-[20%]">
                                  <Image
                                    src={comp.logo}
                                    alt=""
                                    className="w-[25px]"
                                    width={100}
                                    height={100}
                                  />
                                </div>
                                <div className="w-[20%]">{comp.title}</div>
                                <div className="w-[20%]">
                                  {butEdit == true ? (
                                    <input
                                      type="text"
                                      className="border shadow-md w-[70%]"
                                      onChange={(e: any) =>
                                        setTitleEdit(e.target.value)
                                      }
                                      defaultValue={kur.title}
                                    />
                                  ) : (
                                    <div className="">{kur.title}</div>
                                  )}
                                </div>
                                <div className="w-[20%]">
                                  {butEdit == true ? (
                                    <input
                                      type="number"
                                      className="border shadow-md w-[70%]"
                                      onChange={(e: any) =>
                                        setPriceEdit(e.target.value)
                                      }
                                      defaultValue={kur.price}
                                    />
                                  ) : (
                                    <div className="">
                                      {rupiah.format(kur.price)}
                                    </div>
                                  )}
                                </div>
                                <div className="w-[20%] flex justify-between items-center">
                                  <div className="">
                                    {butEdit == true ? (
                                      <button
                                        className="p-1 text-white bg-slate-800"
                                        onClick={() => {
                                          setUpdateBut("go");
                                        }}
                                      >
                                        Sub
                                      </button>
                                    ) : (
                                      <div
                                        className=""
                                        onClick={() => {
                                          setIdKurir(kur.id);
                                          setButEdit(!butEdit);
                                        }}
                                      >
                                        <BiEditAlt
                                          size={20}
                                          className="text-stone-500"
                                        />
                                      </div>
                                    )}
                                  </div>
                                  <button
                                    onClick={() => {
                                      setIdKurir(kur.id);
                                      setDelBut("go");
                                    }}
                                  >
                                    <RiDeleteBinLine
                                      size={20}
                                      className="text-stone-500"
                                    />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SizeProdukPage;
