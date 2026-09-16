"use client";

import { useMemo, useState } from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaPaperPlane,
  FaCheck,
  FaCopy,
} from "react-icons/fa";

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

type SendMethod = "whatsapp" | "gmail";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [sendMethod, setSendMethod] = useState<SendMethod | null>(null);

  const canSend = useMemo(() => {
    return (
      name.trim().length >= 2 &&
      validateEmail(email) &&
      message.trim().length >= 10
    );
  }, [name, email, message]);

  function copyEmail() {
    navigator.clipboard.writeText("aadilkhan53792@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function validateForm() {
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      setStatus("error");
      return false;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      setStatus("error");
      return false;
    }

    if (message.trim().length < 10) {
      setError("Message must contain at least 10 characters.");
      setStatus("error");
      return false;
    }

    return true;
  }

  function buildMessage() {
    return `Hello Aadil,

I would like to connect with you regarding a project.

Name: ${name.trim()}
Email: ${email.trim()}

Message:
${message.trim()}

Thank you.`;
  }

  async function handleSend(method: SendMethod) {
    setSendMethod(method);

    if (!validateForm()) {
      setSendMethod(null);
      return;
    }

    setStatus("sending");
    setError(null);

    try {
      const contactMessage = buildMessage();
      await new Promise((resolve) => setTimeout(resolve, 200));

      if (method === "whatsapp") {
        const whatsappNumber = "919313053792";
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          contactMessage
        )}`;
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      }

      if (method === "gmail") {
        const subject = `Portfolio Contact from ${name.trim()}`;
        const gmailLink = `mailto:aadilkhan53792@gmail.com?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(contactMessage)}`;
        window.location.href = gmailLink;
      }

      setStatus("sent");
    } catch (err) {
      console.error("Contact send error:", err);
      setError("Something went wrong. Please try again.");
      setStatus("error");
    } finally {
      setSendMethod(null);
    }
  }

  return (
    <Section id="contact" className="relative py-16 sm:py-20 lg:py-24">
      {/* Background Glows */}
      <div className="pointer-events-none absolute -left-28 bottom-10 h-64 w-64 sm:-left-36 sm:h-80 sm:w-80 rounded-full bg-indigo-500/10 blur-[100px] sm:blur-[130px] dark:bg-indigo-600/10" />
      <div className="pointer-events-none absolute -right-28 bottom-10 h-64 w-64 sm:-right-36 sm:h-80 sm:w-80 rounded-full bg-cyan-400/10 blur-[100px] sm:blur-[130px] dark:bg-cyan-500/10" />

      <Container className="px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-10 sm:mb-12 text-center">
          <span className="inline-block rounded-full border border-indigo-400 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
            GET IN TOUCH // CONTACT
          </span>

          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
            Let&apos;s Build{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 dark:from-indigo-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Something Great
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Have a project in mind, an opportunity, or a question? Send a message directly via WhatsApp or Email.
          </p>
        </div>

        {/* Main Grid: stacked on mobile/tablet, 2-col vs 3-col on laptop */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Contact Information Card */}
          <div className="lg:col-span-2">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90  p-5 shadow-sm backdrop-blur-xl dark:border-slate-800/90 sm:p-7">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider">
                  Connect Directly
                </span>

                <h3 className="mt-2 text-lg sm:text-2xl font-black tracking-tight">
                  Let&apos;s talk about your next project
                </h3>

                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed">
                  Available for freelance work, full-time engineering roles, and open-source collaborations.
                </p>

                <div className="mt-6 space-y-3 sm:space-y-3.5">
                  {/* Email Card with Copy button */}
                  <div className="group flex items-center justify-between rounded-2xl bg-indigo-500/10 p-2 rounded-md">
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                        <FaEnvelope className="text-sm sm:text-base" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider ">
                          Email
                        </p>
                        <p className="truncate text-xs  sm:text-sm">
                          aadilkhan53792@gmail.com
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={copyEmail}
                      title="Copy Email"
                      className="bg-indigo-900 p-2 rounded-md hover:bg-indigo-800 text-white"
                    >
                      {copied ? <FaCheck className="text-emerald-500 text-xs" /> : <FaCopy className="text-xs" />}
                    </button>
                  </div>

                  {/* Location Card */}
                  <div className="flex items-center gap-2.5 sm:gap-3 rounded-2xl bg-indigo-500/10 p-2 rounded-mds">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                      <FaMapMarkerAlt className="text-sm sm:text-base" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider">
                        Location
                      </p>
                      <p className="text-xs font-semibold sm:text-sm">
                        Vadodara, Gujarat, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Badge */}
              {/* <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 sm:px-4 sm:py-2.5 dark:border-indigo-500/30 dark:bg-indigo-500/10">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-500 dark:bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-600 dark:bg-cyan-400" />
                </span>
                <span className="text-[11px] sm:text-xs font-bold">
                  Ready for Immediate Onboarding
                </span>
              </div> */}
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-3">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="relative rounded-3xl border border-slate-200/90  p-5 shadow-sm backdrop-blur-xl dark:border-slate-800/90 sm:p-7"
            >
              <div className="mb-5">
                <h3 className="text-lg sm:text-2xl font-bold tracking-tight">
                  Send a Message
                </h3>
                <p className="mt-1 text-xs sm:text-sm ">
                  Fill in your details below and choose WhatsApp or Gmail to send.
                </p>
              </div>

              {/* Name & Email inputs */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Your Name
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setError(null);
                      setStatus("idle");
                    }}
                    placeholder="Alex Smith"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-base sm:text-sm  placeholder-slate-400 outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:placeholder-slate-500 dark:focus:border-cyan-400"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Your Email
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError(null);
                      setStatus("idle");
                    }}
                    placeholder="alex@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-base sm:text-sm  placeholder-slate-400 outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:placeholder-slate-500 dark:focus:border-cyan-400"
                  />
                </label>
              </div>

              {/* Message */}
              <label className="mt-4 block">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Project Details
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {message.length}/500
                  </span>
                </div>
                <textarea
                  value={message}
                  maxLength={500}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setError(null);
                    setStatus("idle");
                  }}
                  rows={4}
                  placeholder="Tell me about your project scope, timeline, and goals..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-slate-200  px-3.5 py-2.5 text-base sm:text-sm  placeholder-slate-400 outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:placeholder-slate-500 dark:focus:border-cyan-400"
                />
              </label>

              {/* Error Alert */}
              {error && (
                <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                  {error}
                </div>
              )}

              {/* Success Alert */}
              {status === "sent" && (
                <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                  Message prepared! Selected application is opening...
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={!canSend || status === "sending"}
                  onClick={() => handleSend("whatsapp")}
                  className="flex items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-100 px-5 py-3 text-xs font-bold text-emerald-700 transition-all duration-200 hover:bg-emerald-600 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40 dark:bg-emerald-800/95 dark:border-emerald-500/30 dark:text-emerald-300 dark:hover:bg-emerald-500 cursor-pointer"
                >
                  <FaWhatsapp className="text-base" />
                  <span>Send via WhatsApp</span>
                </button>

                <button
                  type="button"
                  disabled={!canSend || status === "sending"}
                  onClick={() => handleSend("gmail")}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 px-5 py-3 text-xs font-bold text-white shadow-sm shadow-indigo-500/20 transition-all duration-200 hover:opacity-95 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                >
                  <FaEnvelope className="text-sm" />
                  <span>Send via Gmail</span>
                </button>
              </div>

              <div className="mt-3.5 flex items-center justify-center gap-2 text-center text-xs text-slate-500">
                <FaPaperPlane className="text-[10px]" />
                <span>Opens in your native mail or WhatsApp client</span>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}

