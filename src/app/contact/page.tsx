import type { Metadata } from "next";
import ContactCard from "@/components/ContactCard";

export const metadata: Metadata = {
  title: "Contact - Chef Jemmy",
  description: "Reach Chef Jemmy on Instagram, WhatsApp, or email.",
};

export default function ContactPage() {
  const instagramUrl = "https://www.instagram.com/chef_jemmy_?igsh=MXRlYWlhNmZoZDA0Zw==";
  const whatsappDisplay = "+2348068053638";
  const whatsappLink = "https://wa.me/2348068053638"; // International format
  const emailAddress = "jemimahjoshuaoyo0@gmail.com";

  return (
    <div className="section">
      <div className="container-padded">
        <h1 className="heading text-4xl mb-3">Contact Us</h1>
        <p className="font-body text-lg text-[var(--color-charcoal)] mb-8 max-w-2xl">
          We’re happy to hear from you. Reach us on Instagram, WhatsApp, or by email.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <ContactCard
            title="Instagram"
            subtitle="Follow and message @chef_jemmy_"
            href={instagramUrl}
            accent="instagram"
            icon="instagram"
            showDetails={false}
          />
          <ContactCard
            title="WhatsApp"
            subtitle="Chat with us on WhatsApp"
            href={whatsappLink}
            accent="whatsapp"
            icon="whatsapp"
            showDetails={false}
          />
          <ContactCard
            title="Email"
            subtitle="Send us an email"
            href={`mailto:${emailAddress}`}
            accent="email"
            icon="email"
            showDetails={false}
          />
        </div>

        <div className="mt-12 rounded-2xl p-8 bg-gradient-to-r from-[var(--color-gold)]/20 to-[var(--color-tomato)]/10 ring-1 ring-[var(--color-gold)]/20">
          <h3 className="font-heading text-2xl text-[var(--color-cocoa)] mb-2">Professional Inquiries</h3>
          <p className="font-body text-[var(--color-charcoal)]">For media, partnerships, or custom classes, please use any of the channels above. We typically respond within 24–48 hours.</p>
        </div>
      </div>
    </div>
  );
}