"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Lock, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ResetPasswordPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [form, setForm] = useState({ password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.password || !form.confirmPassword) return;

    if (form.password !== form.confirmPassword) {
      toast({
        title: "Validation Error",
        description: "Passwords do not match.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      toast({
        title: "Password Updated",
        description: "Your password has been successfully reset.",
        variant: "success",
      });
    }, 800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-secondary/15 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* Return Home */}
      <div className="absolute top-8 left-8">
        <Link href="/login" className="flex items-center gap-1 text-xs font-semibold hover:underline text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" />
          Back to Sign In
        </Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-2">
        <Link href="/" className="font-serif text-3xl font-bold tracking-widest text-primary">
          VOGUE
        </Link>
        <h2 className="text-xl font-bold tracking-tight text-foreground">Set New Password</h2>
        <p className="text-xs text-muted-foreground">Please choose a strong password to protect your account.</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-card py-8 px-4 border border-border/40 rounded-lg shadow-sm sm:px-10">
          {success ? (
            <div className="bg-emerald-50 text-emerald-900 border border-emerald-200 rounded p-4 text-xs space-y-2">
              <p className="font-bold flex items-center gap-1">
                <ShieldCheck className="h-4 w-4" />
                Password Changed
              </p>
              <p className="opacity-90">
                Your password has been reset successfully. You can now log in using your new credentials.
              </p>
              <Link href="/login" className="inline-block mt-4 font-bold text-accent hover:underline">
                Sign In Now
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="password" className="block text-xs font-bold text-muted-foreground uppercase mb-1">
                  New Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={form.password}
                    onChange={handleChange}
                    className="w-full pl-3 pr-10 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                  <Lock className="absolute right-3 top-2.5 h-4.5 w-4.5 text-muted-foreground" />
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-xs font-bold text-muted-foreground uppercase mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    required
                    value={form.confirmPassword}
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
                  {loading ? "Resetting..." : "Reset Password"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
