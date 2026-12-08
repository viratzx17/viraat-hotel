import React from "react";
import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import { PageBanner } from "@/components/layout/PageBanner";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for VIRAAT HOTEL & RESTAURANT, Fatehpur, Uttar Pradesh.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Legal & Trust"
        title="Privacy Policy"
        subtitle={`How ${BRAND.name} collects, protects, and uses guest enquiry and reservation information.`}
        imageUrl="/images/hero-palace.jpg"
        imageAlt="VIRAAT HOTEL & RESTAURANT legal banner"
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <article className="mx-auto max-w-4xl px-6 py-16 lg:px-10 space-y-8 text-sm leading-relaxed text-[#5E5154]">
        <section className="space-y-2.5">
          <h2 className="font-serif text-3xl text-[#2A0810]">
            1. Zero Server Database Storage
          </h2>
          <p>
            The <strong>{BRAND.name}</strong> website operates as a pure
            frontend-only website with no backend server, no external APIs, and
            no website database. When you fill in a room booking, swimming pool
            booking, wedding or party enquiry, or contact form, your details are
            formatted directly inside your browser to open an official WhatsApp
            Click-to-Chat link with our hotel desk.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-3xl text-[#2A0810]">
            2. Local Browser Convenience &amp; WhatsApp
          </h2>
          <p>
            For your convenience, only non-sensitive temporary reference summaries
            (reference ID, enquiry category, preferred dates, and guest count)
            may be saved in your own browser&apos;s local storage. We never store
            phone numbers, email addresses, passwords, or payment details in
            browser storage. Once you manually press Send in WhatsApp, your
            message is delivered directly to our hospitality desk to confirm
            availability.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-3xl text-[#2A0810]">
            3. Third-Party Sharing
          </h2>
          <p>
            We never sell or rent guest contact details to third parties.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-3xl text-[#2A0810]">
            4. Online Payments
          </h2>
          <p>
            At present, no payment card numbers or UPI credentials are collected
            directly through this website. When an official payment gateway is
            configured in a future phase, transactions will be handled by a
            certified payment provider and this policy will be updated accordingly.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-3xl text-[#2A0810]">
            5. Contact for Privacy Requests
          </h2>
          <p>
            To request updates or deletion of your enquiry records, please contact{" "}
            <strong>{BRAND.name}</strong>, {BRAND.fullAddress}, or call{" "}
            {BRAND.phones.map((p) => p.display).join(" / ")}.
          </p>
        </section>
      </article>
    </div>
  );
}
