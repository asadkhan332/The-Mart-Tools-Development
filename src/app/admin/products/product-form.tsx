"use client";

import Link from "next/link";
import { useActionState, useId } from "react";
import {
  DESCRIPTION_MAX,
  NAME_MAX,
  type ProductFormState,
} from "@/lib/admin/products";

type Props = {
  action: (state: ProductFormState, formData: FormData) => Promise<ProductFormState>;
  initial: ProductFormState["values"];
  submitLabel: string;
};

const inputClass =
  "mt-1 block w-full rounded-lg border border-black/20 bg-white px-3 py-3 text-base focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-sm font-medium text-red-700">
      {message}
    </p>
  );
}

export function ProductForm({ action, initial, submitLabel }: Props) {
  const [state, formAction, pending] = useActionState(action, {
    values: initial,
    errors: {},
  });
  const { values, errors } = state;
  // Unique ids: Next keeps recently visited pages hidden in the page, so the
  // add and edit forms can both be present and plain ids would clash.
  const uid = useId();
  const id = (field: string) => `${uid}-${field}`;

  return (
    <form action={formAction} className="flex flex-col gap-5" noValidate>
      {errors.form ? (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-red-800">
          {errors.form}
        </p>
      ) : null}

      <div>
        <label htmlFor={id("image_url")} className="font-medium">
          Image link <span className="font-normal text-black/60">(optional)</span>
        </label>
        <input
          id={id("image_url")}
          name="image_url"
          type="url"
          inputMode="url"
          placeholder="https://…"
          defaultValue={values.image_url}
          aria-invalid={Boolean(errors.image_url)}
          aria-describedby={errors.image_url ? id("image_url-error") : id("image_url-hint")}
          className={inputClass}
        />
        <p id={id("image_url-hint")} className="mt-1 text-sm text-black/60">
          Leave empty to show the &quot;Product photo&quot; placeholder.
        </p>
        <FieldError id={id("image_url-error")} message={errors.image_url} />
      </div>

      <div>
        <label htmlFor={id("name")} className="font-medium">
          Name
        </label>
        <input
          id={id("name")}
          name="name"
          required
          maxLength={NAME_MAX}
          defaultValue={values.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? id("name-error") : undefined}
          className={inputClass}
        />
        <FieldError id={id("name-error")} message={errors.name} />
      </div>

      <div>
        <label htmlFor={id("price")} className="font-medium">
          Price (Rs)
        </label>
        <input
          id={id("price")}
          name="price"
          required
          inputMode="numeric"
          placeholder="1250"
          defaultValue={values.price}
          aria-invalid={Boolean(errors.price)}
          aria-describedby={errors.price ? id("price-error") : undefined}
          className={inputClass}
        />
        <FieldError id={id("price-error")} message={errors.price} />
      </div>

      <div>
        <label htmlFor={id("description")} className="font-medium">
          Description
        </label>
        <textarea
          id={id("description")}
          name="description"
          rows={5}
          maxLength={DESCRIPTION_MAX}
          defaultValue={values.description}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? id("description-error") : undefined}
          className={inputClass}
        />
        <FieldError id={id("description-error")} message={errors.description} />
      </div>

      <div className="flex gap-3">
        <Link
          href="/admin/products"
          className="flex min-h-12 flex-1 items-center justify-center rounded-lg border-2 border-primary px-4 font-semibold text-primary"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={pending}
          className="flex min-h-12 flex-1 items-center justify-center rounded-lg bg-accent px-4 font-semibold text-foreground disabled:opacity-60"
        >
          {pending ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
