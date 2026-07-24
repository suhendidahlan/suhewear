import { notFound } from "next/navigation";
import EditFormCompany from "@/components/dashboard/courier/company/editForm";
import { getDataCompanyById } from "@/components/dashboard/courier/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataCompanyById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">Edit Company</h1>
        <EditFormCompany data={data} />
      </div>
    </div>
  );
};

export default EditPage;
