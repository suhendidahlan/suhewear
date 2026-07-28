"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/jenis/button";
import { useState } from "react";
import { storeDataOri } from "@/components/dashboard/ori/actions";

const CreateRegulasi = () => {
  const [state, formAction] = useFormState(storeDataOri, null);

  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">Create Ori</h1>
        <form action={formAction}>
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
            <p className="text-sm p-1">Year :</p>
            <input
              type="text"
              name="year"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Year..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.year}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Made in :</p>
            <input
              type="text"
              name="madeIn"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Made in..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.madeIn}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">By :</p>
            <input
              type="text"
              name="productBy"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Product by..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.productBy}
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

export default CreateRegulasi;
