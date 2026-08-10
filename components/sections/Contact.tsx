"use client";

import { useMemo, useState } from "react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const canSend = useMemo(() => {
    return name.trim().length >= 2 && validateEmail(email) && message.trim().length >= 10;
  }, [name, email, message]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSend) {
      setError("Please enter a valid name, email, and message (min 10 chars).");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setError(null);

    await new Promise((r) => setTimeout(r, 900));

    setStatus("sent");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <Section id="contact">
      <Container className="px-0">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">
          Contact <span className="text-indigo-600 dark:text-indigo-400">With Us</span>
        </h1>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Info card */}
          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-gray-400 
                             p-6 backdrop-blur 
                            transition hover:border-indigo-400/50">
              <div className="text-sm font-semibold tracking-wide">
                Let’s build something
              </div>
              <h3 className="mt-2 text-2xl font-black tracking-tight">
                Full-stack collaboration
              </h3>
              <p className="mt-3 text-sm leading-relaxed ">
                I can help with UI architecture, performance tuning, and building full-stack features.
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-2xl" />
                  <div>
                    <div className="text-sm font-semibold">Email</div>
                    <div className="text-sm text-gray-600 ">aadilkhan53792@gmail.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-2xl" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Location</div>
                    <div className="text-sm text-gray-600">Vadodara</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-gray-400 
                         bg-gray-50 dark:bg-white/5 p-6 backdrop-blur 
                         transition hover:border-emerald-400/50"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold">Name</span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-gray-500 
                                px-4 py-2 text-sm 
                               placeholder:text-gray-500 dark:placeholder:text-gray-500 
                               outline-none focus:border-indigo-500"
                    placeholder="Your name"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-semibold ">Email</span>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-gray-500 
                                px-4 py-2 text-sm 
                               text-gray-900  placeholder:text-gray-400 dark:placeholder:text-gray-500
                               outline-none focus:border-indigo-400/50"
                    placeholder="you@email.com"
                  />
                </label>
              </div>

              <label className="block mt-4">
                <span className="text-sm font-semibold">Message</span>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  className="mt-2 w-full resize-none rounded-xl border border-gray-500
                             px-4 py-2 text-sm 
                             text-gray-900  placeholder:text-gray-400 dark:placeholder:text-gray-500
                             outline-none focus:border-emerald-400/50"
                  placeholder="Tell me about your project (min 10 characters)."
                />
              </label>

              {error && (
                <div className="mt-4 rounded-xl border border-red-400/20 bg-red-50 dark:bg-red-400/10 px-4 py-3 text-sm font-semibold text-red-600 dark:text-red-200">
                  {error}
                </div>
              )}

              {status === "sent" && (
                <div className="mt-4 rounded-xl border border-emerald-400/20 bg-emerald-50 dark:bg-emerald-400/10 px-4 py-3 text-sm font-semibold text-emerald-600 dark:text-emerald-200">
                  Message saved locally (demo). Backend will be added next.
                </div>
              )}

              <div className="mt-6 flex items-center justify-between gap-4">
                <button
                  type="submit"
                  className={
                    "rounded-xl border px-5 py-2.5 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-indigo-300 dark:focus:ring-white/20 " +
                    (canSend && status !== "sending"
                      ? "border-indigo-500 bg-indigo-600  hover:bg-indigo-500"
                      : "cursor-not-allowed border-gray-300 dark:border-gray-500")
                  }
                >
                  {status === "sending" ? "Sending..." : "Send message"}
                </button>

              
              </div>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}
