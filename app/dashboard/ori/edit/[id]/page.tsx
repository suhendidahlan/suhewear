import { notFound } from "next/navigation";
import EditFormJenisProduk from "@/components/dashboard/ori/editForm";
import { getDataOriById } from "@/components/dashboard/ori/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataOriById(params.id);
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
