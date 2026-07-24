"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/size/actions";
import { SubmitButton } from "@/components/dashboard/size/button";
import { useState } from "react";
import { useSearchParams } from "next/navigation";

const CreateSize = () => {
  const params = useSearchParams();
  const idTipeSize = params.get("idTipeSize");
  const [state, formAction] = useFormState(storeData, null);

  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Create Size List
        </h1>
        <form action={formAction}>
          <input
            type="text"
            name="idTipeSize"
            className="hidden"
            defaultValue={idTipeSize || ""}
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
            <p className="text-sm p-1">Deskripsi :</p>
            <input
              type="text"
              name="deskripsi"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Deskripsi..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.deskripsi}
              </p>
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
