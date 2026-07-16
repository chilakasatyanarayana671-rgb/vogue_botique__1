"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MainLayout from "@/components/layout/main-layout";
import { useCart } from "@/hooks/use-cart";
import { createCheckoutSession, simulatePaymentSuccess } from "@/app/actions/checkout";
import { ArrowLeft, CreditCard, Lock, ShieldCheck, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useSession } from "next-auth/react";

export default function CheckoutPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { data: session } = useSession();
  const { items, coupon, getTotals, clearCart } = useCart();

  const { subtotal, discount, shipping, tax, total } = getTotals();

  // Address State
  const [shippingForm, setShippingForm] = useState({
    firstName: session?.user?.name?.split(" ")[0] || "",
    lastName: session?.user?.name?.split(" ")[1] || "",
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

  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  
  const [billingForm, setBillingForm] = useState({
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

  const [paymentMethod, setPaymentMethod] = useState<"CARD" | "COD">("CARD");
  const [loading, setLoading] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvc: "",
  });

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setShippingForm({ ...shippingForm, [e.target.name]: e.target.value });
  };

  const handleBillingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setBillingForm({ ...billingForm, [e.target.name]: e.target.value });
  };

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardDetails({ ...cardDetails, [e.target.name]: e.target.value });
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    // Validate simple required fields
    if (
      !shippingForm.firstName ||
      !shippingForm.lastName ||
      !shippingForm.addressLine1 ||
      !shippingForm.city ||
      !shippingForm.state ||
      !shippingForm.postalCode ||
      !shippingForm.phone
    ) {
      toast({
        title: "Validation Error",
        description: "Please complete all shipping address fields.",
        variant: "destructive",
      });
      return;
    }

    const billingAddress = billingSameAsShipping ? shippingForm : billingForm;

    if (
      !billingAddress.firstName ||
      !billingAddress.lastName ||
      !billingAddress.addressLine1 ||
      !billingAddress.city ||
      !billingAddress.state ||
      !billingAddress.postalCode ||
      !billingAddress.phone
    ) {
      toast({
        title: "Validation Error",
        description: "Please complete all billing address fields.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    const payload = {
      cartItems: items.map((i) => ({ variantId: i.variantId, quantity: i.quantity })),
      couponCode: coupon ? coupon.code : null,
      shippingAddress: shippingForm,
      billingAddress,
    };

    const response = await createCheckoutSession(payload);

    if (response.error) {
      setLoading(false);
      toast({
        title: "Checkout Failed",
        description: response.error,
        variant: "destructive",
      });
      return;
    }

    if (response.success && response.orderId && response.orderNumber) {
      if (response.isMockMode || paymentMethod === "COD") {
        // Mock success flow: simulate payment confirmation immediately
        const simulateResult = await simulatePaymentSuccess(response.orderId);

        if (simulateResult.error) {
          setLoading(false);
          toast({
            title: "Checkout Error",
            description: simulateResult.error,
            variant: "destructive",
          });
          return;
        }

        clearCart();
        setLoading(false);
        router.push(`/checkout/success?orderNumber=${response.orderNumber}&orderId=${response.orderId}&paymentMethod=${paymentMethod}`);
      } else {
        // Real stripe: complete loading, show notification to check logs
        toast({
          title: "Payment Requested",
          description: "Stripe client secret created. Run Stripe local webhook CLI to complete.",
          variant: "success",
        });
        clearCart();
        setLoading(false);
        router.push(`/checkout/success?orderNumber=${response.orderNumber}&orderId=${response.orderId}&paymentMethod=${paymentMethod}`);
      }
    }
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
        {/* Header */}
        <div className="border-b border-border/60 pb-5 mb-8 flex justify-between items-center">
          <div>
            <h1 className="font-serif text-3xl font-bold text-foreground">Secure Checkout</h1>
            <p className="text-sm text-muted-foreground mt-1 font-light flex items-center gap-1">
              <Lock className="h-3.5 w-3.5 text-emerald-600" />
              Your transaction is encrypted and secure.
            </p>
          </div>
          <Link href="/cart" className="text-xs font-semibold hover:underline flex items-center gap-1.5 text-primary">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Bag
          </Link>
        </div>

        {items.length > 0 ? (
          <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            {/* Address Forms (Left 2 cols) */}
            <div className="lg:col-span-2 space-y-8">
              {/* Shipping Form */}
              <div className="bg-card border border-border/40 rounded-lg p-6 shadow-sm space-y-4">
                <h2 className="text-base font-bold tracking-wider uppercase border-b border-border pb-3">
                  1. Shipping Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-muted-foreground mb-1 block">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={shippingForm.firstName}
                      onChange={handleShippingChange}
                      className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground mb-1 block">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={shippingForm.lastName}
                      onChange={handleShippingChange}
                      className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold text-muted-foreground mb-1 block">Company (Optional)</label>
                    <input
                      type="text"
                      name="company"
                      value={shippingForm.company}
                      onChange={handleShippingChange}
                      className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold text-muted-foreground mb-1 block">Address Line 1 *</label>
                    <input
                      type="text"
                      name="addressLine1"
                      placeholder="Street address, P.O. box"
                      required
                      value={shippingForm.addressLine1}
                      onChange={handleShippingChange}
                      className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold text-muted-foreground mb-1 block">Address Line 2 (Optional)</label>
                    <input
                      type="text"
                      name="addressLine2"
                      placeholder="Apartment, suite, unit, building"
                      value={shippingForm.addressLine2}
                      onChange={handleShippingChange}
                      className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground mb-1 block">City *</label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={shippingForm.city}
                      onChange={handleShippingChange}
                      className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground mb-1 block">State / Region *</label>
                    <input
                      type="text"
                      name="state"
                      placeholder="e.g. NY"
                      required
                      value={shippingForm.state}
                      onChange={handleShippingChange}
                      className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground mb-1 block">Postal Code *</label>
                    <input
                      type="text"
                      name="postalCode"
                      required
                      value={shippingForm.postalCode}
                      onChange={handleShippingChange}
                      className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground mb-1 block">Country *</label>
                    <select
                      name="country"
                      required
                      value={shippingForm.country}
                      onChange={handleShippingChange}
                      className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                    >
                      <option value="United States">United States</option>
                      <option value="India">India</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Canada">Canada</option>
                      <option value="Australia">Australia</option>
                      <option value="Germany">Germany</option>
                      <option value="France">France</option>
                      <option value="Japan">Japan</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold text-muted-foreground mb-1 block">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="e.g. +15550199"
                      required
                      value={shippingForm.phone}
                      onChange={handleShippingChange}
                      className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>
                </div>
              </div>

              {/* Billing Address Option */}
              <div className="bg-card border border-border/40 rounded-lg p-6 shadow-sm space-y-4">
                <h2 className="text-base font-bold tracking-wider uppercase border-b border-border pb-3">
                  2. Billing Address
                </h2>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="billingSame"
                    checked={billingSameAsShipping}
                    onChange={(e) => setBillingSameAsShipping(e.target.checked)}
                    className="h-4 w-4 rounded border-border text-accent focus:ring-accent"
                  />
                  <label htmlFor="billingSame" className="text-sm cursor-pointer select-none">
                    Same as shipping address
                  </label>
                </div>

                {!billingSameAsShipping && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border/40 animate-fade-in">
                    <div>
                      <label className="text-xs font-bold text-muted-foreground mb-1 block">First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={billingForm.firstName}
                        onChange={handleBillingChange}
                        className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-muted-foreground mb-1 block">Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={billingForm.lastName}
                        onChange={handleBillingChange}
                        className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-xs font-bold text-muted-foreground mb-1 block">Address Line 1 *</label>
                      <input
                        type="text"
                        name="addressLine1"
                        required
                        value={billingForm.addressLine1}
                        onChange={handleBillingChange}
                        className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-muted-foreground mb-1 block">City *</label>
                      <input
                        type="text"
                        name="city"
                        required
                        value={billingForm.city}
                        onChange={handleBillingChange}
                        className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-muted-foreground mb-1 block">State *</label>
                      <input
                        type="text"
                        name="state"
                        required
                        value={billingForm.state}
                        onChange={handleBillingChange}
                        className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-muted-foreground mb-1 block">Postal Code *</label>
                      <input
                        type="text"
                        name="postalCode"
                        required
                        value={billingForm.postalCode}
                        onChange={handleBillingChange}
                        className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-muted-foreground mb-1 block">Country *</label>
                      <select
                        name="country"
                        required
                        value={billingForm.country}
                        onChange={handleBillingChange}
                        className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                      >
                        <option value="United States">United States</option>
                        <option value="India">India</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Canada">Canada</option>
                        <option value="Australia">Australia</option>
                        <option value="Germany">Germany</option>
                        <option value="France">France</option>
                        <option value="Japan">Japan</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-muted-foreground mb-1 block">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={billingForm.phone}
                        onChange={handleBillingChange}
                        className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Payment Section */}
              <div className="bg-card border border-border/40 rounded-lg p-6 shadow-sm space-y-4">
                <h2 className="text-base font-bold tracking-wider uppercase border-b border-border pb-3 flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-accent" />
                  3. Payment Information
                </h2>

                <div className="space-y-4">
                  {/* Payment Method Selector Tabs */}
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("CARD")}
                      className={`flex-1 py-3 px-4 rounded border text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${
                        paymentMethod === "CARD"
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:bg-secondary/40 text-foreground"
                      }`}
                    >
                      <CreditCard className="h-4 w-4" />
                      Credit Card
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("COD")}
                      className={`flex-1 py-3 px-4 rounded border text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${
                        paymentMethod === "COD"
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:bg-secondary/40 text-foreground"
                      }`}
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>
                      Cash on Delivery
                    </button>
                  </div>

                  {paymentMethod === "COD" ? (
                    <div className="bg-secondary/15 p-4 border border-border/40 rounded text-xs leading-relaxed space-y-1">
                      <p className="font-bold text-foreground">Cash on Delivery Details:</p>
                      <p className="text-muted-foreground font-light">
                        Pay for your garments in cash when the package arrives at your shipping address. Our carrier will collect the grand total. Please prepare exact change if possible.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="bg-secondary/20 p-4 border border-border/30 rounded text-xs leading-relaxed space-y-1">
                        <p className="font-semibold flex items-center gap-1 text-accent">
                          <ShieldCheck className="h-4.5 w-4.5" />
                          Development Mode Active:
                        </p>
                        <p className="opacity-90">
                          The system is currently running in a simulated developer context. You can complete this transaction using mock card inputs. Clicking "Place Order" will simulate a successful Stripe payment.
                        </p>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-muted-foreground mb-1 block">Card Number</label>
                        <div className="relative">
                          <input
                            type="text"
                            name="number"
                            placeholder="4242 4242 4242 4242"
                            maxLength={19}
                            value={cardDetails.number}
                            onChange={handleCardChange}
                            className="w-full pl-3 pr-10 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                          />
                          <CreditCard className="absolute right-3 top-2.5 h-4.5 w-4.5 text-muted-foreground" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-bold text-muted-foreground mb-1 block">Expiry Date</label>
                          <input
                            type="text"
                            name="expiry"
                            placeholder="MM/YY"
                            maxLength={5}
                            value={cardDetails.expiry}
                            onChange={handleCardChange}
                            className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-muted-foreground mb-1 block">CVC</label>
                          <input
                            type="text"
                            name="cvc"
                            placeholder="123"
                            maxLength={3}
                            value={cardDetails.cvc}
                            onChange={handleCardChange}
                            className="w-full px-3 py-2 border border-border rounded text-sm bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                          />
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Order Review panel (Right 1 col) */}
            <div className="bg-card border border-border/40 rounded-lg p-6 shadow-sm space-y-6">
              <h3 className="text-sm font-bold tracking-wider uppercase border-b border-border pb-3">
                Order Review
              </h3>

              {/* Items List */}
              <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3 text-xs">
                    <img src={item.image} alt={item.name} className="h-14 w-11 object-cover rounded bg-secondary" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground truncate">{item.name}</h4>
                      <p className="text-[10px] text-muted-foreground mt-0.5">
                        Qty: {item.quantity} | Size: {item.size}
                      </p>
                      <span className="font-bold text-foreground block mt-1">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pricing details */}
              <div className="border-t border-border pt-4 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-semibold">
                    {shipping === 0 ? <span className="text-emerald-600">Free</span> : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Estimated Tax (8.25%)</span>
                  <span className="font-semibold">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between border-t border-border pt-3.5 text-sm font-bold">
                  <span>Grand Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              {/* Place Order CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-primary text-primary-foreground font-semibold text-xs uppercase tracking-widest rounded-md hover:bg-primary/95 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md flex items-center justify-center gap-1.5"
              >
                {loading ? "Processing..." : "Place Order"}
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center py-20 bg-secondary/10 border border-border/30 rounded-lg space-y-4 max-w-lg mx-auto">
            <ShoppingBag className="h-8 w-8 text-muted-foreground mx-auto" />
            <p className="text-sm text-muted-foreground">
              You must have items in your shopping cart to checkout.
            </p>
            <Link
              href="/shop"
              className="inline-block px-5 py-2 bg-primary text-primary-foreground font-semibold text-xs uppercase tracking-wider rounded hover:bg-primary/95 transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
