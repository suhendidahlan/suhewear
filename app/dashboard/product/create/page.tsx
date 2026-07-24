import CreateFormProduct from "@/components/dashboard/product/createForm";
import { getDataKategoriProduk } from "@/components/dashboard/kategori/data";
import { getDataJenisProduk } from "@/components/dashboard/jenis/data";
import { getDataCollabsProduk } from "@/components/dashboard/collabs/data";
import { getDataSubProduk } from "@/components/dashboard/sub/data";
import { getDataTipeSizeProduk } from "@/components/dashboard/size/data";

export const dynamic = "force-dynamic";

const CreateFormPage = async () => {
  const kategori = await getDataKategoriProduk();
  const jenis = await getDataJenisProduk();
  const collabs = await getDataCollabsProduk();
  const sub = await getDataSubProduk();
  const tipeSize = await getDataTipeSizeProduk();
  return (
    <div className="">
      <CreateFormProduct
        kategori={kategori}
        jenis={jenis}
        collabs={collabs}
        sub={sub}
        tipeSize={tipeSize}
      />
    </div>
  );
};

export default CreateFormPage;
