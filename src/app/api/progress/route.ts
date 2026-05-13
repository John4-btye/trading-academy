import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { lessons } from "@/lib/course";
import { getFirebaseAdminDb } from "@/lib/firebase/admin";
import { getCurrentUser } from "@/lib/firebase/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const lessonId = String(body?.lessonId || "");
  const score = Number(body?.score || 0);
  const lesson = lessons.find((item) => item.id === lessonId);

  if (!lesson || score < 0 || score > 100) {
    return NextResponse.json({ error: "Invalid progress payload" }, { status: 400 });
  }

  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ ok: true, demo: true });
  }

  const db = getFirebaseAdminDb();

  if (!db) {
    return NextResponse.json({ ok: true, demo: true });
  }

  const progressRef = db.collection("lessonProgress").doc(`${user.uid}_${lessonId}`);
  const existingProgress = await progressRef.get();
  const existingCompletedAt = existingProgress.data()?.completedAt || null;

  await progressRef.set({
    userId: user.uid,
    lessonId,
    score,
    completedAt: score >= 70 ? FieldValue.serverTimestamp() : existingCompletedAt,
    updatedAt: FieldValue.serverTimestamp()
  }, { merge: true });

  await db.collection("quizAttempts").add({
    userId: user.uid,
    lessonId,
    score,
    createdAt: FieldValue.serverTimestamp()
  });

  return NextResponse.json({ ok: true });
}
