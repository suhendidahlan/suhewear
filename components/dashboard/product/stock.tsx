"use client";
import { items, size } from "@prisma/client";
import React, { useEffect, useState } from "react";
import { useFormState } from "react-dom";
import { storeDataAddStock } from "./actions";
import { SubmitButtonAddStock } from "./button";

const StockItems = ({
  idSize,
  idProduct,
}: {
  idSize: string;
  idProduct: string;
}) => {
  const [items, setItems] = useState<items[]>([]);
  const [stock, setStock] = useState<items[]>([]);
  const [sold, setSold] = useState<items[]>([]);
  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setItems(data.items);
        setStock(data.stock);
        setSold(data.sold);
      });
  };

  //Stock
  const [state, formAction] = useFormState(storeDataAddStock, null);
  const [qty, setQty] = useState(1);
  function handleTambahQty() {
    if (qty < 3) {
      setQty(qty + 1);
    }
  }
  function handleKurangQty() {
    if (qty > 1) {
      setQty(qty - 1);
    } else {
      setQty(1);
    }
  }

  useEffect(() => {
    fetching(`/api/products/stock?idSize=${idSize}&idProduct=${idProduct}`);
  }, []);
  return (
    <div className="flex justify-around w-full">
      <div className="w-1/2">
        <div className="">Available : {stock.length}</div>
        <div className="">Sold : {sold.length}</div>
        <div className="">Total : {items.length}</div>
      </div>
      <div className="w-1/2">
        <div className="">
          <div className="flex items-center justify-around">
            <form action={formAction}>
              <p className="flex items-center text-sm">Add:</p>
              <p
                className="flex items-center font-bold rounded-lg cursor-pointer"
                onClick={handleKurangQty}
              >
                -
              </p>
              <input
                type="text"
                name="idSize"
                className="hidden"
                defaultValue={idSize}
              />
              <input
                type="text"
                name="idProduct"
                className="hidden"
                defaultValue={idProduct}
              />
              <input
                type="text"
                name="jumlah"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="w-1/4 text-center bg-stone-100 p-2 rounded-md font-bold"
              />
              <p
                className="flex items-center font-bold rounded-lg cursor-pointer"
                onClick={handleTambahQty}
              >
                +
              </p>
              <SubmitButtonAddStock label="upload" />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockItems;
