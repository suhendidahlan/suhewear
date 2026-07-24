import { notFound } from "next/navigation";
import EditFormKateogoriProduk from "@/components/dashboard/custom/editForm";
import { getDataCategoryCusById } from "@/components/dashboard/custom/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataCategoryCusById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Edit Category Custom
        </h1>
        <EditFormKateogoriProduk data={data} />
      </div>
    </div>
  );
};

export default EditPage;
