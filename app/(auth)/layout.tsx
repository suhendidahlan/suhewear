import { auth } from "@/auth";
import { getDataImgProduk } from "@/components/dashboard/product/data";
import Navbar from "@/components/pageComponent/navbar/page";
import bgImage1 from "@/public/bgimage1.jpg";

const layoutAuth = async ({ children }: { children: React.ReactNode }) => {
  const session = await auth();
  const user: any = session?.user;
  const role = user ? user.role : "user";
  const images = await getDataImgProduk();
  return (
    <div className="">
      <Navbar data={user} role={role} images={images} />
      <div
        className="bg-center bg-cover h-screen w-screen"
        style={{ backgroundImage: `url(${bgImage1.src})` }}
      >
        <div className="bg-gradient-to-t from-blue-700/90 from-10% via-sky-600/75 via-30% to-indigo-500/90 to-90% h-screen place-content-center">
          {children}
        </div>
      </div>
    </div>
  );
};

export default layoutAuth;
