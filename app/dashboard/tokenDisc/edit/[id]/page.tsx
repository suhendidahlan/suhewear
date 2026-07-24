import { notFound } from "next/navigation";
import { getDataJenisProdukById } from "@/components/dashboard/jenis/data";
import EditFormJenisProduk from "@/components/dashboard/jenis/editForm";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataJenisProdukById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Edit Jenis Produk
        </h1>
        <EditFormJenisProduk data={data} />
      </div>
    </div>
  );
};

export default EditPage;
