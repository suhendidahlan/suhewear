"use client";
import React from "react";
import { SubmitButton } from "./button";
import Image from "next/image";
import { imgProduk } from "@prisma/client";
import { useFormState } from "react-dom";
import { updateDataImagesProduk } from "./actions";

const UpdateImageForm = ({ data }: { data: imgProduk }) => {
  const [state, formAction] = useFormState(
    updateDataImagesProduk.bind(null, data.id),
    null,
  );
  return (
    <div>
      <form action={formAction}>
        <div className="">
          <Image
            className="rounded-md tablet:w-[300px] laptop:w-[400px]"
            src={data.image}
            alt=""
            width={160}
            height={200}
          />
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
        </div>
      </form>
    </div>
  );
};

export default UpdateImageForm;
