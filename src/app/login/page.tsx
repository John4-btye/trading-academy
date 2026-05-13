import { Suspense } from "react";
import { AuthPanel } from "@/components/auth-panel";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f7f7f2] px-4 py-10">
      <Suspense fallback={<div className="rounded-md border border-[#dfe4dc] bg-white p-5">Loading account form...</div>}>
        <AuthPanel />
      </Suspense>
    </main>
  );
}
