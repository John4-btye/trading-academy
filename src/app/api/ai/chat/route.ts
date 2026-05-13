import OpenAI from "openai";
import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { guardrailResponse, aiTutorSystemPrompt, isLikelyPersonalizedAdvice } from "@/lib/guardrails";
import { getFirebaseAdminDb } from "@/lib/firebase/admin";
import { getCurrentUser } from "@/lib/firebase/server";
import { getAppProfile } from "@/lib/profile";
import { tierConfig } from "@/lib/tiers";

type IncomingMessage = {
  role: "user" | "assistant";
  content: string;
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const messages = Array.isArray(body?.messages) ? (body.messages as IncomingMessage[]) : [];
  const latest = messages.filter((message) => message.role === "user").at(-1)?.content || "";
  const user = await getCurrentUser();
  const profile = await getAppProfile(user);
  const limit = tierConfig[profile.tier].aiDailyLimit;

  if (profile.aiMessagesToday >= limit) {
    return NextResponse.json(
      {
        message: "You have reached today’s tutor limit. Upgrade or come back tomorrow to continue.",
        remaining: 0
      },
      { status: 429 }
    );
  }

  if (isLikelyPersonalizedAdvice(latest)) {
    await recordAiUsage(user?.uid);
    return NextResponse.json({ message: guardrailResponse(), remaining: Math.max(limit - profile.aiMessagesToday - 1, 0) });
  }

  if (!process.env.OPENAI_API_KEY) {
    await recordAiUsage(user?.uid);
    return NextResponse.json({
      message:
        "The AI provider is not configured locally yet. Educational framing: define the concept, list the risks, identify the public data source, and separate evidence from opinion before making any trading decision.",
      remaining: Math.max(limit - profile.aiMessagesToday - 1, 0)
    });
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const completion = await openai.chat.completions.create({
    model: process.env.AI_MODEL || "gpt-4.1-mini",
    temperature: 0.4,
    messages: [
      { role: "system", content: aiTutorSystemPrompt },
      ...messages.slice(-10).map((message) => ({ role: message.role, content: message.content }))
    ]
  });

  await recordAiUsage(user?.uid);

  return NextResponse.json({
    message: completion.choices[0]?.message?.content || "I could not produce an answer right now.",
    remaining: Math.max(limit - profile.aiMessagesToday - 1, 0)
  });
}

async function recordAiUsage(userId?: string) {
  if (!userId) {
    return;
  }

  const db = getFirebaseAdminDb();

  if (!db) {
    return;
  }

  const usageDate = new Date().toISOString().slice(0, 10);
  await db.collection("aiUsage").doc(`${userId}_${usageDate}`).set(
    {
      userId,
      usageDate,
      messageCount: FieldValue.increment(1),
      updatedAt: FieldValue.serverTimestamp()
    },
    { merge: true }
  );
}
