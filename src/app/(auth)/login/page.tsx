"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { login } from "@/app/actions/auth";
import { ArrowLeft, Lock, Mail, ShieldAlert } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) return;

    setLoading(true);
    setError(null);

    const result = await login(form);

    if (result?.error) {
      setLoading(false);
      setError(result.error);
      toast({
        title: "Login Failed",
        description: result.error,
        variant: "destructive",
      });
    } else if (result?.success) {
      toast({
        title: "Welcome Back!",
        description: "Successfully authenticated.",
        variant: "success",
      });
      setTimeout(() => {
        router.push(callbackUrl);
        router.refresh();
      }, 500);
    }
  };

  return (
    <div className="bg-card py-8 px-4 border border-border/40 rounded-lg shadow-sm sm:px-10">
      {error && (
        <div className="mb-4 bg-rose-50 text-rose-900 border border-rose-200 dark:bg-rose-950/20 dark:text-rose-300 dark:border-rose-900 rounded p-3 text-xs flex items-center gap-2">
          <ShieldAlert className="h-4.5 w-4.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-xs font-bold text-muted-foreground uppercase mb-1">
            Email Address
          </label>
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full pl-3 pr-10 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
            />
            <Mail className="absolute right-3 top-2.5 h-4.5 w-4.5 text-muted-foreground" />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="password" className="block text-xs font-bold text-muted-foreground uppercase">
              Password
            </label>
            <Link href="/forgot-password" className="text-xs hover:underline text-accent">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={form.password}
              onChange={handleChange}
              className="w-full pl-3 pr-10 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
            />
            <Lock className="absolute right-3 top-2.5 h-4.5 w-4.5 text-muted-foreground" />
          </div>
        </div>

        <div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-primary text-primary-foreground font-semibold text-xs uppercase tracking-wider rounded hover:bg-primary/95 transition-colors disabled:opacity-50 shadow"
          >
            {loading ? "Authenticating..." : "Sign In"}
          </button>
        </div>
      </form>

      <div className="mt-6 border-t border-border pt-6 text-center text-xs text-muted-foreground">
        Don't have an account?{" "}
        <Link href="/register" className="font-semibold text-accent hover:underline">
          Create an account
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-secondary/15 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* Return Home */}
      <div className="absolute top-8 left-8">
        <Link href="/" className="flex items-center gap-1 text-xs font-semibold hover:underline text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" />
          Back to Boutique
        </Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-2">
        <Link href="/" className="font-serif text-3xl font-bold tracking-widest text-primary">
          VOGUE
        </Link>
        <h2 className="text-xl font-bold tracking-tight text-foreground">Sign In to Your Account</h2>
        <p className="text-xs text-muted-foreground">Welcome back! Please enter your details below.</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Suspense fallback={
          <div className="bg-card py-8 px-4 border border-border/40 rounded-lg shadow-sm sm:px-10 text-center text-xs">
            Loading login credentials terminal...
          </div>
        }>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
