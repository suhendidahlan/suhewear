"use client";
import { useFormState, useFormStatus } from "react-dom";
import { clsx } from "clsx";
import { RiDeleteBinLine } from "react-icons/ri";
import { deleteDataProduct } from "./actions";

export const SubmitButton = ({ label }: { label: string }) => {
  const { pending } = useFormStatus();
  return (
    <button
      className={clsx(
        "bg-slate-800 text-white w-full font-medium py-2.5 px-6 text-base rounded-md hover:bg-slate-600",
        { "opacity-50 cursor-progress": pending },
      )}
      type="submit"
      disabled={pending}
    >
      {label === "upload" ? (
        <>{pending ? "Uploading..." : "Upload"}</>
      ) : (
        <>{pending ? "Updating..." : "Update"}</>
      )}
    </button>
  );
};

export const SubmitButtonAddStock = ({ label }: { label: string }) => {
  const { pending } = useFormStatus();
  return (
    <button
      className={clsx(
        "bg-slate-800 text-white w-full p-1 text-base rounded-md hover:bg-slate-600",
        { "opacity-50 cursor-progress": pending },
      )}
      type="submit"
      disabled={pending}
    >
      {label === "upload" ? (
        <>{pending ? "Uploading..." : "Upload"}</>
      ) : (
        <>{pending ? "Updating..." : "Update"}</>
      )}
    </button>
  );
};

export const SubmitButtonCheckout = ({ label }: { label: string }) => {
  const { pending } = useFormStatus();
  return (
    <button
      className={clsx(
        "bg-slate-800 text-white w-full font-medium py-2.5 px-6 text-base rounded-md hover:bg-slate-600",
        { "opacity-50 cursor-progress": pending },
      )}
      type="submit"
      disabled={pending}
    >
      {label === "upload" ? (
        <>{pending ? "Buying..." : "Buy Now"}</>
      ) : (
        <>{pending ? "Processing..." : "Checkout Now"}</>
      )}
    </button>
  );
};

export const DeleteButtonProduct = ({
  id,
  cat,
  search,
}: {
  id: string;
  cat: string;
  search: string;
}) => {
  const [state, formAction] = useFormState(
    deleteDataProduct.bind(null, id),
    null,
  );
  return (
    <form
      action={formAction}
      className="p-1 w-full hover:opacity-50 text-center"
    >
      <input type="text" name="cat" className="hidden" defaultValue={cat} />
      <input
        type="text"
        name="search"
        className="hidden"
        defaultValue={search}
      />
      <DeleteBtn />
    </form>
  );
};

const DeleteBtn = () => {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? (
        "Deleting..."
      ) : (
        <RiDeleteBinLine size={20} className="text-stone-500" />
      )}
    </button>
  );
};
