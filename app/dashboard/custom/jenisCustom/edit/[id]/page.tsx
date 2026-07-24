import { notFound } from "next/navigation";
import EditFormSizeProduk from "@/components/dashboard/custom/jenisCustom/editForm";
import { getDataJenisCusById } from "@/components/dashboard/custom/jenisCustom/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataJenisCusById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Edit Jenis Custom
        </h1>
        <EditFormSizeProduk data={data} />
      </div>
    </div>
  );
};

export default EditPage;
