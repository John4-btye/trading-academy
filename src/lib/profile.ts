import type { DecodedIdToken } from "firebase-admin/auth";
import { demoProfile } from "@/lib/demo-data";
import type { Tier } from "@/lib/course";
import { normalizeTier } from "@/lib/tiers";
import { getFirebaseAdminDb } from "@/lib/firebase/admin";

export type AppProfile = {
  id: string;
  email: string;
  tier: Tier;
  completedLessons: string[];
  quizScores: Record<string, number>;
  aiMessagesToday: number;
  stripeCustomerId?: string | null;
  stripeSubscriptionId?: string | null;
};

export async function getAppProfile(user: DecodedIdToken | null): Promise<AppProfile> {
  if (!user) {
    return {
      id: "demo",
      email: "guest@tradingacademy.local",
      tier: demoProfile.tier,
      completedLessons: demoProfile.completedLessons,
      quizScores: demoProfile.quizScores,
      aiMessagesToday: 0,
      stripeCustomerId: null,
      stripeSubscriptionId: null
    };
  }

  const db = getFirebaseAdminDb();

  if (!db) {
    return {
      id: user.uid,
      email: user.email || "learner@example.com",
      tier: "free",
      completedLessons: [],
      quizScores: {},
      aiMessagesToday: 0,
      stripeCustomerId: null,
      stripeSubscriptionId: null
    };
  }

  const today = new Date().toISOString().slice(0, 10);
  const [profileDoc, progressSnapshot, attemptsSnapshot, usageDoc] = await Promise.all([
    db.collection("profiles").doc(user.uid).get(),
    db.collection("lessonProgress").where("userId", "==", user.uid).get(),
    db.collection("quizAttempts").where("userId", "==", user.uid).orderBy("createdAt", "desc").get(),
    db.collection("aiUsage").doc(`${user.uid}_${today}`).get()
  ]);

  const quizScores: Record<string, number> = {};
  attemptsSnapshot.docs.forEach((doc) => {
    const attempt = doc.data();
    if (typeof attempt.lessonId === "string" && quizScores[attempt.lessonId] === undefined) {
      quizScores[attempt.lessonId] = Number(attempt.score || 0);
    }
  });

  return {
    id: user.uid,
    email: user.email || "learner@example.com",
    tier: normalizeTier(profileDoc.data()?.tier),
    completedLessons: progressSnapshot.docs
      .map((doc) => doc.data())
      .filter((item) => item.completedAt)
      .map((item) => item.lessonId),
    quizScores,
    aiMessagesToday: Number(usageDoc.data()?.messageCount || 0),
    stripeCustomerId: profileDoc.data()?.stripeCustomerId || null,
    stripeSubscriptionId: profileDoc.data()?.stripeSubscriptionId || null
  };
}
