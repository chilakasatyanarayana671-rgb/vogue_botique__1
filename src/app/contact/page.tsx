"use client";

import { useState } from "react";
import MainLayout from "@/components/layout/main-layout";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Send, HelpCircle } from "lucide-react";

export default function ContactPage() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm({ name: "", email: "", subject: "", message: "" });
      toast({
        title: "Message Sent",
        description: "Thank you for contacting Vogue customer support. We will get back to you within 24 hours.",
        variant: "success",
      });
    }, 800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-grow">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
          <span className="text-xs uppercase tracking-widest text-accent font-bold">Contact Support</span>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground">Get in Touch</h1>
          <p className="text-sm text-muted-foreground font-light leading-relaxed">
            Have questions about ordering, sizing, delivery, or custom collections? Our team is here to assist.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Support Info */}
          <div className="space-y-8 bg-secondary/15 border border-border/30 rounded-lg p-8">
            <h3 className="font-serif text-lg font-bold border-b border-border pb-3 uppercase tracking-wide">
              Boutique Channels
            </h3>
            
            <div className="space-y-6 text-sm">
              <div className="flex gap-4">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-foreground">Flagship Store</h4>
                  <p className="text-muted-foreground mt-1 leading-relaxed">
                    42 Soho Square
                    <br />
                    New York, NY 10012
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-foreground">Email Support</h4>
                  <p className="text-muted-foreground mt-1">support@vogueboutique.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-foreground">Bespoke Concierge</h4>
                  <p className="text-muted-foreground mt-1">+1 (800) 555-VOGUE</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Mon - Fri: 9AM - 6PM EST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-card border border-border/40 p-8 rounded-lg shadow-sm space-y-6">
            <h3 className="font-serif text-lg font-bold border-b border-border pb-3 uppercase tracking-wide">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-muted-foreground uppercase mb-1 block">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-border rounded bg-background focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-muted-foreground uppercase mb-1 block">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-border rounded bg-background focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-muted-foreground uppercase mb-1 block">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-border rounded bg-background focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] text-muted-foreground uppercase mb-1 block">Message *</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-border rounded bg-background focus:outline-none resize-y"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={sending}
                  className="px-6 py-3 bg-primary text-primary-foreground font-semibold text-xs uppercase tracking-wider rounded-md hover:bg-primary/95 transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5 shadow"
                >
                  <Send className="h-3.5 w-3.5" />
                  {sending ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
