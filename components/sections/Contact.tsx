
"use client";

import { useMemo, useState } from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaPaperPlane,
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

  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  const [error, setError] = useState<string | null>(null);
  const [sendMethod, setSendMethod] = useState<SendMethod | null>(null);

  const canSend = useMemo(() => {
    return (
      name.trim().length >= 2 &&
      validateEmail(email) &&
      message.trim().length >= 10
    );
  }, [name, email, message]);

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

  function saveMessage() {
    const contactData = {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    /*
     * Saves the latest contact message in browser storage.
     * This is local storage only, not a database.
     */
    localStorage.setItem(
      "portfolio-contact-message",
      JSON.stringify(contactData)
    );

    return contactData;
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
      // Save form data first
      saveMessage();

      const contactMessage = buildMessage();

      /*
       * Small delay for better UI feedback.
       */
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (method === "whatsapp") {
        const whatsappNumber = "919313053792";

        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          contactMessage
        )}`;

        /*
         * window is used only inside this client-side event handler.
         */
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      }

      if (method === "gmail") {
        const subject = `Portfolio Contact from ${name.trim()}`;

        const gmailLink = `mailto:aadilkhan53792@gmail.com?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(contactMessage)}`;

        /*
         * Opens the user's configured mail application.
         */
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
    <Section id="contact">
      <Container className="px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-8  text-center">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-500">
            Get In Touch
          </span>

          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            Contact{" "}
            <span className="bg-linear-to-r from-emerald-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              With Me
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 sm:text-base">
            Have a project, idea, or opportunity? Send me a message through
            WhatsApp or Gmail and I&apos;ll get back to you.
          </p>
        </div>

        {/* Main Grid */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-2">
            <div
              className="
                relative h-full overflow-hidden rounded-3xl
                border border-gray-200
                p-6
                shadow-xl shadow-gray-900/5
                backdrop-blur-xl
                transition-all duration-500
                hover:-translate-y-1
                hover:border-emerald-400
                hover:shadow-emerald-500/10
                dark:border-slate-700
              "
            >
              {/* Background Glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full" />

              <div className="relative flex h-full flex-col justify-between">
                {/* Header */}
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-500">
                    Let&apos;s connect
                  </span>

                  <h3 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
                    Full-stack collaboration
                  </h3>

                  <p className="mt-4 text-sm leading-7">
                    I can help with modern UI development, frontend
                    architecture, performance optimization, and complete
                    full-stack applications.
                  </p>
                </div>

                {/* Contact Information */}
                <div className="mt-8 space-y-4">
                  {/* Email */}
                  <div
                    className="
                      group flex items-center gap-4 rounded-2xl
                      border border-gray-200
                    
                      p-4
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:border-indigo-400
                      hover:bg-indigo-50
                      hover:shadow-lg
                      hover:shadow-indigo-500/10
                      dark:border-slate-700
                
                      dark:hover:border-indigo-400
                      dark:hover:bg-indigo-500/5
                    "
                  >
                    <div
                      className="
                        flex h-11 w-11 shrink-0 items-center justify-center
                        rounded-xl bg-indigo-500/10
                        text-indigo-500
                        transition-all duration-300
                        group-hover:scale-110
                        group-hover:rotate-3
                      "
                    >
                      <FaEnvelope />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        Email
                      </p>

                      <a
                        href="mailto:aadilkhan53792@gmail.com"
                        className="mt-1 block truncate text-sm font-semibold transition-colors hover:text-indigo-500  dark:hover:text-indigo-400"
                      >
                        aadilkhan53792@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div
                    className="
                      group flex items-center gap-4 rounded-2xl
                      border border-gray-200
    
                      p-4
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:border-red-400
                      hover:bg-red-50
                      hover:shadow-lg
                      hover:shadow-red-500/10
                      dark:border-slate-700
                
                      dark:hover:border-red-400
                      dark:hover:bg-red-500/5
                    "
                  >
                    <div
                      className="
                        flex h-11 w-11 shrink-0 items-center justify-center
                        rounded-xl bg-red-500/10
                        text-red-500
                        transition-all duration-300
                        group-hover:scale-110
                        group-hover:rotate-3
                      "
                    >
                      <FaMapMarkerAlt />
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        Location
                      </p>

                      <p className="mt-1 text-sm font-semibold">
                        Vadodara, Gujarat
                      </p>
                    </div>
                  </div>
                </div>

                {/* Availability */}
                <div
                  className="
                    mt-7 flex items-center justify-center gap-2
                    rounded-xl
                    border border-emerald-500/20
                    bg-emerald-500/5
                    px-4 py-3
                  "
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>

                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 sm:text-sm">
                    Let Build Something Great Together!
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="
               
                relative h-full overflow-hidden rounded-3xl
                border border-gray-200
                p-6
                shadow-xl shadow-gray-900/5
                backdrop-blur-xl
                transition-all duration-500
                hover:-translate-y-1
                hover:border-emerald-400
                hover:shadow-emerald-500/10
                dark:border-slate-700
              "
            >
              {/* Form Glow */}
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-48 w-48 rounded-full" />

              <div className="relative">
                {/* Form Header */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold  tracking-tight bg-linear-to-r from-emerald-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent sm:text-2xl">
                    Send me a message
                  </h3>

                  <p className="mt-2 text-sm">
                    Fill in your details and choose how you want to contact me.
                  </p>
                </div>

                {/* Name + Email */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Name */}
                  <label className="group block">
                    <span className="text-sm font-semibold ">
                      Name
                    </span>

                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setError(null);
                        setStatus("idle");
                      }}
                      placeholder="Your name"
                      className="
                        mt-2 w-full rounded-xl
                        border border-gray-300
                       
                        px-4 py-3
                        text-sm
                        outline-none
                        transition-all duration-300
                
                        hover:border-emerald-400
                        focus:border-emerald-500
                        focus:ring-4
                        focus:ring-emerald-500/10
                        dark:border-slate-700
                       
                        dark:hover:border-emerald-400
                      "
                    />
                  </label>

                  {/* Email */}
                  <label className="group block">
                    <span className="text-sm font-semibold">
                      Email
                    </span>

                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError(null);
                        setStatus("idle");
                      }}
                      placeholder="you@email.com"
                      className="
                        mt-2 w-full rounded-xl
                        border border-gray-300
                    
                        px-4 py-3
                        text-sm 
                        outline-none
                        transition-all duration-300
                       
                        hover:border-indigo-400
                        focus:border-indigo-500
                        focus:ring-4
                        focus:ring-indigo-500/10
                        dark:border-slate-700
                       
                        dark:hover:border-indigo-400
                      "
                    />
                  </label>
                </div>

                {/* Message */}
                <label className="mt-5 block">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold ">
                      Message
                    </span>

                    <span className="text-xs text-gray-600">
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
                    rows={6}
                    placeholder="Tell me about your project..."
                    className="
                      mt-2 w-full resize-none rounded-xl
                      border border-gray-300
                      
                      px-4 py-3
                      text-sm 
                      outline-none
                      transition-all duration-300
                  
                      hover:border-cyan-400
                      focus:border-cyan-500
                      focus:ring-4
                      focus:ring-cyan-500/10
                      dark:border-slate-700
        
                      dark:hover:border-cyan-400
                    "
                  />
                </label>

                {/* Error */}
                {error && (
                  <div
                    className="
                      mt-4 rounded-xl
                      border border-red-400/30
                      bg-red-50
                      px-4 py-3
                      text-sm font-semibold
                      text-red-600
                      dark:bg-red-500/10
                      dark:text-red-400
                    "
                  >
                    {error}
                  </div>
                )}

                {/* Success */}
                {status === "sent" && (
                  <div
                    className="
                      mt-4 rounded-xl
                      border border-emerald-400/30
                      bg-emerald-50
                      px-4 py-3
                      text-sm font-semibold
                      text-emerald-600
                      dark:bg-emerald-500/10
                      dark:text-emerald-400
                    "
                  >
                    Your message has been prepared successfully.
                  </div>
                )}

                {/* Buttons */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {/* WhatsApp */}
                  <button
                    type="button"
                    disabled={!canSend || status === "sending"}
                    onClick={() => handleSend("whatsapp")}
                    className="
                      group flex items-center justify-center gap-2
                      rounded-xl
                      border border-green-500
                      bg-green-500/5
                      px-5 py-3
                      text-sm font-bold
                      text-green-600
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:bg-green-500
                      hover:text-white
                      hover:shadow-xl
                      hover:shadow-green-500/20
                      disabled:cursor-not-allowed
                      disabled:opacity-40
                      dark:text-green-400
                      dark:hover:text-white
                    "
                  >
                    {sendMethod === "whatsapp" ? (
                      "Opening..."
                    ) : (
                      <>
                        <FaWhatsapp className="text-lg" />
                        Send WhatsApp
                      </>
                    )}
                  </button>

                  {/* Gmail */}
                  <button
                    type="button"
                    disabled={!canSend || status === "sending"}
                    onClick={() => handleSend("gmail")}
                    className="
                      group flex items-center justify-center gap-2
                      rounded-xl
                      border border-red-500
                      bg-red-500/5
                      px-5 py-3
                      text-sm font-bold
                      text-red-600
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:bg-red-500
                      hover:text-white
                      hover:shadow-xl
                      hover:shadow-red-500/20
                      disabled:cursor-not-allowed
                      disabled:opacity-40
                      dark:text-red-400
                      dark:hover:text-white
                    "
                  >
                    {sendMethod === "gmail" ? (
                      "Opening..."
                    ) : (
                      <>
                        <FaEnvelope className="text-lg" />
                        Send Gmail
                      </>
                    )}
                  </button>
                </div>

                {/* Helper */}
                <div className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-gray-400">
                  <FaPaperPlane />

                  <span>
                    Your message will open in your selected messaging app.
                  </span>
                </div>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}
