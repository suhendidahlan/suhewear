"use client";
import { SubmitButton } from "@/components/button";
import { storeDataPelunas } from "@/components/dashboard/transaksi/actions";
import React, { useState } from "react";
import { useFormState } from "react-dom";

const PelunasAdmin = () => {
  const [state, formAction] = useFormState(storeDataPelunas, null);
  return (
    <div className="tablet:mx-10 laptop:mx-14 laptop:w-1/2">
      <form action={formAction} className="laptop:w-1/2 text-center">
        <div className="mx-4 mt-2 mb-6">
          <div className="text-xl font-bold my-3">Pelunas Manual</div>
          <div className="mx-2 my-10">
            <div className="relative mb-3 w-full">
              <input
                type="text"
                name="idTrans"
                className="shadow-md py-2 px-4 text-sm rounded-md border border-gray-200 w-full"
                placeholder="ID Transaksi"
              />
            </div>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.idTrans}
              </p>
            </div>
          </div>
        </div>
        <SubmitButton label="login" />
        <div className="text-sm my-10">
          <p className="text-sm italic font-medium">Masukan ID Transaksi.</p>
        </div>
        <div aria-live="polite" aria-atomic="true">
          {state?.message === "success" && (
            <p className="text-green-600 mt-2">Transaksi Berhasil Dilunaskan</p>
          )}
          {state?.message === "failed" && (
            <p className="text-red-500 mt-2">Transaksi Gagal Dilunaskan</p>
          )}
        </div>
      </form>
    </div>
  );
};

export default PelunasAdmin;
