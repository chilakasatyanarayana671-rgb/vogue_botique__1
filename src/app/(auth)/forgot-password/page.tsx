"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ForgotPasswordPage() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      toast({
        title: "Reset Link Sent",
        description: `We've sent a password reset link to ${email}.`,
        variant: "success",
      });
    }, 800);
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
        <h2 className="text-xl font-bold tracking-tight text-foreground">Reset Your Password</h2>
        <p className="text-xs text-muted-foreground">Enter your email and we'll send a password reset link.</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-card py-8 px-4 border border-border/40 rounded-lg shadow-sm sm:px-10">
          {success ? (
            <div className="bg-emerald-50 text-emerald-900 border border-emerald-200 rounded p-4 text-xs space-y-2">
              <p className="font-bold flex items-center gap-1">
                <ShieldCheck className="h-4 w-4" />
                Check Your Inbox
              </p>
              <p className="opacity-90">
                We have emailed a secure password reset link to <strong>{email}</strong>. The link is valid for 1 hour. If you do not receive it shortly, please verify your spam folder.
              </p>
              <Link href="/login" className="inline-block mt-4 font-bold text-accent hover:underline">
                Return to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-xs font-bold text-muted-foreground uppercase mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-3 pr-10 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                  <Mail className="absolute right-3 top-2.5 h-4.5 w-4.5 text-muted-foreground" />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading || !email}
                  className="w-full py-2.5 bg-primary text-primary-foreground font-semibold text-xs uppercase tracking-wider rounded hover:bg-primary/95 transition-colors disabled:opacity-50 shadow"
                >
                  {loading ? "Sending link..." : "Send Reset Link"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
