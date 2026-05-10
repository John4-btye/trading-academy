import type { Tier } from "@/lib/course";

export const tierConfig: Record<Tier, {
  name: string;
  price: string;
  description: string;
  features: string[];
  aiDailyLimit: number;
}> = {
  free: {
    name: "Free",
    price: "$0",
    description: "Start with market foundations and a basic research dashboard.",
    aiDailyLimit: 8,
    features: ["Beginner lessons", "Basic quizzes", "Starter market dashboard", "Limited AI tutor messages"]
  },
  pro: {
    name: "Pro",
    price: "$19/mo",
    description: "Unlock the full curriculum, richer dashboards, and expanded AI tutoring.",
    aiDailyLimit: 80,
    features: ["All course levels", "Full quizzes and progress reports", "Advanced dashboards", "Expanded AI tutor access"]
  }
};

export function normalizeTier(value?: string | null): Tier {
  return value === "pro" ? "pro" : "free";
}
