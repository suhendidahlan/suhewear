"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { items, size } from "@prisma/client";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { SubmitButtonAddStock } from "@/components/dashboard/product/button";
import { useSearchParams } from "next/navigation";
import { useFormState } from "react-dom";
import { storeDataAddStock } from "@/components/dashboard/product/actions";
export const dynamic = "force-dynamic";
const ItemsProduct = ({ params }: { params: { id: string } }) => {
  const par = useSearchParams();
  const cat = par.get("cat");
  const search = par.get("search");
  const [size, setSize] = useState<size[]>([]);
  const [items, setItems] = useState<items[]>([]);
  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSize(data.size);
        setItems(data.items);
        setQty(1);
        setIdAdd("");
      });
  };

  useEffect(() => {
    fetching(`/api/dashboard/products/items?search=${params.id}`);
  }, []);
  //

  //Stock
  const [state, formAction] = useFormState(storeDataAddStock, null);
  const [qty, setQty] = useState(1);
  function handleTambahQty() {
    setQty(qty + 1);
  }
  function handleKurangQty() {
    if (qty <= 1) {
      setQty(1);
    } else {
      setQty(qty - 1);
    }
  }

  useEffect(() => {
    if (state?.message === "success") {
      fetching(`/api/dashboard/products/items?search=${params.id}`);
    }
  }, [state]);

  //
  const [idAdd, setIdAdd] = useState("");

  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="bg-stone-100 w-1/3 p-2">
          <Link href={`/dashboard/product?cat=${cat}&search=${search}`}>
            Back
          </Link>
        </div>
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            PRODUCT LIST
          </div>
        </div>
        <div className="flex bg-stone-100 m-1 text-sm items-center py-2 font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[20%] px-2">Size</div>
          <div className="w-[30%] px-2">Ket</div>
          <div className="w-[30%] px-2">Stock</div>
          <div className="w-[10%] px-2">Add</div>
        </div>
        <div className="my-4">
          {size.map((item: size, no: any) => {
            const total = items.filter((dt) => dt.idSize === item.id);
            const stock = items.filter(
              (dt) => dt.idSize === item.id && dt.isActive == true,
            );
            const sold = items.filter(
              (dt) => dt.idSize === item.id && dt.isActive == false,
            );
            return (
              <div
                className={`${idAdd === item.id ? `bg-stone-100` : ``} border-b m-1 text-sm p-1`}
                key={item.id}
              >
                <div className="flex items-center">
                  <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
                  <div className="w-[20%] px-2 font-bold">{item.title}</div>
                  <div className="w-[30%] px-2">{item.deskripsi}</div>
                  <div className="w-[30%] px-2 flex justify-around">
                    <div className="text-green-500">
                      {stock.length > 0 ? stock.length : ""}
                    </div>
                    <div className="text-red-600">
                      {sold.length > 0 ? sold.length : ""}
                    </div>
                    <div className="font-bold">
                      {total.length > 0 ? total.length : ""}
                    </div>
                  </div>
                  <div
                    onClick={() => setIdAdd(item.id)}
                    className={`w-[10%] active:bg-blue-200 bg-stone-100 flex items-center font-bold p-3 rounded-lg my-3 cursor-pointer`}
                  >
                    +
                  </div>
                </div>
                <div className={`${idAdd === item.id ? `` : `hidden`}`}>
                  <form action={formAction}>
                    <input
                      type="text"
                      name="idSize"
                      className="hidden"
                      defaultValue={item.id}
                    />
                    <input
                      type="text"
                      name="idProduct"
                      className="hidden"
                      defaultValue={params.id}
                    />
                    <div className="flex items-center justify-around p-2">
                      <p className="flex items-center p-3 my-3 text-sm font-bold tracking-[1px]">
                        Qty:
                      </p>
                      <div
                        className={`active:bg-blue-200 bg-stone-100 flex items-center font-bold p-3 rounded-lg my-3 cursor-pointer`}
                        onClick={handleKurangQty}
                      >
                        -
                      </div>
                      <input
                        type="text"
                        name="jumlah"
                        value={qty}
                        onChange={(e) => setQty(Number(e.target.value))}
                        className="w-1/4 text-center border-[1px] border-slate-300 px-3 py-2 rounded-md"
                      />
                      <div
                        className={`active:bg-blue-200 bg-stone-100 flex items-center font-bold p-3 rounded-lg my-3 cursor-pointer`}
                        onClick={handleTambahQty}
                      >
                        +
                      </div>
                    </div>
                    <div className="flex items-center m-2">
                      <div className="w-1/2 mx-1">
                        <SubmitButtonAddStock label="upload" />
                      </div>
                      <div
                        className="w-1/2 bg-stone-100 p-1 text-center text-base rounded-md"
                        onClick={() => setIdAdd("")}
                      >
                        Close
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ItemsProduct;
