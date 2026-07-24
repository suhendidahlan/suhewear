"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/about/button";
import { useState } from "react";
import RichTextEditor from "@/components/pageComponent/textEditor/tipTap";
import { storeDataInfo } from "@/components/dashboard/info/actions";
import { useSearchParams } from "next/navigation";

const CreateInfoRegis = () => {
  const [state, formAction] = useFormState(storeDataInfo, null);
  const params = useSearchParams();
  const kategori = params.get(`kategori`);
  const title = params.get(`title`);
  const link = params.get(`link`);
  const [post, setPost] = useState("");
  const onChange = (content: string) => {
    setPost(content);
  };
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8 w-full">
        <h1 className="text-2xl font-bold mb-5">Create Info</h1>
        <form action={formAction} className="laptop:w-[70%]">
          <input
            type="text"
            name="kategori"
            className="hidden"
            placeholder="Title..."
            defaultValue={kategori || "no"}
          />
          <input
            type="text"
            name="title"
            className="hidden"
            defaultValue={title ? title : "no"}
          />
          <input
            type="text"
            name="link"
            className="hidden"
            defaultValue={link ? link : "no"}
          />
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="subTitle"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Sub-Title..."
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
          <RichTextEditor content={post} onChange={onChange} />
          <div className="mb-4 pt-4">
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateInfoRegis;
