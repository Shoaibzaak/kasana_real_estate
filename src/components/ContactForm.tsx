"use client";
import { useState } from "react";
import { agency, waLink } from "@/data/site";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [link, setLink] = useState("");
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [
      "Assalam o Alaikum Kasana Real Estate,",
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      `Interest: ${f.get("interest")}`,
      `Message: ${f.get("message")}`,
    ].join("\n");
    const url = waLink(msg);
    setLink(url); setSent(true);
    window.open(url, "_blank", "noreferrer");
  }
  const input = "w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm";
  return (
    <form onSubmit={submit} className="rounded-2xl bg-white shadow-card p-6 space-y-4 border border-gold-500/20">
      <h3 className="text-xl font-extrabold text-ink">Send an Enquiry</h3>
      <p className="text-sm text-neutral-600">Fill this in and it opens WhatsApp with your message ready — just tap Send there.</p>
      <input name="name" required placeholder="Your name" className={input} />
      <input name="phone" required placeholder="Your phone / WhatsApp number" className={input} />
      <select name="interest" className={input} defaultValue="5 Marla plot in DHA Gujranwala">
        <option>5 Marla plot in DHA Gujranwala</option>
        <option>10 Marla plot in DHA Gujranwala</option>
        <option>1 Kanal plot in DHA Gujranwala</option>
        <option>Commercial plot in DHA Gujranwala</option>
        <option>I want to sell my plot</option>
        <option>Other question</option>
      </select>
      <textarea name="message" rows={4} placeholder="Your budget, preferred sector, any question…" className={input} />
      <button type="submit" className="w-full rounded-xl bg-gold-500 text-ink font-extrabold py-3 hover:bg-gold-400 transition">
        Send via WhatsApp
      </button>
      {sent && (
        <p className="text-sm text-neutral-600">
          WhatsApp should have opened. If not,{" "}
          <a href={link} target="_blank" rel="noreferrer" className="text-gold-700 font-bold underline">tap here to open it again</a>.
          You can also call <a href={agency.phoneHref} className="font-bold">{agency.phoneDisplay}</a>.
        </p>
      )}
    </form>
  );
}
