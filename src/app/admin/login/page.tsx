import { connection } from "next/server";
import { Suspense } from "react";
import { getAdminPassword, PASSWORD_MIN_LENGTH } from "@/lib/admin/session";
import { LoginForm } from "./login-form";

async function Form({ searchParams }: { searchParams: PageProps<"/admin/login">["searchParams"] }) {
  const { next } = await searchParams;
  return <LoginForm next={typeof next === "string" ? next : "/admin/orders"} />;
}

async function SetupNote() {
  await connection(); // read the env var at request time, not build time
  if (getAdminPassword()) return null;
  return (
    <p className="mt-6 rounded-lg bg-amber-50 px-4 py-3 text-amber-900">
      The admin panel is locked because <code>ADMIN_PASSWORD</code> is not set. Add it to the
      environment variables (at least {PASSWORD_MIN_LENGTH} characters), then restart the site.
    </p>
  );
}

export default function LoginPage(props: PageProps<"/admin/login">) {
  return (
    <div className="mx-auto max-w-sm">
      <h1 className="mb-4 text-2xl font-semibold">Admin sign in</h1>
      <Suspense fallback={null}>
        <Form searchParams={props.searchParams} />
      </Suspense>
      <Suspense fallback={null}>
        <SetupNote />
      </Suspense>
    </div>
  );
}
