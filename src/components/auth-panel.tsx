"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { getFirebaseAuth, isFirebaseClientConfigured } from "@/lib/firebase/client";

export function AuthPanel() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const configured = isFirebaseClientConfigured();
  const nextPath = searchParams.get("next") === "pricing" ? "/pricing" : "/dashboard";

  async function signIn(mode: "sign-in" | "sign-up") {
    const auth = getFirebaseAuth();

    if (!auth) {
      setMessage("Firebase is not configured yet. Add the public Firebase web config to .env.local to enable auth.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      if (!email || !password) {
        throw new Error("Enter an email and password.");
      }

      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters.");
      }

      const credential =
        mode === "sign-up"
          ? await createUserWithEmailAndPassword(auth, email, password)
          : await signInWithEmailAndPassword(auth, email, password);
      const idToken = await credential.user.getIdToken();
      const sessionResponse = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken })
      });

      if (!sessionResponse.ok) {
        throw new Error("Could not create app session.");
      }

      window.location.href = nextPath;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-md border border-[#dfe4dc] bg-white p-5">
      <h1 className="text-2xl font-semibold">Learner account</h1>
      <p className="mt-2 text-sm text-[#68746f]">Sign in to save progress, unlock Pro lessons, and keep AI tutor history.</p>
      <div className="mt-5 space-y-3">
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
          type="email"
          className="w-full rounded-md border border-[#cfd7ce] px-3 py-3 focus-ring"
        />
        <input
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password"
          type="password"
          className="w-full rounded-md border border-[#cfd7ce] px-3 py-3 focus-ring"
        />
        <div className="grid grid-cols-2 gap-2">
          <button disabled={loading || !configured} onClick={() => signIn("sign-in")} className="rounded-md bg-[#17211d] px-4 py-3 font-semibold text-white disabled:bg-[#aeb8b2]">
            Sign in
          </button>
          <button disabled={loading || !configured} onClick={() => signIn("sign-up")} className="rounded-md bg-[#17624f] px-4 py-3 font-semibold text-white disabled:bg-[#aeb8b2]">
            Create account
          </button>
        </div>
      </div>
      {!configured && <p className="mt-4 rounded-md bg-[#fff8ec] p-3 text-sm text-[#67401f]">Auth is in demo mode until Firebase keys are added.</p>}
      {message && <p className="mt-4 rounded-md bg-[#f4f6f1] p-3 text-sm">{message}</p>}
    </div>
  );
}
