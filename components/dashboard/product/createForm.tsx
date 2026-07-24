"use client";
import { useFormState } from "react-dom";
import {
  collabsProduk,
  jenisProduk,
  kategoriProduk,
  subProduk,
  tipeSize,
} from "@prisma/client";
import { storeDataProduct } from "./actions";
import { SubmitButton } from "./button";
import { useState } from "react";
import RichTextEditor from "@/components/pageComponent/textEditor/tipTap";

interface Props {
  kategori: kategoriProduk[];
  jenis: jenisProduk[];
  collabs: collabsProduk[];
  sub: subProduk[];
  tipeSize: tipeSize[];
}

const CreateFormProduct = ({
  kategori,
  jenis,
  collabs,
  sub,
  tipeSize,
}: Props) => {
  const [state, formAction] = useFormState(storeDataProduct, null);
  const [post, setPost] = useState("");

  const onChange = (content: string) => {
    setPost(content);
  };

  const [qty, setQty] = useState(1);
  function handleTambahQty() {
    setQty(qty + 1);
  }
  function handleKurangQty() {
    if (qty <= 1) {
      setQty(1);
    } else {
      setQty(qty - 1);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Create Product</h1>
        <form action={formAction}>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Kategori :</p>
            <select
              name="idKategori"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              {kategori.map((item: kategoriProduk) => (
                <option value={item.id} key={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Jenis :</p>
            <select
              name="idJenis"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              {jenis.map((item: jenisProduk) => (
                <option value={item.id} key={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Collabs :</p>
            <select
              name="idCollabs"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              {collabs.map((item: collabsProduk) => (
                <option value={item.id} key={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Sub :</p>
            <select
              name="idSub"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              {sub.map((item: subProduk) => (
                <option value={item.id} key={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Tipe Size :</p>
            <select
              name="idTipeSize"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              {tipeSize.map((item: tipeSize) => (
                <option value={item.id} key={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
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
            <p className="text-sm p-1">Berat :</p>
            <input
              type="number"
              name="berat"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Berat..."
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
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.harga}</p>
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
          <div className="flex justify-around items-center">
            <div className="flex items-center justify-around p-2">
              <p className="flex items-center p-3 my-3 text-sm font-bold tracking-[1px]">
                Gambar Qty:
              </p>
              <div
                className={`active:bg-blue-200 bg-stone-100 flex items-center font-bold p-3 rounded-lg my-3 cursor-pointer`}
                onClick={handleKurangQty}
              >
                -
              </div>
              <input
                type="text"
                name="imgQty"
                className="hidden"
                placeholder="Deskripsi..."
                value={qty}
                readOnly
              />
              <input
                type="text"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="w-1/4 text-center border-[1px] border-slate-300 px-3 py-2 rounded-md"
                disabled
              />
              <div
                className={`active:bg-blue-200 bg-stone-100 flex items-center font-bold p-3 rounded-lg my-3 cursor-pointer`}
                onClick={handleTambahQty}
              >
                +
              </div>
            </div>
          </div>
          {/* <div className="mb-4 pt-2">
            <p className="text-sm p-1">Gambar 1 :</p>
            <input
              type="file"
              name="image1"
              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.image1}
              </p>
            </div>
          </div> */}
          <div className="mb-4 pt-4">
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateFormProduct;
