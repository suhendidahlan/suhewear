"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/jenis/button";
import type { transaksiProduk } from "@prisma/client";
import { updateDataTransaksi } from "./actions";

const EditFormTransaksi = ({ data }: { data: transaksiProduk }) => {
  const [state, formAction] = useFormState(
    updateDataTransaksi.bind(null, data.id),
    null,
  );
  return (
    <form action={formAction} className="laptop:w-[70%]">
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Resi :</p>
        <input
          type="text"
          name="resi"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Title"
          defaultValue={data.resi || ""}
        />
      </div>
      <div className="mb-4 pt-2">
        <p className="text-sm p-1">Update Kirim :</p>
        <select name="updateKirim" defaultValue={data.updateKirim}>
          <option value="Sedang Diproses">Sedang Diproses</option>
          <option value="Sedang Dikemas">Sedang Dikemas</option>
          <option value="Sedang Dikirim">Sedang Dikirim (On Courier)</option>
          <option value="Delivered">Barang Sudah Diterima (delivered)</option>
          <option value="Retur">Retur</option>
          <option value="Refund">Refund</option>
        </select>
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">
            {state?.error?.updateKirim}
          </p>
        </div>
      </div>
      {/* <div className="mb-4 pt-2">
        <p className="text-sm p-1">Gambar :</p>
        <input
          type="file"
          name="image"
          className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
        />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.image}</p>
        </div>
      </div> */}
      <div className="mb-4 pt-4">
        <SubmitButton label="upload" />
      </div>
    </form>
  );
};

export default EditFormTransaksi;
