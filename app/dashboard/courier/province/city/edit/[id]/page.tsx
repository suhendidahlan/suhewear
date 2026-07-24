import { notFound } from "next/navigation";
import { getDataCityById } from "@/components/dashboard/courier/data";
import EditFormCity from "@/components/dashboard/courier/city/editForm";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataCityById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">Edit City</h1>
        <EditFormCity data={data} />
      </div>
    </div>
  );
};

export default EditPage;
