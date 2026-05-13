"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Lock, Trophy } from "lucide-react";
import type { Lesson } from "@/lib/course";
import type { Tier } from "@/lib/course";

export function LessonClient({
  lesson,
  tier,
  alreadyComplete
}: {
  lesson: Lesson;
  tier: Tier;
  alreadyComplete: boolean;
}) {
  const locked = lesson.tier === "pro" && tier !== "pro";
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [score, setScore] = useState<number | null>(null);
  const [complete, setComplete] = useState(alreadyComplete);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const allAnswered = lesson.quiz.every((question) => answers[question.id] !== undefined);
  const correct = useMemo(
    () => lesson.quiz.filter((question) => answers[question.id] === question.answer).length,
    [answers, lesson.quiz]
  );

  async function submitQuiz() {
    if (!allAnswered) {
      return;
    }

    const nextScore = Math.round((correct / lesson.quiz.length) * 100);
    setScore(nextScore);
    setSaving(true);
    setSaveMessage("");

    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: lesson.id, score: nextScore })
      });

      if (!response.ok) {
        throw new Error("Progress could not be saved.");
      }

      setSaveMessage(nextScore >= 70 ? "Progress saved." : "Attempt saved. Score 70% or higher to complete this lesson.");
    } catch {
      setSaveMessage("Your score is shown here, but progress could not be saved right now.");
    } finally {
      setSaving(false);
    }

    if (nextScore >= 70) {
      setComplete(true);
    }
  }

  if (locked) {
    return (
      <div className="rounded-md border border-[#dfe4dc] bg-white p-8 text-center">
        <Lock className="mx-auto mb-4 text-[#17624f]" size={34} />
        <h1 className="text-2xl font-semibold">This lesson is part of Pro</h1>
        <p className="mx-auto mt-2 max-w-xl text-[#68746f]">Upgrade to continue into financial statements, filings, margin rules, crypto risk, and strategy evaluation.</p>
        <Link href="/pricing" className="mt-6 inline-flex rounded-md bg-[#17624f] px-4 py-3 font-semibold text-white">
          View Pro
        </Link>
      </div>
    );
  }

  return (
    <article className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="space-y-5">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-[#17624f]">
          <ArrowLeft size={16} />
          Back to dashboard
        </Link>
        <div className="rounded-md border border-[#dfe4dc] bg-white p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#17624f]">{lesson.level}</p>
              <h1 className="text-3xl font-semibold">{lesson.title}</h1>
              <p className="mt-2 max-w-3xl text-[#68746f]">{lesson.summary}</p>
            </div>
            {complete && (
              <span className="inline-flex items-center gap-2 rounded-md bg-[#eef4ef] px-3 py-2 text-sm font-semibold text-[#17624f]">
                <CheckCircle2 size={16} />
                Complete
              </span>
            )}
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-3">
            {lesson.outcomes.map((outcome) => (
              <div key={outcome} className="rounded-md border border-[#e7ebe4] p-3 text-sm">
                {outcome}
              </div>
            ))}
          </div>
        </div>
        {lesson.sections.map((section) => (
          <section key={section.heading} className="rounded-md border border-[#dfe4dc] bg-white p-5">
            <h2 className="text-xl font-semibold">{section.heading}</h2>
            <p className="mt-3 leading-7 text-[#35423d]">{section.body}</p>
          </section>
        ))}
        <section className="rounded-md border border-[#dfe4dc] bg-white p-5">
          <h2 className="text-xl font-semibold">Knowledge check</h2>
          <div className="mt-4 space-y-5">
            {lesson.quiz.map((question, index) => (
              <div key={question.id} className="rounded-md border border-[#e7ebe4] p-4">
                <p className="font-semibold">
                  {index + 1}. {question.prompt}
                </p>
                <div className="mt-3 grid gap-2">
                  {question.choices.map((choice, choiceIndex) => (
                    <label key={choice} className="flex cursor-pointer items-center gap-3 rounded-md border border-[#e7ebe4] p-3 text-sm hover:border-[#17624f]">
                      <input
                        type="radio"
                        name={question.id}
                        checked={answers[question.id] === choiceIndex}
                        onChange={() => setAnswers({ ...answers, [question.id]: choiceIndex })}
                      />
                      {choice}
                    </label>
                  ))}
                </div>
                {score !== null && <p className="mt-3 text-sm text-[#68746f]">{question.explanation}</p>}
              </div>
            ))}
          </div>
          <button
            onClick={submitQuiz}
            disabled={!allAnswered || saving}
            className="mt-5 rounded-md bg-[#17624f] px-4 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:bg-[#aeb8b2]"
          >
            {saving ? "Saving..." : "Submit quiz"}
          </button>
          {score !== null && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#eef4ef] px-3 py-2 font-semibold text-[#17624f]">
              <Trophy size={16} />
              Score: {score}%
            </p>
          )}
          {saveMessage && <p className="mt-3 text-sm text-[#68746f]">{saveMessage}</p>}
        </section>
      </div>
      <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-md border border-[#dfe4dc] bg-white p-4">
          <h2 className="font-semibold">Lesson details</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-[#68746f]">Time</dt>
              <dd>{lesson.minutes} min</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#68746f]">Level</dt>
              <dd className="capitalize">{lesson.level}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#68746f]">Tier</dt>
              <dd className="capitalize">{lesson.tier}</dd>
            </div>
          </dl>
        </div>
        <div className="rounded-md border border-[#dfe4dc] bg-white p-4">
          <h2 className="font-semibold">Sources</h2>
          <div className="mt-3 space-y-2">
            {lesson.sources.map((source) => (
              <a key={source.href} href={source.href} target="_blank" rel="noreferrer" className="block rounded-md border border-[#e7ebe4] p-3 text-sm text-[#17624f]">
                {source.label}
              </a>
            ))}
          </div>
        </div>
      </aside>
    </article>
  );
}
