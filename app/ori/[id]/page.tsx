"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import { imgProduk, ori } from "@prisma/client";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCodeImage";

const kosong: ori = {
  id: "",
  idOri: "",
  title: "",
  year: "",
  madeIn: "",
  productBy: "",
  createdAt: new Date(),
  updatedAt: new Date(),
};

export default function ForgetPassword({ params }: { params: { id: string } }) {
  const [session, setSession] = useState<any>();
  const [myOri, setMyOri] = useState<ori>(kosong);
  const user = session?.user;
  const role = user ? user.role : "user";
  const [images, setImages] = useState<imgProduk[]>([]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setImages(data.images);
          setMyOri(data.myOri);
        });
    };
    fetching(`/api/ori/id?search=${params.id}`);
  }, []);
  return (
    <div className="">
      <Navbar data={user} role={role} images={images} />
      <div className="h-20 laptop:h-24"></div>
      <div className="mx-4 my-20">
        <div className="text-xl font-bold my-3 text-center">
          AUTHENTICATED BY SUHE
        </div>
        <div className="text-center my-4">
          <p className="text-xs italic text-slate-400">ID Number :</p>
          <div className="my-2 p-2 bg-stone-100 rounded-md font-bold">
            {myOri?.idOri}
          </div>
        </div>
        <p className="text-center text-sm mx-6 italic font-bold">
          ID Product is valid as SUHE Original Product.
        </p>
        <div className="flex justify-center my-3">
          <QRCodeImage data={myOri?.id || "-"} width={130} />
        </div>
        <div className="my-5 text-center">
          <div className="my-2">
            <p className="text-xs italic text-slate-400">Title:</p>
            <div className="text-sm">{myOri?.title}</div>
          </div>
          <div className="my-2">
            <p className="text-xs italic text-slate-400">Production :</p>
            <div className="text-sm">{myOri?.year}</div>
          </div>
          <div className="my-2">
            <p className="text-xs italic text-slate-400">Made in :</p>
            <div className="text-sm">{myOri?.madeIn}</div>
          </div>
          <div className="my-2">
            <p className="text-xs italic text-slate-400">By :</p>
            <div className="text-sm">{myOri?.productBy}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
