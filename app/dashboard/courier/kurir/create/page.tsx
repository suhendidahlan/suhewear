"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/size/button";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { storeDataKurir } from "@/components/dashboard/courier/kurir/actions";

const CreateSize = () => {
  const params = useSearchParams();
  const idCity = params.get("idCity");
  const idCompany = params.get("idCompany");
  const [state, formAction] = useFormState(storeDataKurir, null);

  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Create Price Courier
        </h1>
        <form action={formAction}>
          <input
            type="text"
            name="idCity"
            className="hidden"
            defaultValue={idCity || ""}
          />
          <input
            type="text"
            name="idCompany"
            className="hidden"
            defaultValue={idCompany || ""}
          />
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Title :</p>
            <input
              type="text"
              name="title"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Title..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.title}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Price :</p>
            <input
              type="number"
              name="price"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Price..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.price}</p>
            </div>
          </div>
          <div className="mb-4 pt-4">
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateSize;
