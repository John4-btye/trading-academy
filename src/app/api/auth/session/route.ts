import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getFirebaseAdminAuth, getFirebaseAdminDb } from "@/lib/firebase/admin";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const idToken = String(body?.idToken || "");
  const auth = getFirebaseAdminAuth();

  if (!auth || !idToken) {
    return NextResponse.json({ error: "Firebase Admin is not configured." }, { status: 400 });
  }

  const expiresIn = 1000 * 60 * 60 * 24 * 5;
  const sessionCookie = await auth.createSessionCookie(idToken, { expiresIn });
  const decoded = await auth.verifyIdToken(idToken);
  const db = getFirebaseAdminDb();

  if (db) {
    const profileRef = db.collection("profiles").doc(decoded.uid);
    const profile = await profileRef.get();

    await profileRef.set(
      profile.exists
        ? {
            email: decoded.email || null,
            updatedAt: FieldValue.serverTimestamp()
          }
        : {
            email: decoded.email || null,
            tier: "free",
            createdAt: FieldValue.serverTimestamp(),
            updatedAt: FieldValue.serverTimestamp()
          },
      { merge: true }
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set("__session", sessionCookie, {
    maxAge: expiresIn / 1000,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/"
  });
  return response;
}
