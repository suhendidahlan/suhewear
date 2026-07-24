import { notFound } from "next/navigation";
import { getDataSubProdukById } from "@/components/dashboard/sub/data";
import EditFormSubProduk from "@/components/dashboard/sub/editForm";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataSubProdukById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Edit Sub Produk
        </h1>
        <EditFormSubProduk data={data} />
      </div>
    </div>
  );
};

export default EditPage;
