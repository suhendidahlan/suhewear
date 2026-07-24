"use client";
import { updateData } from "@/components/dashboard/jenis/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/jenis/button";
import type { kurir } from "@prisma/client";
import { updateDataKurir } from "./actions";

const EditFormKurir = ({ data }: { data: kurir }) => {
  const [state, formAction] = useFormState(
    updateDataKurir.bind(null, data.id),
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
        <p className="text-sm p-1">Price :</p>
        <input
          type="number"
          name="price"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Price"
          defaultValue={data.price}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.price}</p>
        </div>
      </div>
      <div className="mb-4 pt-4">
        <SubmitButton label="upload" />
      </div>
    </form>
  );
};

export default EditFormKurir;
