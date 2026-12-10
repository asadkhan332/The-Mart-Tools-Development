"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  createSessionToken,
  getAdminPassword,
  isCorrectPassword,
} from "@/lib/admin/session";

export type SignInState = { error?: string };

/** Only allow going back to an admin page after signing in. */
function safeNext(value: FormDataEntryValue | null): string {
  if (typeof value !== "string") return "/admin/orders";
  if (!/^\/admin(\/[\w\-/]*)?(\?[\w=&%-]*)?$/.test(value) || value.startsWith("/admin/login")) {
    return "/admin/orders";
  }
  return value;
}

export async function signIn(_prev: SignInState, formData: FormData): Promise<SignInState> {
  const password = getAdminPassword();
  if (!password) {
    return { error: "The admin password is not set up yet. See the note below." };
  }

  const typed = formData.get("password");
  if (typeof typed !== "string" || !(await isCorrectPassword(typed))) {
    // Slow down guessing a little.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return { error: "That password is not right. Please try again." };
  }

  const { token, expires } = await createSessionToken(password);
  (await cookies()).set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    expires,
  });
  redirect(safeNext(formData.get("next")));
}

export async function signOut(): Promise<void> {
  (await cookies()).delete({ name: ADMIN_COOKIE, path: "/admin" });
  redirect("/admin/login");
}
