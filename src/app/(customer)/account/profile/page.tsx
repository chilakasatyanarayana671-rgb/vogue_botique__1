"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import AccountLayout from "@/components/layout/account-layout";
import { updateProfile } from "@/app/actions/profile";
import { useToast } from "@/hooks/use-toast";
import { Lock, Mail, User, ShieldCheck } from "lucide-react";

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: "",
    email: "",
    currentPassword: "",
    newPassword: "",
  });

  const [loading, setLoading] = useState(false);

  // Load session data when mounted
  useEffect(() => {
    if (session?.user) {
      setForm((prev) => ({
        ...prev,
        name: session.user.name || "",
        email: session.user.email || "",
      }));
    }
  }, [session]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;

    setLoading(true);

    const result = await updateProfile(form);

    setLoading(false);

    if (result.error) {
      toast({
        title: "Update Failed",
        description: result.error,
        variant: "destructive",
      });
    } else if (result.success) {
      toast({
        title: "Success",
        description: result.success,
        variant: "success",
      });
      // Clear password inputs
      setForm((prev) => ({ ...prev, currentPassword: "", newPassword: "" }));
      
      // Update NextAuth session token client-side
      update();
    }
  };

  return (
    <AccountLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground">My Profile</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Update your personal contact details and account security password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 max-w-lg border-t border-border/40 pt-6">
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-xs font-bold text-muted-foreground uppercase mb-1">
              Full Name
            </label>
            <div className="relative">
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full pl-3 pr-10 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <User className="absolute right-3 top-2.5 h-4.5 w-4.5 text-muted-foreground" />
            </div>
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-xs font-bold text-muted-foreground uppercase mb-1">
              Email Address
            </label>
            <div className="relative">
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full pl-3 pr-10 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <Mail className="absolute right-3 top-2.5 h-4.5 w-4.5 text-muted-foreground" />
            </div>
          </div>

          {/* Password Section Divider */}
          <div className="border-t border-border/40 pt-5 mt-5">
            <h3 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3">Change Password</h3>
          </div>

          {/* Current Password */}
          <div>
            <label htmlFor="currentPassword" className="block text-xs font-bold text-muted-foreground uppercase mb-1">
              Current Password
            </label>
            <div className="relative">
              <input
                id="currentPassword"
                name="currentPassword"
                type="password"
                placeholder="Required for password changes"
                value={form.currentPassword}
                onChange={handleChange}
                className="w-full pl-3 pr-10 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <Lock className="absolute right-3 top-2.5 h-4.5 w-4.5 text-muted-foreground" />
            </div>
          </div>

          {/* New Password */}
          <div>
            <label htmlFor="newPassword" className="block text-xs font-bold text-muted-foreground uppercase mb-1">
              New Password
            </label>
            <div className="relative">
              <input
                id="newPassword"
                name="newPassword"
                type="password"
                placeholder="At least 6 characters"
                value={form.newPassword}
                onChange={handleChange}
                className="w-full pl-3 pr-10 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <Lock className="absolute right-3 top-2.5 h-4.5 w-4.5 text-muted-foreground" />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-primary text-primary-foreground font-semibold text-xs uppercase tracking-wider rounded hover:bg-primary/95 transition-colors disabled:opacity-50 shadow"
            >
              {loading ? "Saving Changes..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </AccountLayout>
  );
}
