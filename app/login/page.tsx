"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Loader2,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth/auth-shell";
import { PasswordInput } from "@/components/auth/password-input";
import { GoogleAuthButton } from "@/components/auth/google-auth-button";
import { useAuth } from "@/components/auth-provider";
import { Modal } from "@/components/ui/modal";
import { apiRequest, getErrorMessage } from "@/lib/api";
import type { User } from "@/types";

const demoAccounts = [
  {
    label: "Host demo",
    detail: "Maya Rahman · owns two spaces",
    email: "host@studiospace.com",
    password: "Host1234",
    icon: Sparkles,
  },
  {
    label: "Creator demo",
    detail: "Araf Chowdhury · has bookings",
    email: "creator@studiospace.com",
    password: "Creator123",
    icon: UserRound,
  },
];

function LoginView() {
  const router = useRouter();
  const params = useSearchParams();
  const { user, setUser } = useAuth();

  const rawNext = params.get("next");
  const next = rawNext && rawNext.startsWith("/") ? rawNext : "/";
  const registered = params.get("registered");

  const [email, setEmail] = useState(params.get("email") ?? "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  useEffect(() => {
    if (registered) {
      toast.success("Account created. Sign in to open your dashboard.");
    }
  }, [registered]);

  useEffect(() => {
    if (user && !submitting) {
      router.replace(next);
    }
  }, [next, router, submitting, user]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      const message = "Enter a valid email address.";
      setError(message);
      toast.error(message);
      return;
    }
    if (!password) {
      const message = "Enter your password to continue.";
      setError(message);
      toast.error(message);
      return;
    }

    setSubmitting(true);
    try {
      const data = await apiRequest<{ user: User }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: email.trim(), password }),
      });
      setUser(data.user);
      toast.success(`Welcome back, ${data.user.name.split(" ")[0]}!`);
      router.push(next);
      router.refresh();
    } catch (submitError) {
      const message = getErrorMessage(submitError);
      setError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      image="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1600&q=85"
      alt="Cinema camera lens in a warm studio"
      kicker="Member sign in"
      quote="The right room changes what you believe is possible."
      author="Maya Rahman — host, Northlight Studio"
    >
      <div className="mb-8">
        <p className="eyebrow">Welcome back</p>
        <h1 className="section-title mt-4 text-[2.6rem] sm:text-5xl">
          Step back <span className="text-brand">on set</span>.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Sign in to manage bookings, publish a space or find your next room.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-500/25 bg-red-500/10 px-3.5 py-3 text-xs font-semibold text-red-600 dark:text-red-300"
        >
          <TriangleAlert className="mt-0.5 size-4 shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="login-email" className="label">
            Email address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              id="login-email"
              type="email"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@studiospace.com"
              autoComplete="email"
              className="field pl-10"
              required
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="login-password" className="label">
              Password
            </label>
            <button
              type="button"
              onClick={() => setResetOpen(true)}
              className="mb-2 text-[0.7rem] font-bold text-brand transition hover:text-brand-strong"
            >
              Forgot password?
            </button>
          </div>
          <PasswordInput
            id="login-password"
            name="password"
            value={password}
            onChange={setPassword}
            autoComplete="current-password"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary w-full"
        >
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Signing in…
            </>
          ) : (
            <>
              Sign in
              <ArrowRight className="size-4" />
            </>
          )}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-line" />
        <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-muted">
          or continue with
        </span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <GoogleAuthButton
        label="Continue with Google"
        onSuccess={(nextUser) => {
          setUser(nextUser);
          router.push(next);
          router.refresh();
        }}
        onError={setError}
      />

      <p className="mt-6 text-center text-sm text-muted">
        New to StudioSpace?{" "}
        <Link href="/register" className="font-bold text-brand hover:underline">
          Create an account
        </Link>
      </p>

      <div className="mt-7 rounded-2xl border border-line bg-surface/70 p-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-4 text-brand" />
          <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-muted">
            Examiner test logins
          </p>
        </div>
        <div className="mt-3 grid gap-2">
          {demoAccounts.map((account) => (
            <button
              key={account.email}
              type="button"
              onClick={() => {
                setEmail(account.email);
                setPassword(account.password);
                setError(null);
                toast.info(`${account.label} credentials filled in.`);
              }}
              className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-background/60 px-3 py-2.5 text-left transition hover:border-brand/40 hover:bg-surface"
            >
              <span className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-lg bg-brand/10 text-brand">
                  <account.icon className="size-3.5" />
                </span>
                <span>
                  <span className="block text-xs font-extrabold">{account.label}</span>
                  <span className="block text-[0.64rem] text-muted">
                    {account.detail}
                  </span>
                </span>
              </span>
              <span className="text-[0.6rem] font-bold uppercase tracking-[0.1em] text-muted transition group-hover:text-brand">
                Use
              </span>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center text-[0.68rem] leading-relaxed text-muted">
        By continuing you agree to our{" "}
        <Link href="/terms" className="underline hover:text-brand">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline hover:text-brand">
          Privacy Policy
        </Link>
        .
      </p>

      <Modal
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Forgot your password?"
        description="Password reset emails are intentionally disabled in this assignment build so examiners can test without an inbox."
        size="sm"
      >
        <div className="space-y-3 text-sm leading-relaxed text-muted">
          <p className="flex items-start gap-2">
            <LockKeyhole className="mt-0.5 size-4 shrink-0 text-brand" />
            Use one of the examiner test logins shown on this page, or sign in with
            the account you created during the demo.
          </p>
          <p className="rounded-xl border border-line bg-surface-2 p-3 text-xs">
            Need a new account?{" "}
            <Link href="/register" className="font-bold text-brand hover:underline">
              Register in seconds
            </Link>{" "}
            with any email — no verification required.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setResetOpen(false)}
          className="btn btn-primary mt-5 w-full"
        >
          Back to sign in
        </button>
      </Modal>
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="container-shell py-24 text-center text-sm text-muted">Loading sign in…</div>}>
      <LoginView />
    </Suspense>
  );
}
