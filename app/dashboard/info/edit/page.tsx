"use client";
import { notFound, useSearchParams } from "next/navigation";
import { updateDataInfo } from "@/components/dashboard/info/actions";
import { useFormState } from "react-dom";
import { useEffect, useState } from "react";
import { aboutus } from "@prisma/client";
import RichTextEditor from "@/components/pageComponent/textEditor/tipTap";
import { SubmitButton } from "@/components/dashboard/about/button";

const EditInfoRegisPage = () => {
  const params = useSearchParams();
  const id = params.get(`id`);
  const link = params.get(`link`);
  const [data, setData] = useState<aboutus>();

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setData(data.info);
        });
    };
    fetching(`/api/dashboard/info?id=${id}`);
  }, []);

  const [state, formAction] = useFormState(
    updateDataInfo.bind(null, data?.id || ""),
    null,
  );
  const [post, setPost] = useState("");
  const onChange = (content: string) => {
    setPost(content);
  };
  useEffect(() => {
    if (data) {
      setPost(data.isi);
    }
  }, [data]);

  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8 w-full">
        <h1 className="text-2xl font-bold mb-5">Edit Info</h1>
        <form action={formAction} className="laptop:w-[70%]">
          <input
            type="text"
            name="link"
            className="hidden"
            placeholder="Title..."
            defaultValue={link || ""}
          />
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="subTitle"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Sub-Title..."
              defaultValue={data?.subTitle}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.subTitle}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="isi"
              className="hidden"
              placeholder="Content..."
              value={post}
              readOnly
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.isi}</p>
            </div>
          </div>
          <RichTextEditor content={post || ""} onChange={onChange} />
          <div className="mb-4 pt-4">
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditInfoRegisPage;
