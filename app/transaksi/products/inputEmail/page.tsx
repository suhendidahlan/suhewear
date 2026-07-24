"use client";
import { SubmitButton } from "@/components/button";
import Navbar from "@/components/pageComponent/navbar/page";
import { storeDataInputEmail } from "@/components/transaksi/product/actions";
import React, { useState } from "react";
import { useFormState } from "react-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";

const EmailInputPage = () => {
  const [state, formAction] = useFormState(storeDataInputEmail, null);
  const [eye, setEye] = useState(false);
  const user: any = {};
  const role = "";
  const images: any = [];
  return (
    <div className="tablet:mx-10 laptop:mx-14 laptop:w-1/2">
      <Navbar data={user} role={role} images={images} />
      <div className="h-20 laptop:h-24"></div>
      <div className="text-center my-28">
        <form action={formAction} className="laptop:w-1/2">
          <div className="mx-4 mt-2 mb-6">
            <div className="text-xl font-bold my-3">
              Track My Transaction by Email
            </div>
            <div className="mx-2 my-10">
              <div className="relative mb-3 w-full">
                <input
                  type="email"
                  name="email"
                  className="shadow-md py-2 px-4 text-sm rounded-md border border-gray-200 w-full"
                  placeholder="Email"
                />
              </div>
              <div aria-live="polite" aria-atomic="true">
                <p className="text-sm text-red-500 mt-2">
                  {state?.error?.email}
                </p>
              </div>
            </div>
          </div>
          <SubmitButton label="login" />
          <div className="text-sm my-10">
            <p className="text-sm italic font-medium">
              Masukan Email Transaksi Anda.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmailInputPage;
