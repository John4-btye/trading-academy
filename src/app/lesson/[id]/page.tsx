import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { LessonClient } from "@/components/lesson-client";
import { getLesson } from "@/lib/course";
import { getAppProfile } from "@/lib/profile";
import { getCurrentUser } from "@/lib/firebase/server";

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = getLesson(id);

  if (!lesson) {
    notFound();
  }

  const user = await getCurrentUser();
  const profile = await getAppProfile(user);

  return (
    <AppShell profile={profile}>
      <LessonClient lesson={lesson} tier={profile.tier} alreadyComplete={profile.completedLessons.includes(lesson.id)} />
    </AppShell>
  );
}
