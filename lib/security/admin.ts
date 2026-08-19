import "server-only";

import { auth } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";

function getAdminUserIds() {
  return new Set(
    (process.env.ADMIN_USER_IDS ?? "")
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean),
  );
}

export function isAdminUser(userId: string) {
  return getAdminUserIds().has(userId);
}

export async function requireAdminPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in?redirect_url=/dashboard");
  }

  if (!isAdminUser(userId)) {
    notFound();
  }

  return userId;
}

export async function getAdminApiAccess(): Promise<
  | { ok: true; userId: string }
  | { ok: false; reason: "unauthenticated" | "forbidden" }
> {
  const { userId } = await auth();

  if (!userId) return { ok: false, reason: "unauthenticated" };
  if (!isAdminUser(userId)) return { ok: false, reason: "forbidden" };

  return { ok: true, userId };
}
