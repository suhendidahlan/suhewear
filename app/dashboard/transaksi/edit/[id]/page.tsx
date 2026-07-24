import { notFound } from "next/navigation";
import { getDataTransaksiById } from "@/components/transaksi/data";
import EditFormTransaksi from "@/components/dashboard/transaksi/editForm";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataTransaksiById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Edit Transaksi
        </h1>
        <EditFormTransaksi data={data} />
      </div>
    </div>
  );
};

export default EditPage;
