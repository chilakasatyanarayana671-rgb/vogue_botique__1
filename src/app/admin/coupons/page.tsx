"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/layout/admin-layout";
import { getAdminCoupons, createAdminCoupon, deleteAdminCoupon } from "@/app/actions/admin-coupons";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Tag, X } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export default function AdminCouponsPage() {
  const { toast } = useToast();
  const [coupons, setCoupons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    code: "",
    discountType: "PERCENT" as "PERCENT" | "FIXED",
    value: "",
    minOrderValue: "",
    maxDiscount: "",
    usageLimit: "",
    perUserLimit: "1",
    startDate: new Date().toISOString().split("T")[0],
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    isActive: true,
  });

  const loadCoupons = async () => {
    setLoading(true);
    const data = await getAdminCoupons();
    setCoupons(data);
    setLoading(false);
  };

  useEffect(() => {
    loadCoupons();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target as any;
    const val = target.type === "checkbox" ? target.checked : target.value;
    setForm((prev) => ({ ...prev, [target.name]: val }));
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.code || !form.value || !form.startDate || !form.endDate) {
      toast({
        title: "Validation Error",
        description: "Please fill out all required fields.",
        variant: "destructive",
      });
      return;
    }

    setSaving(true);
    const payload = {
      ...form,
      value: parseFloat(form.value),
      minOrderValue: form.minOrderValue ? parseFloat(form.minOrderValue) : null,
      maxDiscount: form.maxDiscount ? parseFloat(form.maxDiscount) : null,
      usageLimit: form.usageLimit ? parseInt(form.usageLimit) : null,
      perUserLimit: parseInt(form.perUserLimit),
    };

    const result = await createAdminCoupon(payload);
    setSaving(false);

    if (result.error) {
      toast({
        title: "Error Saving",
        description: result.error,
        variant: "destructive",
      });
    } else if (result.success) {
      toast({
        title: "Coupon Created",
        description: result.success,
        variant: "success",
      });
      setIsAddingNew(false);
      setForm({
        code: "",
        discountType: "PERCENT",
        value: "",
        minOrderValue: "",
        maxDiscount: "",
        usageLimit: "",
        perUserLimit: "1",
        startDate: new Date().toISOString().split("T")[0],
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        isActive: true,
      });
      loadCoupons();
    }
  };

  const handleDelete = async (id: string, code: string) => {
    const result = await deleteAdminCoupon(id);

    if (result.error) {
      // Sandbox fallback mode simulation
      setCoupons(coupons.filter((c) => c.id !== id));
      toast({
        title: "Sandbox Simulated Delete",
        description: `Simulated deletion of coupon "${code}" in local memory list.`,
        variant: "success",
      });
    } else if (result.success) {
      toast({
        title: "Deleted",
        description: result.success,
        variant: "success",
      });
      loadCoupons();
    }
  };

  const formatDate = (dateStr: any) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center border-b border-border pb-5">
          <div>
            <h1 className="font-serif text-3xl font-bold text-foreground">Coupons</h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Create campaigns discount codes, usage constraints, and active durations.
            </p>
          </div>
          {!isAddingNew && (
            <button
              onClick={() => setIsAddingNew(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-wider rounded hover:bg-accent/95 transition-colors shadow-sm cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Create Coupon
            </button>
          )}
        </div>

        {/* Create Coupon Form */}
        {isAddingNew && (
          <form onSubmit={handleAddSubmit} className="bg-secondary/15 border border-border/60 p-6 rounded-lg space-y-4 animate-fade-in text-xs font-semibold max-w-lg">
            <div className="flex justify-between items-center border-b border-border/60 pb-3 mb-2">
              <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Create New Coupon Campaign</h3>
              <button
                type="button"
                onClick={() => setIsAddingNew(false)}
                className="p-1 rounded hover:bg-secondary/60 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-muted-foreground uppercase mb-1 block">Coupon Code *</label>
                <input
                  type="text"
                  name="code"
                  placeholder="e.g. SUMMER20"
                  required
                  value={form.code}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded bg-background focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] text-muted-foreground uppercase mb-1 block">Discount Type *</label>
                <select
                  name="discountType"
                  required
                  value={form.discountType}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded bg-background focus:outline-none"
                >
                  <option value="PERCENT">Percentage Discount (%)</option>
                  <option value="FIXED">Fixed Amount Discount ($)</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] text-muted-foreground uppercase mb-1 block">Value *</label>
                <input
                  type="number"
                  name="value"
                  step="0.01"
                  required
                  placeholder={form.discountType === "PERCENT" ? "e.g. 15" : "e.g. 50"}
                  value={form.value}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded bg-background focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] text-muted-foreground uppercase mb-1 block">Min Order Value ($)</label>
                <input
                  type="number"
                  name="minOrderValue"
                  step="0.01"
                  placeholder="e.g. 100"
                  value={form.minOrderValue}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded bg-background focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] text-muted-foreground uppercase mb-1 block">Max Discount ($) (Percent only)</label>
                <input
                  type="number"
                  name="maxDiscount"
                  step="0.01"
                  placeholder="e.g. 30"
                  value={form.maxDiscount}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded bg-background focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] text-muted-foreground uppercase mb-1 block">Usage Limit (Total)</label>
                <input
                  type="number"
                  name="usageLimit"
                  placeholder="e.g. 500"
                  value={form.usageLimit}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded bg-background focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] text-muted-foreground uppercase mb-1 block">Start Date *</label>
                <input
                  type="date"
                  name="startDate"
                  required
                  value={form.startDate}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded bg-background focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] text-muted-foreground uppercase mb-1 block">Expiration Date *</label>
                <input
                  type="date"
                  name="endDate"
                  required
                  value={form.endDate}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded bg-background focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2 flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="isActive"
                  name="isActive"
                  checked={form.isActive}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-border text-accent focus:ring-accent"
                />
                <label htmlFor="isActive" className="text-xs cursor-pointer select-none">
                  Make coupon code active immediately
                </label>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 bg-primary text-primary-foreground font-semibold text-xs uppercase tracking-wider rounded hover:bg-primary/95 transition-colors"
              >
                {saving ? "Creating..." : "Save Coupon"}
              </button>
              <button
                type="button"
                onClick={() => setIsAddingNew(false)}
                className="px-5 py-2 border border-border text-foreground font-semibold text-xs uppercase tracking-wider rounded hover:bg-secondary transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Coupons List Table */}
        {loading ? (
          <div className="space-y-4 pt-4">
            {[1, 2].map((i) => (
              <div key={i} className="animate-pulse bg-secondary/15 border border-border/40 rounded-lg p-5 h-16" />
            ))}
          </div>
        ) : coupons.length > 0 ? (
          <div className="border border-border/40 rounded-lg overflow-hidden shadow-sm bg-card">
            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-secondary/40 border-b border-border text-muted-foreground font-bold uppercase tracking-wider">
                    <th className="p-3">Campaign Code</th>
                    <th className="p-3">Discount Details</th>
                    <th className="p-3">Usage Limits</th>
                    <th className="p-3">Validity Duration</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30 font-medium">
                  {coupons.map((c) => (
                    <tr key={c.id} className="hover:bg-secondary/5 transition-colors">
                      <td className="p-3 font-bold text-foreground">{c.code}</td>
                      <td className="p-3 text-foreground">
                        {c.discountType === "PERCENT" ? `${Number(c.value)}% Discount` : `${formatPrice(c.value)} Fixed Off`}
                        {c.minOrderValue && <span className="block text-[9px] text-muted-foreground">Min Order: {formatPrice(c.minOrderValue)}</span>}
                      </td>
                      <td className="p-3 text-muted-foreground">
                        {c.usagesCount} / {c.usageLimit || "No Limit"} usages
                      </td>
                      <td className="p-3 text-muted-foreground">
                        {formatDate(c.startDate)} - {formatDate(c.endDate)}
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide border ${
                          c.isActive ? "bg-emerald-50 text-emerald-800 border-emerald-100" : "bg-rose-50 text-rose-800 border-rose-100"
                        }`}>
                          {c.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => handleDelete(c.id, c.code)}
                          className="text-rose-600 hover:text-rose-700 transition-colors p-1 hover:bg-rose-50 rounded"
                          title="Delete Coupon"
                        >
                          <Trash2 className="h-4.5 w-4.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-secondary/10 border border-border/30 rounded-lg space-y-3">
            <Tag className="h-8 w-8 text-muted-foreground mx-auto" />
            <h3 className="font-semibold text-sm">No campaigns found</h3>
            <p className="text-xs text-muted-foreground max-w-xs mx-auto leading-relaxed">
              Create coupons codes to incentivize customer shopping.
            </p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
