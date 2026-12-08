"use client";

import React, { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, MessageCircle } from "lucide-react";
import {
  CONTACT_CONFIG,
  getDefaultContactForCategory,
} from "@/config/contact";
import { ENQUIRY_READY_NOTICE } from "@/lib/constants";
import {
  generateReferenceId,
  isValidEmailInput,
  isValidPhoneInput,
} from "@/lib/utils";
import {
  createGeneralContactWhatsapp,
  openWhatsappClickToChat,
} from "@/lib/whatsapp";

export function ContactForm() {
  const defaultDesk = getDefaultContactForCategory("contact");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [selectedDesk, setSelectedDesk] = useState(defaultDesk.whatsapp);
  const [error, setError] = useState<string | null>(null);
  const lastSubmitRef = useRef(0);
  const [sentState, setSentState] = useState<{
    refId: string;
    formattedMessage: string;
    whatsappUrl: string;
    deskDisplay: string;
    popupOpened: boolean;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!isValidPhoneInput(phone)) {
      setError("Please enter a valid 10+ digit phone number.");
      return;
    }
    if (email.trim() && !isValidEmailInput(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (subject.trim().length < 2) {
      setError("Please provide a subject.");
      return;
    }
    if (message.trim().length < 5) {
      setError("Please share your enquiry message.");
      return;
    }

    const now = Date.now();
    if (now - lastSubmitRef.current < 500) return;
    lastSubmitRef.current = now;

    setError(null);
    const refId = generateReferenceId("contact");
    const payload = createGeneralContactWhatsapp({
      overrideNumber: selectedDesk,
      referenceId: refId,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      subject: subject.trim(),
      message: message.trim(),
    });

    const popupOpened = openWhatsappClickToChat(payload.url);
    setSentState({
      refId,
      formattedMessage: payload.message,
      whatsappUrl: payload.url,
      deskDisplay: payload.contact.display,
      popupOpened,
    });
  };

  if (sentState) {
    return (
      <div className="border border-[#C8A96A]/45 bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#7A5E2A]" />
        <h3 className="mt-3 font-serif text-3xl text-[#2A0810]">
          WhatsApp Enquiry Ready
        </h3>
        <p className="mt-2 text-sm font-medium text-[#2A0810]">
          {ENQUIRY_READY_NOTICE}
        </p>
        <p className="mt-1.5 text-xs text-[#5E5154]">
          Reference{" "}
          <span className="font-mono font-semibold text-[#2A0810]">
            {sentState.refId}
          </span>{" "}
          · Desk: {sentState.deskDisplay}
        </p>

        <div className="mt-5 border border-[#2A0810]/12 bg-[#FAF6F0]/75 p-4 text-left">
          <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#2A0810]">
            {sentState.formattedMessage}
          </pre>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={sentState.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal inline-flex items-center gap-2 bg-[#2A0810] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0]"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            <span>Open WhatsApp &amp; Send</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSentState(null);
              setName("");
              setPhone("");
              setEmail("");
              setSubject("");
              setMessage("");
            }}
            className="border border-[#2A0810]/25 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2A0810] cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#2A0810]/12 bg-white p-6 sm:p-9 space-y-4"
    >
      <div>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#2A0810]">
          Send an Enquiry Message
        </h3>
        <p className="mt-1 text-xs text-[#5E5154]">
          Have a general question, stay request, or celebration query? Prepare a
          prefilled WhatsApp message directly for our desk.
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-2 border border-rose-700/25 bg-rose-50 p-3.5 text-xs text-rose-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Email Address (Optional)
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Subject *
          </label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. Room stay, venue visit, pool enquiry"
            className="input-luxury"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            WhatsApp Desk
          </label>
          <select
            value={selectedDesk}
            onChange={(e) => setSelectedDesk(e.target.value)}
            className="input-luxury"
          >
            {CONTACT_CONFIG.phones.map((p) => (
              <option key={p.whatsapp} value={p.whatsapp}>
                {p.display} — {p.label}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Message *
          </label>
          <textarea
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="How may VIRAAT HOTEL & RESTAURANT assist you?"
            className="input-luxury"
          />
        </div>
      </div>

      <button
        type="submit"
        className="btn-royal inline-flex items-center justify-center gap-2 bg-[#2A0810] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6F0] hover:bg-[#4A0E1C] cursor-pointer"
      >
        <MessageCircle className="h-4 w-4 text-[#25D366]" />
        <span>Send via WhatsApp</span>
      </button>
    </form>
  );
}
