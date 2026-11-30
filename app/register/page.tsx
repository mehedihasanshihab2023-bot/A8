"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Check,
  Image as ImageIcon,
  Loader2,
  LockKeyhole,
  Mail,
  TriangleAlert,
  UserRound,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth/auth-shell";
import { PasswordInput } from "@/components/auth/password-input";
import { GoogleAuthButton } from "@/components/auth/google-auth-button";
import { useAuth } from "@/components/auth-provider";
import { Avatar } from "@/components/ui/avatar";
import { apiRequest, getErrorMessage } from "@/lib/api";
import type { User } from "@/types";

const passwordRules = [
  {
    key: "length",
    label: "At least 6 characters",
    test: (value: string) => value.length >= 6,
  },
  {
    key: "upper",
    label: "One uppercase letter",
    test: (value: string) => /[A-Z]/.test(value),
  },
  {
    key: "lower",
    label: "One lowercase letter",
    test: (value: string) => /[a-z]/.test(value),
  },
];

function RegisterView() {
  const router = useRouter();
  const params = useSearchParams();
  const { user, setUser } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [touched, setTouched] = useState(false);

  const rawNext = params.get("next");
  const next = rawNext && rawNext.startsWith("/") ? rawNext : "/";

  const checks = passwordRules.map((rule) => ({
    ...rule,
    passed: rule.test(password),
  }));
  const passwordValid = checks.every((rule) => rule.passed);
  const passwordSuggestion = (() => {
    if (!password) return "Studio123";
    let suggestion = password.charAt(0).toUpperCase() + password.slice(1);
    if (suggestion === password) suggestion = `${password}A`;
    if (!/[a-z]/.test(suggestion)) suggestion = `${suggestion}a`;
    if (suggestion.length < 6) suggestion = `${suggestion}123`;
    return suggestion;
  })();

  useEffect(() => {
    if (user) router.replace("/dashboard");
  }, [router, user]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched(true);
    setError(null);

    if (name.trim().length < 2) {
      const message = "Enter your full name so hosts know who's coming.";
      setError(message);
      toast.error(message);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      const message = "Enter a valid email address.";
      setError(message);
      toast.error(message);
      return;
    }
    if (photoURL.trim()) {
      try {
        const parsed = new URL(photoURL.trim());
        if (!["http:", "https:"].includes(parsed.protocol)) throw new Error();
      } catch {
        const message = "Photo URL must start with http:// or https://.";
        setError(message);
        toast.error(message);
        return;
      }
    }
    if (!passwordValid) {
      const missing = checks
        .filter((rule) => !rule.passed)
        .map((rule) => rule.label.toLowerCase());
      const message = `Password needs: ${missing.join(", ")}. Try something like “${passwordSuggestion}”.`;
      setError(message);
      toast.error(message);
      document
        .getElementById("register-password")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      document.getElementById("register-password")?.focus();
      return;
    }
    if (password !== confirm) {
      const message = "Passwords do not match. Check both fields and try again.";
      setError(message);
      toast.error(message);
      return;
    }

    setSubmitting(true);
    try {
      await apiRequest<User>("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
          photoURL: photoURL.trim() || undefined,
        }),
      });
      toast.success("Account created. Sign in to start booking studios.");
      const loginQuery = new URLSearchParams({
        registered: "1",
        email: email.trim(),
      });
      if (next !== "/") loginQuery.set("next", next);
      router.push(`/login?${loginQuery.toString()}`);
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
      image="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=85"
      alt="Film crew collaborating on a studio production"
      kicker="Join the marketplace"
      quote="Every project starts with a space that says yes."
      author="Araf Chowdhury — filmmaker & creator"
    >
      <div className="mb-7">
        <p className="eyebrow">Create your account</p>
        <h1 className="section-title mt-4 text-[2.5rem] sm:text-5xl">
          Your next room is{" "}
          <span className="text-brand">one booking away</span>.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Book creative space, list your own studio, and keep every shoot in one
          dashboard. Takes less than a minute.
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
          <label htmlFor="register-name" className="label">
            Full name
          </label>
          <div className="relative">
            <UserRound className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              id="register-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Araf Chowdhury"
              autoComplete="name"
              className="field pl-10"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="register-email" className="label">
            Email address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              id="register-email"
              type="email"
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
          <label htmlFor="register-photo" className="label">
            Photo URL <span className="text-muted/70">(optional)</span>
          </label>
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <ImageIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input
                id="register-photo"
                type="url"
                value={photoURL}
                onChange={(event) => setPhotoURL(event.target.value)}
                placeholder="https://images.unsplash.com/…"
                className="field pl-10"
              />
            </div>
            <Avatar
              src={photoURL || undefined}
              name={name || "Studio Space"}
              className="size-11 border border-line"
            />
          </div>
          <p className="mt-1.5 text-[0.66rem] text-muted">
            Leave blank and we&apos;ll generate a clean initials avatar.
          </p>
        </div>

        <div>
          <label htmlFor="register-password" className="label">
            Password
          </label>
          <PasswordInput
            id="register-password"
            name="password"
            value={password}
            onChange={(value) => {
              setPassword(value);
              setTouched(true);
            }}
            autoComplete="new-password"
          />
          <div className="mt-2.5 grid gap-1.5 sm:grid-cols-3">
            {checks.map((rule) => (
              <span
                key={rule.key}
                className={`flex items-center gap-1.5 text-[0.64rem] font-semibold ${
                  rule.passed
                    ? "text-emerald-600 dark:text-emerald-400"
                    : touched
                      ? "text-red-500"
                      : "text-muted"
                }`}
              >
                {rule.passed ? (
                  <Check className="size-3" />
                ) : (
                  <X className="size-3" />
                )}
                {rule.label}
              </span>
            ))}
          </div>

          {password.length > 0 && !passwordValid && (
            <div className="mt-3 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3">
              <p className="text-[0.7rem] font-bold text-amber-700 dark:text-amber-300">
                Almost there — {checks.filter((rule) => !rule.passed).map((rule) => rule.label.toLowerCase()).join(" and ")} still needed.
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="text-[0.66rem] text-muted">
                  Suggested fix:{" "}
                  <code className="rounded bg-background/60 px-1.5 py-0.5 font-bold text-foreground">
                    {passwordSuggestion}
                  </code>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setPassword(passwordSuggestion);
                    if (!confirm || confirm === password) {
                      setConfirm(passwordSuggestion);
                    }
                    setTouched(true);
                    toast.success("Password updated — now it meets every rule.");
                  }}
                  className="rounded-full bg-brand px-3 py-1.5 text-[0.64rem] font-extrabold text-brand-ink transition hover:bg-brand-strong"
                >
                  Use this password
                </button>
              </div>
            </div>
          )}
        </div>

        <div>
          <label htmlFor="register-confirm" className="label">
            Confirm password
          </label>
          <PasswordInput
            id="register-confirm"
            name="confirm"
            value={confirm}
            onChange={setConfirm}
            autoComplete="new-password"
          />
          {confirm.length > 0 && confirm !== password && (
            <p className="mt-1.5 text-[0.68rem] font-semibold text-red-500">
              Passwords don&apos;t match yet.
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary w-full"
        >
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Creating account…
            </>
          ) : (
            <>
              Create account
              <ArrowRight className="size-4" />
            </>
          )}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-line" />
        <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-muted">
          or sign up with
        </span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <GoogleAuthButton
        label="Sign up with Google"
        onSuccess={(nextUser) => {
          setUser(nextUser);
          toast.success("Your StudioSpace account is ready.");
          router.push(next);
          router.refresh();
        }}
        onError={setError}
      />

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-bold text-brand hover:underline"
        >
          Sign in
        </Link>
      </p>

      <div className="mt-6 flex items-start gap-2 rounded-xl border border-line bg-surface/60 px-3.5 py-3 text-[0.66rem] leading-relaxed text-muted">
        <LockKeyhole className="mt-0.5 size-3.5 shrink-0 text-brand" />
        No email verification in this demo. Your password is stored securely by the
        API and the session uses an HTTPOnly JWT cookie.
      </div>

      {params.get("from") === "booking" && (
        <p className="mt-4 text-center text-[0.68rem] font-semibold text-brand">
          Create an account to finish your booking request.
        </p>
      )}
    </AuthShell>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="container-shell py-24 text-center text-sm text-muted">Loading registration…</div>}>
      <RegisterView />
    </Suspense>
  );
}
