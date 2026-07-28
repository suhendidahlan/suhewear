"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/user/button";
import { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import { imgProduk } from "@prisma/client";
import { loginOri } from "@/components/dashboard/ori/actions";

export default function ForgetPassword() {
  const [session, setSession] = useState<any>();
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
        });
    };
    fetching(`/api/ori`);
  }, []);
  const [state, formAction] = useFormState(loginOri, null);
  const [eye, setEye] = useState(false);
  return (
    <div className="">
      <Navbar data={user} role={role} images={images} />
      <div className="h-20 laptop:h-24"></div>
      <form action={formAction} className="my-24 text-center">
        <div className="mx-4 mt-2 mb-6">
          <div className="text-xl font-bold my-3 text-center">
            CHECK ORIGINAL PRODUCT
          </div>
          <p className="text-center text-sm text-green-700 mx-6 italic">
            Please input your ID Original Product ..
          </p>
          <div className="mx-2 my-6">
            <div className="relative mb-3 w-full">
              <input
                type="text"
                name="idNumber"
                className="py-2 px-4 text-sm rounded-md border border-gray-200 w-full"
                placeholder="ID Product..."
              />
            </div>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.idNumber}
              </p>
            </div>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.message}</p>
            </div>
          </div>
        </div>
        <SubmitButton label="login" />
      </form>
    </div>
  );
}
