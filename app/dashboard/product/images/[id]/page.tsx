"use client";
import { updateDataImagesProdukNew } from "@/components/dashboard/product/actions";
import UpdateImageForm from "@/components/dashboard/product/updateImage";
import { SubmitButton } from "@/components/transaksi/product/button";
import { imgProduk } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useFormState } from "react-dom";

export const dynamic = "force-dynamic";

const CreateFormPage = ({ params }: { params: { id: string } }) => {
  const par = useSearchParams();
  const cat = par.get("cat");
  const search = par.get("search");
  const [images, setImages] = useState<imgProduk[]>([]);
  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setImages(data.images);
      });
  };

  useEffect(() => {
    fetching(`/api/dashboard/products/image?search=${params.id}`);
  }, []);

  //
  const [state, formAction] = useFormState(updateDataImagesProdukNew, null);
  useEffect(() => {
    if (state?.message === "success") {
      fetching(`/api/dashboard/products/image?search=${params.id}`);
    }
  }, [state]);

  return (
    <div className="">
      <div className="bg-stone-100 w-1/3 p-2">
        <Link href={`/dashboard/product?cat=${cat}&search=${search}`}>
          Back
        </Link>
      </div>
      <div className="my-5 mx-3">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Set Images Products
        </h1>
        {images.map((item) => {
          return (
            <div className="" key={item.id}>
              <form action={formAction}>
                <input
                  type="text"
                  name="idImg"
                  className="hidden"
                  defaultValue={item.id}
                />
                <div className="">
                  <Image
                    className="rounded-md tablet:w-[300px] laptop:w-[400px]"
                    src={item.image}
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
                      <p className="text-sm text-red-500 mt-2">
                        {state?.error?.image}
                      </p>
                    </div>
                  </div>
                  <div className="mb-4 pt-4">
                    <SubmitButton label="upload" />
                  </div>
                </div>
              </form>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CreateFormPage;
