import React from "react";
import { auth } from "@/auth";
import Navbar from "@/components/pageComponent/navbar/page";
import { getDataImgProduk } from "@/components/dashboard/product/data";

const pageNotFound = async () => {
  const session = await auth();
  const user: any = session?.user;
  const role: any = session?.user.role;
  const images = await getDataImgProduk();
  return (
    <div className="">
      <Navbar data={user} role={role} images={images} />
      <div className="h-20 laptop:h-24"></div>
      <div className="text-center h-screen place-content-center">
        Halaman Tidak ditemukan.
      </div>
    </div>
  );
};

export default pageNotFound;
