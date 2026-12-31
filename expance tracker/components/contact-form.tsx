"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div role="status" aria-live="polite" className="rounded-2xl bg-emerald-50 p-5 text-sm text-emerald-800">
        <div className="flex items-center gap-2 font-semibold"><CheckCircle2 className="h-5 w-5" /> Message received</div>
        <p className="mt-2 leading-6">This preview doesn’t have a support inbox connected, so your message wasn’t sent. Thanks for trying the form.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block text-xs font-semibold text-slate-700">Your name
        <input required name="name" autoComplete="name" className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-sm font-normal outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100" />
      </label>
      <label className="block text-xs font-semibold text-slate-700">Email address
        <input required name="email" type="email" autoComplete="email" className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-sm font-normal outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100" />
      </label>
      <label className="block text-xs font-semibold text-slate-700">How can we help?
        <textarea required name="message" rows={4} className="mt-2 w-full resize-y rounded-xl border border-slate-200 p-4 text-sm font-normal outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100" />
      </label>
      <Button type="submit" variant="violet">Send message <Send className="h-4 w-4" /></Button>
    </form>
  );
}
