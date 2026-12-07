import { ProductForm } from "../product-form";
import { createProduct } from "../actions";

export default function NewProductPage() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold">Add product</h1>
      <ProductForm
        action={createProduct}
        initial={{ name: "", price: "", description: "", image_url: "" }}
        submitLabel="Save"
      />
    </>
  );
}
