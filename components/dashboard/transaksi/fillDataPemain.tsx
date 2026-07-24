"use client";
import React, { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { useFormState, useFormStatus } from "react-dom";
import { transaksiProduk } from "@prisma/client";

interface Props {
  data: transaksiProduk;
}

const ResetBtn = () => {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Reseting..." : "Reset"}
    </button>
  );
};

const ListOrder = ({ data }: Props) => {
  const [klik, setKlik] = useState(false);

  return (
    <div className="">
      <div
        onClick={() => setKlik(!klik)}
        className="bg-slate-700 text-white rounded-md p-1"
      >
        See
      </div>
      <div
        className={`${
          klik ? `top-0 ease-out` : `-top-[100%] hidden ease-out`
        } w-full bg-stone-500/80 laptop:w-[100%] h-screen overflow-y-scroll z-50 duration-300 delay-300 absolute`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlik(!klik);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="mt-4">
            <p className="font-bold text-xl text-center bg-stone-100 rounded-md p-2">
              FORM
            </p>
            <div className="">
              <div className="mb-2 pt-2">
                <p className="text-xs font-bold my-2">Nama :</p>
                <input disabled defaultValue={data.nama} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListOrder;
