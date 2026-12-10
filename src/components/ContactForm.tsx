"use client";

import { emailHref } from "@/lib/site";

// No server yet: submitting opens the visitor's email app with the message filled in.
export default function ContactForm() {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Name: ${f.get("name")}\nCompany: ${f.get("company")}\nEmail: ${f.get("email")}\n\n${f.get("message")}`;
    window.open(`${emailHref}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(body)}`, "_self");
  }
  const field = "mt-1 w-full rounded-xl border border-line bg-bg px-4 py-3 outline-none focus:border-accent";
  return (
    <form onSubmit={onSubmit} className="card-lift grid gap-5 hover:translate-y-0">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="font-semibold">Name<input name="name" required autoComplete="name" className={field} /></label>
        <label className="font-semibold">Company<input name="company" autoComplete="organization" className={field} /></label>
      </div>
      <label className="font-semibold">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
      <label className="font-semibold">How can we help?<textarea name="message" required rows={5} className={field} /></label>
      <button type="submit" className="btn btn-primary w-full sm:w-auto">Send message</button>
    </form>
  );
}
