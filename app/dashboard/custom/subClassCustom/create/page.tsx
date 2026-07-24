"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/dashboard/custom/subClassCustom/actions";
import { SubmitButton } from "@/components/dashboard/custom/subClassCustom/button";
import { useState } from "react";
import { useSearchParams } from "next/navigation";

const CreateSize = () => {
  const params = useSearchParams();
  const idClassCus = params.get("idClassCus");
  const [state, formAction] = useFormState(storeData, null);

  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Create Sub Class Custom
        </h1>
        <form action={formAction}>
          <input
            type="text"
            name="idClassCus"
            className="hidden"
            defaultValue={idClassCus || ""}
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
            <p className="text-sm p-1">Sub Title :</p>
            <input
              type="text"
              name="subTitle"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Sub Title..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.subTitle}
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
