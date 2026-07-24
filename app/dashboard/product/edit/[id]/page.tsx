import { notFound } from "next/navigation";
import EditFormProduct from "@/components/dashboard/product/editForm";
import { getDataProductById } from "@/components/dashboard/product/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataProductById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10 my-4">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2 mx-3">
          Edit Product
        </h1>
        <EditFormProduct data={data} />
      </div>
    </div>
  );
};

export default EditPage;
