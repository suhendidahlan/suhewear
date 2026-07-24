import { notFound } from "next/navigation";
import EditFormSizeProduk from "@/components/dashboard/custom/list/editForm";
import { getDataListCusById } from "@/components/dashboard/custom/list/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataListCusById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Edit List Custom
        </h1>
        <EditFormSizeProduk data={data} />
      </div>
    </div>
  );
};

export default EditPage;
