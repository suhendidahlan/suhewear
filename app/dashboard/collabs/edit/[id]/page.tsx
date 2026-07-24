import { notFound } from "next/navigation";
import EditFormCollabsProduk from "@/components/dashboard/collabs/editForm";
import { getDataCollabsProdukById } from "@/components/dashboard/collabs/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataCollabsProdukById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Edit Collabs Produk
        </h1>
        <EditFormCollabsProduk data={data} />
      </div>
    </div>
  );
};

export default EditPage;
