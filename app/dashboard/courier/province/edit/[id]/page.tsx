import { notFound } from "next/navigation";
import { getDataProvinceById } from "@/components/dashboard/courier/data";
import EditFormProvince from "@/components/dashboard/courier/province/editForm";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataProvinceById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">Edit Province</h1>
        <EditFormProvince data={data} />
      </div>
    </div>
  );
};

export default EditPage;
