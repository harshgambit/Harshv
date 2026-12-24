"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setStatus("error");
      setFeedback("The contact form is not configured yet. Please try again later.");
      return;
    }

    const formData = new FormData(form);
    formData.set("access_key", accessKey);
    formData.set("subject", `Portfolio enquiry: ${String(formData.get("subject") ?? "").trim()}`);
    formData.set("from_name", "Harsh Vardhan Portfolio");

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || result.body?.message || "The email service rejected this enquiry. Please try again later.",
        );
      }

      form.reset();
      setStatus("success");
      setFeedback("Thanks for reaching out. Your message has been sent successfully.");
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again in a moment.",
      );
    }
  }

  return (
    <main className="flex min-h-screen flex-col justify-center px-4 pb-20 pt-32 sm:px-6 sm:pt-40 lg:px-24">
      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center text-[12vw] font-black uppercase tracking-tighter sm:text-[9vw] lg:text-[8vw]"
      >
        Let&apos;s <span className="text-zinc-800 outline-text">Move.</span>
      </motion.h1>

      <div className="mx-auto mt-10 w-full max-w-3xl sm:mt-14">
        <p className="mb-8 text-center font-mono text-xs uppercase tracking-[0.22em] text-zinc-500 sm:text-sm">
          Have a project in mind? Tell me about it.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">Your name</span>
              <input
                name="name"
                type="text"
                autoComplete="name"
                required
                minLength={2}
                maxLength={100}
                placeholder="Enter your name"
                className="w-full border border-white/15 bg-white/[0.03] px-4 py-4 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-[#7000ff]"
              />
            </label>

            <label className="block space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">Email address</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="you@example.com"
                className="w-full border border-white/15 bg-white/[0.03] px-4 py-4 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-[#7000ff]"
              />
            </label>
          </div>

          <label className="block space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">Subject</span>
            <input
              name="subject"
              type="text"
              required
              minLength={3}
              maxLength={150}
              placeholder="What would you like to discuss?"
              className="w-full border border-white/15 bg-white/[0.03] px-4 py-4 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-[#7000ff]"
            />
          </label>

          <label className="block space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">Message</span>
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={5000}
              rows={6}
              placeholder="Tell me a little about your idea..."
              className="w-full resize-y border border-white/15 bg-white/[0.03] px-4 py-4 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-[#7000ff]"
            />
          </label>

          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
            <p aria-live="polite" className={`text-sm ${status === "success" ? "text-emerald-400" : status === "error" ? "text-red-400" : "text-zinc-500"}`}>
              {feedback || "Your email address will only be used to reply to your enquiry."}
            </p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full border border-white/25 px-8 py-4 font-mono text-xs uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-[#7000ff] hover:bg-[#7000ff] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {status === "sending" ? "Sending..." : "Send Message ↗"}
            </button>
          </div>
        </form>

        <div className="mt-12 flex flex-wrap justify-center gap-x-7 gap-y-4 border-t border-white/10 pt-7 font-mono text-xs uppercase tracking-widest text-zinc-500 sm:gap-x-12 sm:text-sm">
          <a
            href="https://github.com/harshgambit"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Github ↗
          </a>
          <a href="/chess" className="transition-colors hover:text-white">
            Chess Profile
          </a>
        </div>
      </div>
    </main>
  );
}
