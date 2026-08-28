"use client";

import Link from "next/link";
import Image from "next/image";
import { useActionState } from "react";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Loading";
import { login, type LoginState } from "@/app/admin/actions";

const initialState: LoginState = { error: "" };

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <Button
      type="submit"
      variant="primary"
      size="lg"
      disabled={pending}
      className="w-full"
    >
      {pending ? (
        <>
          <Spinner size="sm" />
          <span>Signing in...</span>
        </>
      ) : (
        "Sign In"
      )}
    </Button>
  );
}

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-navy-900 px-4 py-12">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 20% 0%, rgba(207,142,39,0.25) 0%, transparent 55%), radial-gradient(ellipse at 80% 100%, rgba(207,142,39,0.18) 0%, transparent 55%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link
            href="/"
            className="group mb-6 inline-flex items-center gap-3"
            aria-label="DLS Next Gen — Go to home page"
          >
            <div className="relative w-[140px] flex-shrink-0">
              <Image
                src="/logo.png"
                alt="DLS Next Gen"
                width={280}
                height={80}
                sizes="140px"
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </Link>
          <p className="mb-2 inline-block text-xs font-bold uppercase tracking-[0.3em] text-gold-500">
            Admin Access
          </p>
          <h1 className="text-3xl font-display font-extrabold text-white sm:text-4xl">
            Sign in
          </h1>
          <p className="mt-3 max-w-sm text-sm text-gray-300">
            Authorized administrators only. Use your DLS Next Gen credentials to
            access the management dashboard.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600" />

          <div className="px-6 py-8 sm:px-8 sm:py-10">
            <form action={formAction} className="space-y-5" noValidate>
              <Input
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="admin@dlsnextgen.com"
                required
                disabled={pending}
              />
              <Input
                label="Password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                required
                disabled={pending}
              />

              {state.error && (
                <div
                  className="flex items-start gap-3 rounded-lg border border-error-200 bg-error-50 p-4 animate-fade-in"
                  role="alert"
                >
                  <AlertTriangle
                    className="h-5 w-5 flex-shrink-0 text-error-600 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-sm">
                    <p className="font-semibold text-error-800">
                      Unable to sign in
                    </p>
                    <p className="mt-1 text-error-700">{state.error}</p>
                  </div>
                </div>
              )}

              <div className="pt-2">
                <SubmitButton pending={pending} />
              </div>
            </form>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition-colors duration-200 hover:text-gold-500"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to website</span>
          </Link>
          <p className="text-xs text-gray-500" suppressHydrationWarning>
            © {new Date().getFullYear()} DLS Next Gen. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
