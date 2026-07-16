"use client";

import { useEffect, useState } from "react";
import AccountLayout from "@/components/layout/account-layout";
import { getUserAddresses, addUserAddress, deleteUserAddress } from "@/app/actions/addresses";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Home, MapPin, X } from "lucide-react";

export default function AddressesPage() {
  const { toast } = useToast();
  const [addresses, setAddresses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    company: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "United States",
    phone: "",
    isDefault: false,
  });

  const loadAddresses = async () => {
    setLoading(true);
    const data = await getUserAddresses();
    setAddresses(data);
    setLoading(false);
  };

  useEffect(() => {
    loadAddresses();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.firstName ||
      !form.lastName ||
      !form.addressLine1 ||
      !form.city ||
      !form.state ||
      !form.postalCode ||
      !form.phone
    ) {
      toast({
        title: "Validation Error",
        description: "Please fill out all required fields.",
        variant: "destructive",
      });
      return;
    }

    setSaving(true);
    const result = await addUserAddress(form);
    setSaving(false);

    if (result.error) {
      toast({
        title: "Error Saving",
        description: result.error,
        variant: "destructive",
      });
    } else if (result.success) {
      toast({
        title: "Address Saved",
        description: result.success,
        variant: "success",
      });
      setIsAddingNew(false);
      // Reset form
      setForm({
        firstName: "",
        lastName: "",
        company: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        postalCode: "",
        country: "United States",
        phone: "",
        isDefault: false,
      });
      loadAddresses();
    }
  };

  const handleDelete = async (id: string) => {
    const result = await deleteUserAddress(id);

    if (result.error) {
      toast({
        title: "Delete Failed",
        description: result.error,
        variant: "destructive",
      });
    } else if (result.success) {
      toast({
        title: "Deleted",
        description: result.success,
        variant: "success",
      });
      loadAddresses();
    }
  };

  return (
    <AccountLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center border-b border-border/45 pb-5">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-foreground">Address Book</h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Manage your default shipping and billing addresses.
            </p>
          </div>
          {!isAddingNew && (
            <button
              onClick={() => setIsAddingNew(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider rounded hover:bg-primary/95 transition-colors shadow-sm cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add Address
            </button>
          )}
        </div>

        {/* Form to Add Address */}
        {isAddingNew && (
          <form onSubmit={handleAddSubmit} className="bg-secondary/10 border border-border/60 p-6 rounded-lg space-y-4 animate-fade-in">
            <div className="flex justify-between items-center border-b border-border/60 pb-3 mb-2">
              <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">New Address</h3>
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
                <label className="text-[10px] font-bold text-muted-foreground uppercase mb-1 block">First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  required
                  value={form.firstName}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded text-sm bg-background focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase mb-1 block">Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  required
                  value={form.lastName}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded text-sm bg-background focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[10px] font-bold text-muted-foreground uppercase mb-1 block">Company (Optional)</label>
                <input
                  type="text"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded text-sm bg-background focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[10px] font-bold text-muted-foreground uppercase mb-1 block">Address Line 1 *</label>
                <input
                  type="text"
                  name="addressLine1"
                  required
                  value={form.addressLine1}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded text-sm bg-background focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[10px] font-bold text-muted-foreground uppercase mb-1 block">Address Line 2 (Optional)</label>
                <input
                  type="text"
                  name="addressLine2"
                  value={form.addressLine2}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded text-sm bg-background focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase mb-1 block">City *</label>
                <input
                  type="text"
                  name="city"
                  required
                  value={form.city}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded text-sm bg-background focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase mb-1 block">State *</label>
                <input
                  type="text"
                  name="state"
                  required
                  value={form.state}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded text-sm bg-background focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase mb-1 block">Postal Code *</label>
                <input
                  type="text"
                  name="postalCode"
                  required
                  value={form.postalCode}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded text-sm bg-background focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase mb-1 block">Country</label>
                <input
                  type="text"
                  name="country"
                  readOnly
                  value={form.country}
                  className="w-full px-3 py-1.5 border border-border rounded text-sm bg-secondary/30 text-muted-foreground cursor-not-allowed focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[10px] font-bold text-muted-foreground uppercase mb-1 block">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-border rounded text-sm bg-background focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2 flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="isDefault"
                  name="isDefault"
                  checked={form.isDefault}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-border text-accent focus:ring-accent"
                />
                <label htmlFor="isDefault" className="text-xs cursor-pointer select-none">
                  Set as default shipping address
                </label>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 bg-primary text-primary-foreground font-semibold text-xs uppercase tracking-wider rounded hover:bg-primary/95 transition-colors disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Address"}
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

        {/* Saved Addresses Display */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            {[1, 2].map((i) => (
              <div key={i} className="animate-pulse bg-secondary/10 border border-border/40 rounded-lg p-5 h-44" />
            ))}
          </div>
        ) : addresses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className={`bg-card border rounded-lg p-5 shadow-sm flex flex-col justify-between relative ${
                  addr.isDefault ? "border-accent ring-[0.5px] ring-accent" : "border-border/40"
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] uppercase tracking-widest bg-secondary px-2 py-0.5 rounded font-bold text-foreground">
                      {addr.isDefault ? "Default Address" : "Address"}
                    </span>
                    <button
                      onClick={() => handleDelete(addr.id)}
                      className="text-rose-600 hover:text-rose-700 transition-colors p-1"
                      title="Delete Address"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="text-sm font-semibold">
                    {addr.firstName} {addr.lastName}
                  </p>
                  {addr.company && <p className="text-xs text-muted-foreground">{addr.company}</p>}
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {addr.addressLine1}
                    {addr.addressLine2 && `, ${addr.addressLine2}`}
                    <br />
                    {addr.city}, {addr.state} {addr.postalCode}
                    <br />
                    {addr.country}
                  </p>
                </div>

                <div className="border-t border-border/40 pt-3 mt-4 text-[10px] text-muted-foreground flex gap-1 items-center">
                  <Home className="h-3 w-3 text-accent" />
                  <span>Phone: {addr.phone}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-secondary/10 border border-border/30 rounded-lg max-w-md mx-auto space-y-3">
            <MapPin className="h-8 w-8 text-muted-foreground mx-auto" />
            <h3 className="font-semibold text-sm">No saved addresses</h3>
            <p className="text-xs text-muted-foreground max-w-xs mx-auto leading-relaxed">
              Add addresses to your account to facilitate quicker checkout times.
            </p>
          </div>
        )}
      </div>
    </AccountLayout>
  );
}
