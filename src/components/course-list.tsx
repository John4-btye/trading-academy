import Link from "next/link";
import { CheckCircle2, Lock, PlayCircle } from "lucide-react";
import { canAccessLesson, lessons, levelLabels, tracks } from "@/lib/course";
import type { AppProfile } from "@/lib/profile";
import { cn } from "@/lib/utils";

export function CourseList({ profile }: { profile: AppProfile }) {
  return (
    <section id="courses" className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#17624f]">Course paths</p>
          <h2 className="text-2xl font-semibold">Learn from first principles to strategy review</h2>
        </div>
        <p className="max-w-2xl text-sm text-[#68746f]">
          Beginner lessons are free. Pro unlocks research, filings, margin, crypto risk, and advanced strategy evaluation.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {tracks.map((track) => {
          const Icon = track.icon;
          const trackLessons = lessons.filter((lesson) => lesson.level === track.level);

          return (
            <div key={track.level} className="rounded-md border border-[#dfe4dc] bg-white p-4">
              <div className="mb-4 flex items-start gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-[#eef4ef] text-[#17624f]">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="font-semibold">{track.title}</h3>
                  <p className="text-sm text-[#68746f]">{track.description}</p>
                </div>
              </div>
              <div className="space-y-2">
                {trackLessons.map((lesson) => {
                  const locked = !canAccessLesson(lesson, profile.tier);
                  const complete = profile.completedLessons.includes(lesson.id);

                  return (
                    <Link
                      key={lesson.id}
                      href={locked ? "/pricing" : `/lesson/${lesson.id}`}
                      className={cn(
                        "flex items-center justify-between rounded-md border border-[#e7ebe4] p-3 transition hover:border-[#17624f]",
                        locked && "bg-[#faf8f1]"
                      )}
                    >
                      <span>
                        <span className="block text-sm font-semibold">{lesson.title}</span>
                        <span className="block text-xs text-[#68746f]">
                          {levelLabels[lesson.level]} · {lesson.minutes} min · {lesson.tier === "pro" ? "Pro" : "Free"}
                        </span>
                      </span>
                      {locked ? <Lock size={18} /> : complete ? <CheckCircle2 size={18} className="text-[#17624f]" /> : <PlayCircle size={18} />}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
