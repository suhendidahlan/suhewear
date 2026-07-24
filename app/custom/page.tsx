"use client";
import ViewYoutube from "@/components/pageComponent/youtube/homeFooter";
import CrossFadeImage from "@/components/pageComponent/carousel/carouselPage";
import Image from "next/image";
import Link from "next/link";
import FollowUsHome from "@/components/pageComponent/followus/homePage";
import {
  aboutus,
  collabsProduk,
  gambar,
  jenisCus,
  youtube,
} from "@prisma/client";
import { useEffect, useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { FaWhatsapp } from "react-icons/fa6";
import NavbarCustom from "@/components/pageComponent/navbar/navCustom";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [poster, setPoster] = useState<gambar[]>([]);
  const [logoSponsorA, setLogoSponsorA] = useState<gambar[]>([]);
  const [youtubeHome, setYoutubeHome] = useState<youtube>();
  const [youtubeList, setYoutubeList] = useState<youtube[]>([]);
  const [followUs, setFollowUs] = useState<gambar[]>([]);
  const [jenis, setJenis] = useState<jenisCus[]>([]);
  const [collabs, setCollabs] = useState<collabsProduk[]>([]);
  const [statement, setStatement] = useState<aboutus[]>([]);

  //whatsapp

  const handleClick = async () => {
    const message = "Hello, nama saya Suhendi Dahlan";
    window.open(
      `https://web.whatsapp.com/send/?phone=6285962384140&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`,
    );
  };

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setPoster(data.poster);
          setLogoSponsorA(data.logoSponsorA);
          setYoutubeHome(data.youtubeHome);
          setYoutubeList(data.youtubeList);
          setFollowUs(data.followUs);
          setJenis(data.jenis);
          setCollabs(data.collabs);
          setStatement(data.customStatement);
        });
    };
    fetching(`/api/custom`);
  }, []);

  return (
    <div className="">
      <ScrollToTop />
      <NavbarCustom data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="">
        {poster.length == 0 ? (
          <></>
        ) : (
          <div className="">
            <CrossFadeImage gambar={poster} />
            <div className="h-[200px]"></div>
          </div>
        )}
      </div>
      <br />

      <div className="">
        <div className="px-6 py-2 text-lg font-bold mt-4 text-center">
          CUSTOM by CATEGORIES
        </div>
        <div className="flex justify-center">
          <div className="mx-2 grid grid-cols-2 tablet:grid-cols-2">
            {jenis.map((item: jenisCus) => (
              <div className="m-0.5 block text-center rounded-md" key={item.id}>
                <div className="p-2">
                  <Link href={`/custom/jenis?search=${item.id}`}>
                    <Image
                      className="rounded-md laptop:w-[330px] active:grayscale-100"
                      src={item.image}
                      alt=""
                      width={400}
                      height={400}
                    />
                  </Link>
                </div>
                <div className="py-1 px-2 text-[16px] font-medium flex justify-around items-center italic">
                  <Link
                    className="active:bg-blue-200"
                    href={`/custom/jenis?search=${item.id}`}
                  >
                    {item.title}
                  </Link>
                  <Link
                    className="active:bg-blue-200"
                    href={`/custom/jenis?search=${item.id}`}
                  >
                    <FiArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="p-4 bg-stone-100 my-4">
        <div className="font-bold border-b text-xl my-2 text-center">
          SUHE Collaborations
        </div>
        <div className="">
          {collabs.map((item: collabsProduk) => (
            <div className="m-0.5 block text-center rounded-md" key={item.id}>
              <div className="p-2">
                <Link href={`/products?category=collabs&search=${item.id}`}>
                  <Image
                    className="rounded-md laptop:w-[330px]"
                    src={item.image}
                    alt=""
                    width={400}
                    height={400}
                  />
                </Link>
              </div>
              <div className="py-1 px-2 text-[16px] font-medium flex justify-around items-center italic">
                <Link
                  className="active:bg-blue-200"
                  href={`/products?category=collabs&search=${item.id}`}
                >
                  {item.title}
                </Link>
                <Link
                  className="active:bg-blue-200"
                  href={`/products?category=collabs&search=${item.id}`}
                >
                  <FiArrowRight />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="">
        <div className="">
          <div
            className="px-4 py-8 my-2 bg-sky-700"
            // style={{ backgroundImage: `url(${bgImage2.src})` }}
          >
            <div className="text-center font-bold text-2xl text-white mb-4">
              SUHE APPAREL
            </div>
            <div className="">
              <iframe
                className="my-2 rounded-lg w-full h-[200px] tablet:h-[430px] laptop:h-[360px]"
                width="560"
                height="290"
                src={youtubeHome?.kode}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
                allowFullScreen
              ></iframe>
            </div>
            <div className="text-center text-sm text-white italic my-2">
              <p>Watch our videos on Youtube Channel.</p>
            </div>
            <div className="flex justify-center mt-4">
              <button className="flex justify-center items-center text-white border border-white rounded-md px-4 py-1">
                <Link href={``}>Watch Us</Link>
                <ArrowRight size={20} className="text-white opacity-50" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <ViewYoutube data={youtubeList} />
      <div className="">
        {logoSponsorA.length == 0 ? (
          <></>
        ) : (
          <div className="mb-[90px]">
            <CrossFadeImage gambar={logoSponsorA} />
          </div>
        )}
      </div>
      <br />
      <div className="">
        <FollowUsHome data={followUs} />
      </div>
      <div className="bg-stone-100 p-8 mt-8">
        {statement.map((term) => (
          <div className="" key={term.id}>
            <div className="text-center font-bold text-xl my-5 text-slate-800">
              {term.subTitle}
            </div>
            <div className="text-sm text-center tracking-wider leading-6 text-slate-700">
              <p dangerouslySetInnerHTML={{ __html: term.isi }}></p>
            </div>
          </div>
        ))}
      </div>
      {/* <div className="my-10">
        <SponsorFooterList />
      </div> */}
      <div
        className="bg-slate-800 w-min p-4 rounded-full fixed 
          bottom-12 right-4 cursor-pointer md:right-8"
        onClick={handleClick}
      >
        <FaWhatsapp color="white" className="w-7 h-7 md:w-10 md:h-10" />
      </div>
    </div>
  );
}
