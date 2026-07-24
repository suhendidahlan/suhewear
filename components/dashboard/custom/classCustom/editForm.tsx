"use client";
import { updateData } from "@/components/dashboard/custom/classCustom/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/custom/classCustom/button";
import type { classCus } from "@prisma/client";

const EditFormKateogoriProduk = ({ data }: { data: classCus }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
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
        <p className="text-sm p-1">Sub Title :</p>
        <input
          type="text"
          name="subTitle"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Sub Title"
          defaultValue={data.subTitle}
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.subTitle}</p>
        </div>
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Gambar :</p>
        <input
          type="file"
          name="image"
          className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.image}</p>
        </div>
      </div>
      <div className="mb-4 pt-4">
        <SubmitButton label="upload" />
      </div>
    </form>
  );
};

export default EditFormKateogoriProduk;
