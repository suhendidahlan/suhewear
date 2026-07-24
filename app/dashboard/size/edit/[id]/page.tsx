import { notFound } from "next/navigation";
import { getDataTipeSizeProdukById } from "@/components/dashboard/size/data";
import EditFormTipeSizeProduk from "@/components/dashboard/size/editForm";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataTipeSizeProdukById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Edit Tipe Size Produk
        </h1>
        <EditFormTipeSizeProduk data={data} />
      </div>
    </div>
  );
};

export default EditPage;
