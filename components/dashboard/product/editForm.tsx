"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/jenis/button";
import type { produk } from "@prisma/client";
import { updateDataProduct } from "./actions";
import { useState } from "react";
import RichTextEditor from "@/components/pageComponent/textEditor/tipTap";

const EditFormProduct = ({ data }: { data: produk }) => {
  const [state, formAction] = useFormState(
    updateDataProduct.bind(null, data.id),
    null,
  );
  const [post, setPost] = useState(data.deskripsi);

  const onChange = (content: string) => {
    setPost(content);
    console.log(content);
  };
  return (
    <div className="m-4">
      <form action={formAction} className="laptop:w-[70%]">
        <div className="mb-4 pt-2">
          <p className="text-sm p-1">Title :</p>
          <input
            type="text"
            name="title"
            className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            placeholder="Title..."
            defaultValue={data.title}
          />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.error?.title}</p>
          </div>
        </div>
        <div className="mb-4 pt-2">
          <p className="text-sm p-1">Berat :</p>
          <input
            type="number"
            name="berat"
            className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            placeholder="Berat..."
            defaultValue={data.berat}
          />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.error?.berat}</p>
          </div>
        </div>
        <div className="mb-4 pt-2">
          <p className="text-sm p-1">Harga :</p>
          <input
            type="number"
            name="harga"
            className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            placeholder="Price..."
            defaultValue={data.harga}
          />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.error?.harga}</p>
          </div>
        </div>
        <div className="mb-4 pt-2">
          <p className="text-sm p-1">Harga Disc :</p>
          <input
            type="number"
            name="hargaDisc"
            className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            placeholder="Harga Disc..."
            defaultValue={data.hargaDisc}
          />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">
              {state?.error?.hargaDisc}
            </p>
          </div>
        </div>
        <div className="mb-4 pt-2">
          <p className="text-sm p-1">Percent Disc :</p>
          <input
            type="number"
            name="percentDisc"
            className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            placeholder="Percent Disc..."
            defaultValue={data.percentDisc}
          />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">
              {state?.error?.percentDisc}
            </p>
          </div>
        </div>
        <div className="mb-4 pt-2">
          <p className="text-sm p-1">Deskripsi :</p>
          <input
            type="text"
            name="deskripsi"
            className="hidden"
            placeholder="Deskripsi..."
            value={post}
            readOnly
          />
          <RichTextEditor content={post} onChange={onChange} />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">
              {state?.error?.deskripsi}
            </p>
          </div>
        </div>
        <div className="mb-4 pt-2">
          <p className="text-sm p-1">is Pajak :</p>
          <select
            name="isPajak"
            className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          >
            <option value="on">Active</option>
            <option value="off">Non Active</option>
          </select>
        </div>
        {/* <div className="mb-4 pt-2">
        <p className="text-sm p-1">Gambar 1 :</p>
        <input
          type="file"
          name="image1"
          className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.image1}</p>
        </div>
      </div> */}

        <div className="mb-4 pt-4">
          <SubmitButton label="upload" />
        </div>
      </form>
    </div>
  );
};

export default EditFormProduct;
