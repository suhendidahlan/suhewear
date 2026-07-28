"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/jenis/button";
import type { ori } from "@prisma/client";
import { updateDataOri } from "./actions";

const EditFormJenisProduk = ({ data }: { data: ori }) => {
  const [state, formAction] = useFormState(
    updateDataOri.bind(null, data.id),
    null,
  );
  return (
    <form action={formAction} className="laptop:w-[70%]">
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Title :</p>
        <input
          type="text"
          name="title"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Title"
          defaultValue={data.title}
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
          placeholder="Year.."
          defaultValue={data.year}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.year}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Made In :</p>
        <input
          type="text"
          name="madeIn"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Made In..."
          defaultValue={data.madeIn}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.madeIn}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">By :</p>
        <input
          type="text"
          name="productBy"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Product By"
          defaultValue={data.productBy}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.productBy}</p>
        </div>
      </div>
      <div className="mb-4 pt-4">
        <SubmitButton label="upload" />
      </div>
    </form>
  );
};

export default EditFormJenisProduk;
