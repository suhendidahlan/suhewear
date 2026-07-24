"use client";
import React, { useEffect, useState } from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import { FaRegUserCircle } from "react-icons/fa";
import Link from "next/link";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { getDataUserById } from "@/components/user/data";
import Navbar from "@/components/pageComponent/navbar/page";
import { imgProduk, User } from "@prisma/client";
import { LuMoveRight } from "react-icons/lu";
import { HiArrowLongRight } from "react-icons/hi2";
import { ImagePemain } from "@/components/pageComponent/image/imagePemain";

const UserDashboard = () => {
  const [user, setUser] = useState<User>();
  const role = user ? user.role : "user";
  const [images, setImages] = useState<imgProduk[]>([]);
  const [goHome, setGoHome] = useState(false);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setUser(data.user);
          setImages(data.images);
        });
    };
    fetching(`/api/user`);
  }, []);

  return (
    <div className="">
      <Navbar data={user} role={role} images={images} />
      <div className="h-20"></div>
      <div className="text-center mt-8 mb-10">
        <div className="flex justify-center items-center">
          <div className="text-2xl font-bold my-2 mx-1">ID Acount</div>
          <div className="bg-slate-200 p-1 rounded-md text-xs italic mx-1 text-slate-700">
            {role}
          </div>
        </div>
        <div className="flex w-full justify-center my-2">
          {user?.image ? (
            <ImagePemain
              src={user.keyImage}
              width={100}
              height={100}
              alt="image-user"
              myClass="rounded-xl"
            />
          ) : (
            <FaRegUserCircle size={40} />
          )}
        </div>
        {/* <div className="flex justify-around items-center">
          <div className="border-r m-2 px-8">
            <p className="text-sm text-slate-600 italic">Poin :</p>
            <p className="text-md font-bold">{user?.poin}</p>
          </div>
          <div className="m-2 px-4">
            <p className="text-sm text-slate-600 italic">Discount :</p>
            <p className="text-2xl font-bold">{user?.diskon} %</p>
          </div>
          <div className="border-l m-2 px-8">
            <p className="text-sm text-slate-600 italic">Credit :</p>
            <p className="text-md font-bold">{rupiah.format(user?.kredit)}</p>
          </div>
        </div> */}
        <div className="m-1">
          <p className="text-sm italic text-slate-600">Name :</p>
          <p className="text-md font-bold">{user?.name}</p>
        </div>
        <div className="m-1">
          <p className="text-sm italic text-slate-600">Email :</p>
          <p className="text-sm font-bold underline">{user?.email}</p>
        </div>
        <div className="m-1">
          <p className="text-sm italic text-slate-600">No Telp/ WA :</p>
          <p className="text-sm font-bold underline">{user?.telp}</p>
        </div>
        <div className="m-1">
          <p className="text-sm italic text-slate-600">Alamat :</p>
          <p className="text-sm font-bold underline">{user?.alamat}</p>
        </div>
        <div className="my-10">
          <Link
            href={`/user/edit/${user?.id}`}
            className="text-sm bg-slate-300 rounded-md p-2"
          >
            Edit
          </Link>
        </div>
        <div className="my-8">
          <Link
            href={`/`}
            onClick={() => setGoHome(true)}
            className={`flex justify-center items-center mx-10 p-1 ${goHome ? `bg-slate-100` : `bg-stone-100`}`}
          >
            <button className="">
              {goHome ? `Going Home...` : `Go To Home`}
            </button>
            <HiArrowLongRight
              size={25}
              className={`${goHome ? `translate-x-full duration-300 ease-out` : ``}`}
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
