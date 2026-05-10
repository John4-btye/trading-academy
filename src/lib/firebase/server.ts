import { cookies } from "next/headers";
import type { DecodedIdToken } from "firebase-admin/auth";
import { getFirebaseAdminAuth } from "@/lib/firebase/admin";

export async function getCurrentUser(): Promise<DecodedIdToken | null> {
  const session = (await cookies()).get("__session")?.value;
  const auth = getFirebaseAdminAuth();

  if (!session || !auth) {
    return null;
  }

  try {
    return await auth.verifySessionCookie(session, true);
  } catch {
    return null;
  }
}
