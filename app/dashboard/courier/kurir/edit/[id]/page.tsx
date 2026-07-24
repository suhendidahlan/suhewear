import { notFound } from "next/navigation";
import { getDataKurirById } from "@/components/dashboard/courier/data";
import EditFormKurir from "@/components/dashboard/courier/kurir/editForm";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataKurirById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Edit Price Courier
        </h1>
        <EditFormKurir data={data} />
      </div>
    </div>
  );
};

export default EditPage;
