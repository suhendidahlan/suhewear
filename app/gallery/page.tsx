"use client";
import Navbar from "@/components/pageComponent/navbar/page";
import { PaginationWithLinks } from "@/components/pageComponent/pagination/paginationLink";
import type { gambar, imgProduk } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

interface HomeProps {
  searchParams: { [key: string]: string | undefined };
}

const NewsPage = ({ searchParams }: HomeProps) => {
  const currentPage = parseInt((searchParams.page as string) || "1");
  const postsPerPage = parseInt((searchParams.pageSize as string) || "5");
  const [posts, setPosts] = useState<gambar[]>([]);
  const [totalPosts, setTotalPosts] = useState<number>(20);
  const [session, setSession] = useState<any>();
  const [newsFirst, setNewsFirst] = useState<gambar>();
  const [images, setImages] = useState<imgProduk[]>([]);

  const user = session?.user;
  const role = user ? user.role : "user";

  useEffect(() => {
    const fetching = async () => {
      await fetch(`/api/gallery?page=${currentPage}&perPage=${postsPerPage}`)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setPosts(data.posts);
          setTotalPosts(data.totalPosts);
          setSession(data.session);
          setNewsFirst(data.newsFirst);
          setImages(data.images);
        });
    };
    fetching();
  }, []);
  return (
    <div className="bg-stone-100">
      <Navbar data={user} role={role} images={images} />
      <div className="h-20 laptop:h-24"></div>
      <div className="p-4 laptop:flex laptop:justify-center">
        <div className="laptop:w-[85%]">
          <div className="font-bold text-xl laptop:text-2xl my-4">
            TOP GALLERY
          </div>
          <div className="laptop:flex laptop:justify-between laptop:items-start">
            <div className="laptop:w-1/2 laptop:mx-2">
              {newsFirst ? (
                <div className="bg-white rounded-xl overflow-hidden">
                  <div className="flex justify-center ">
                    <Link href={`/news/${newsFirst.id}`}>
                      <Image
                        src={newsFirst.image}
                        alt=""
                        width={400}
                        height={400}
                        className="laptop:w-full"
                      />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="">Belum Ada Data</div>
              )}
              <div className="my-4 grid laptop:grid laptop:grid-cols-4 laptop:gap-2 grid-cols-2">
                {posts.map((item: gambar) => (
                  <div className="rounded-sm" key={item.id}>
                    <Link href={item.image}>
                      <Image
                        src={item.image}
                        alt="news"
                        width={100}
                        height={100}
                        className="w-full"
                      />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-8">
            <PaginationWithLinks
              page={currentPage}
              pageSize={postsPerPage}
              totalCount={totalPosts}
              pageSizeSelectOptions={{
                pageSizeOptions: [5, 10, 25, 50],
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
