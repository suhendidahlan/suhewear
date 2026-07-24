"use client";
import type { transaksiProduk } from "@prisma/client";
import React, { useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import clsx from "clsx";
import { DeleteButtonTransaksiProduk } from "./button";

interface Props {
  transaksi: transaksiProduk;
}

const NonCashPaymentButton = ({ transaksi }: Props) => {
  const { pending } = useFormStatus();
  const [pay, setPay] = useState("");
  const [token, setToken] = useState("");

  const handleSubmit = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setToken(data.token);
        setPay("");
      });
  };

  useEffect(() => {
    if (pay !== "") {
      handleSubmit(`/api/products/gateway?id=${transaksi.id}`);
    }
  }, [pay]);

  useEffect(() => {
    if (token !== "") {
      window.snap.pay(token);
    }
  }, [token]);

  return (
    <div className="">
      <div className="flex py-2 justify-around items-center mt-4 cursor-pointer">
        <DeleteButtonTransaksiProduk id={transaksi.id} />
        <div className="flex w-[80%] justify-between rounded-md px-3 py-1">
          <button
            className={clsx(
              "bg-slate-800 text-white m-2 p-2 w-full text-base rounded-md hover:bg-slate-600",
              { "opacity-50 cursor-progress": pending },
            )}
            type="submit"
            onClick={() => setPay("pay")}
            disabled={pending}
          >
            <div className="">{pending ? "Processing..." : "Bayar"}</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NonCashPaymentButton;
