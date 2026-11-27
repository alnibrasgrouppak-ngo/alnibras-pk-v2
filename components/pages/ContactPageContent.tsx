"use client";

import { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
} from "lucide-react";
import { useI18n } from "@/components/I18nContext";
import {
  HairlineReveal,
  WatermarkReveal,
} from "@/components/MotionPrimitives";

interface ContactApiResponse {
  ok?: boolean;
  id?: string;
  message?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
}

export default function ContactPageContent() {
  const { t } = useI18n();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "partnership",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = t(
        "contact.errName",
        "Please enter your full name (at least 2 characters)."
      );
    }
    if (!formData.email.trim()) {
      nextErrors.email = t(
        "contact.errEmailRequired",
        "Email address is required."
      );
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      nextErrors.email = t(
        "contact.errEmailInvalid",
        "Please enter a valid email address."
      );
    }
    if (
      formData.phone.trim() &&
      !/^[0-9+\-\s()]{7,30}$/.test(formData.phone.trim())
    ) {
      nextErrors.phone = t(
        "contact.errPhone",
        "Please enter a valid phone number."
      );
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = t(
        "contact.errMessage",
        "Please enter a message (at least 10 characters)."
      );
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (serverError) {
      setServerError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const payload = (await response
        .json()
        .catch(() => ({}))) as ContactApiResponse;

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setServerError(
          payload.error ||
            t(
              "contact.errServer",
              "Unable to submit your inquiry right now. Please try again."
            )
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setServerError(
        t(
          "contact.errNetwork",
          "Network error while sending your message. Please try again or email info@alnibras.pk."
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen min-h-[100svh] w-full bg-[#050D1A] text-white overflow-x-clip">
      {/* Dark Cosmic Header */}
      <section className="relative w-full overflow-x-clip overflow-y-hidden pt-24 pb-16 sm:pt-28 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] cosmic-nebula-hero cosmic-grid-bg">
        {/* Oversized Faint Watermark */}
        <WatermarkReveal
          parallaxOffset={22}
          className="pointer-events-none select-none absolute -top-2 end-4 lg:end-10 font-heading text-[5.5rem] sm:text-[9.5rem] lg:text-[13.5rem] font-black uppercase tracking-[0.08em] leading-none text-white/[0.035]"
        >
          {t("contact.watermark", "CONTACT")}
        </WatermarkReveal>

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="max-w-3xl relative ps-5 cosmic-enter">
            <HairlineReveal
              orientation="vertical"
              delay={120}
              className="cosmic-accent-rail absolute start-0 top-1 bottom-1 w-[3px]"
            />
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#E8B84B] mb-3">
              {t("contact.kicker", "Direct Communication")}
            </p>
            <h1 className="font-heading text-[clamp(2rem,6.5vw,3.75rem)] font-black uppercase tracking-tight text-white leading-[1.06] mb-5 break-words">
              {t("contact.heroTitle", "Let's Connect")}
            </h1>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
              {t(
                "contact.heroSub",
                "Partner with Al Nibras Group on family pilot enrollment, school collaboration, or technical training initiatives."
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Content */}
      <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 cosmic-grid-bg">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Institutional Info */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="cosmic-surface relative overflow-hidden p-5 sm:p-8 space-y-6">
              <span
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#E04F5F] via-[#E8B84B] to-[#5A9BD5]"
              />
              <div>
                <h2 className="font-heading text-2xl font-black uppercase tracking-tight text-white mb-2">
                  {t("contact.panelTitle", "Get in Touch")}
                </h2>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {t(
                    "contact.panelSub",
                    "Whether you represent a school network, family pilot cohort, or technical advisory group, we welcome transparent dialogue."
                  )}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/[0.08]">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center border border-white/[0.12] bg-[#050D1A] text-[#E8B84B] shrink-0">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                      {t("contact.location", "Location")}
                    </p>
                    <p className="text-sm text-[#CBD5E1] mt-0.5">
                      {t("contact.locationVal", "Lahore, Punjab, Pakistan")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center border border-white/[0.12] bg-[#050D1A] text-[#E8B84B] shrink-0">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                      {t("contact.email", "Email Communications")}
                    </p>
                    <a
                      href="mailto:info@alnibras.pk"
                      dir="ltr"
                      className="text-sm font-medium text-[#5A9BD5] hover:text-white hover:underline inline-flex min-h-[44px] items-center break-all sm:break-normal"
                    >
                      info@alnibras.pk
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center border border-white/[0.12] bg-[#050D1A] text-[#E8B84B] shrink-0">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                      {t("contact.phoneLabel", "Phone")}
                    </p>
                    <p
                      dir="ltr"
                      className="text-sm text-[#CBD5E1] tabular-nums mt-0.5 inline-block"
                    >
                      +92 331 262 7716
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/923312627716?text=Assalam-o-Alaikum%20Al%20Nibras%20Group%2C%20I%20would%20like%20to%20connect."
                target="_blank"
                rel="noopener noreferrer"
                className="cosmic-btn-outline w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#E8B84B]"
                  aria-hidden="true"
                />
                {t("contact.whatsapp", "Connect via WhatsApp Direct")}
                <ArrowUpRight
                  className="h-3.5 w-3.5 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="cosmic-surface p-6 sm:p-7 space-y-2 border-s-2 border-s-[#E8B84B]">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-[#E8B84B]">
                {t("contact.hqKicker", "Headquarters & Leadership")}
              </p>
              <p className="font-heading text-lg font-extrabold uppercase tracking-tight text-white">
                {t("contact.hqTitle", "Al Nibras Group · Lahore")}
              </p>
              <p className="text-xs text-[#CBD5E1]">
                {t(
                  "contact.hqSubtitle",
                  "Pilot-Stage Social Enterprise · English & Urdu"
                )}
              </p>
              <p className="text-xs text-slate-300 pt-1">
                {t("contact.hqFounder", "Founder: Faizan Gillani")}
              </p>
            </div>
          </aside>

          {/* Form Panel */}
          <div className="lg:col-span-7">
            <div className="cosmic-surface relative overflow-hidden p-5 sm:p-10">
              <span
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#E04F5F] via-[#E8B84B] to-[#5A9BD5]"
              />
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-16 flex flex-col items-center justify-center text-center space-y-4"
                >
                  <CheckCircle2
                    className="h-12 w-12 text-[#E8B84B]"
                    aria-hidden="true"
                  />
                  <h2 className="font-heading text-2xl font-black uppercase text-white">
                    {t("contact.successTitle", "Message Sent Successfully")}
                  </h2>
                  <p className="text-sm text-[#CBD5E1] max-w-sm leading-relaxed">
                    {t(
                      "contact.successSub",
                      "Thank you! We'll get back to you within 24 hours."
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setServerError(null);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        subject: "partnership",
                        message: "",
                      });
                    }}
                    className="cosmic-btn-outline mt-4 min-h-[44px] px-5 py-2.5 text-xs cursor-pointer"
                  >
                    {t("contact.btnSendAnother", "Send Another Message")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {serverError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 border border-[#E04F5F]/60 bg-[#E04F5F]/15 px-4 py-3 text-sm text-red-200"
                    >
                      <AlertCircle
                        className="h-4 w-4 mt-0.5 shrink-0 text-[#E04F5F]"
                        aria-hidden="true"
                      />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="page-contact-name"
                        className="block font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#CBD5E1] mb-2"
                      >
                        {t("contact.labelName", "Your Name")}
                      </label>
                      <input
                        id="page-contact-name"
                        name="name"
                        type="text"
                        required
                        disabled={isSubmitting}
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t(
                          "contact.placeholderName",
                          "Your full name"
                        )}
                        aria-invalid={!!errors.name}
                        aria-describedby={
                          errors.name ? "page-name-err" : undefined
                        }
                        className="w-full min-h-[48px] px-3.5 py-3 border border-white/[0.12] bg-[#050D1A]/90 text-white placeholder:text-slate-500 text-base sm:text-sm transition-colors focus:border-[#5A9BD5] focus:outline-none disabled:opacity-60"
                      />
                      {errors.name && (
                        <p
                          id="page-name-err"
                          className="mt-1.5 text-xs text-[#E04F5F]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="page-contact-email"
                        className="block font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#CBD5E1] mb-2"
                      >
                        {t("contact.labelEmail", "Email Address")}
                      </label>
                      <input
                        id="page-contact-email"
                        name="email"
                        type="email"
                        dir="ltr"
                        required
                        disabled={isSubmitting}
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={t(
                          "contact.placeholderEmail",
                          "name@email.com"
                        )}
                        aria-invalid={!!errors.email}
                        aria-describedby={
                          errors.email ? "page-email-err" : undefined
                        }
                        className="w-full min-h-[48px] px-3.5 py-3 border border-white/[0.12] bg-[#050D1A]/90 text-white placeholder:text-slate-500 text-base sm:text-sm transition-colors focus:border-[#5A9BD5] focus:outline-none disabled:opacity-60"
                      />
                      {errors.email && (
                        <p
                          id="page-email-err"
                          className="mt-1.5 text-xs text-[#E04F5F]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="page-contact-phone"
                        className="block font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#CBD5E1] mb-2"
                      >
                        {t("contact.phoneLabel", "Phone")}{" "}
                        <span className="font-normal normal-case tracking-normal text-slate-400">
                          {t("contact.phoneOptional", "(optional)")}
                        </span>
                      </label>
                      <input
                        id="page-contact-phone"
                        name="phone"
                        type="tel"
                        dir="ltr"
                        disabled={isSubmitting}
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={t(
                          "contact.phonePlaceholder",
                          "Optional phone or WhatsApp number"
                        )}
                        aria-invalid={!!errors.phone}
                        aria-describedby={
                          errors.phone ? "page-phone-err" : undefined
                        }
                        className="w-full min-h-[48px] px-3.5 py-3 border border-white/[0.12] bg-[#050D1A]/90 text-white placeholder:text-slate-500 text-base sm:text-sm transition-colors focus:border-[#5A9BD5] focus:outline-none disabled:opacity-60"
                      />
                      {errors.phone && (
                        <p
                          id="page-phone-err"
                          className="mt-1.5 text-xs text-[#E04F5F]"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="page-contact-subject"
                        className="block font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#CBD5E1] mb-2"
                      >
                        {t("contact.labelAlignment", "Area of Alignment")}
                      </label>
                      <select
                        id="page-contact-subject"
                        name="subject"
                        disabled={isSubmitting}
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full min-h-[48px] px-3.5 py-3 border border-white/[0.12] bg-[#050D1A] text-white text-base sm:text-sm transition-colors focus:border-[#5A9BD5] focus:outline-none disabled:opacity-60"
                      >
                        <option value="partnership">
                          {t("contact.optionPartnership", "Partnership")}
                        </option>
                        <option value="pilot">
                          {t("contact.optionPilot", "Family / Learner Pilot")}
                        </option>
                        <option value="donation">
                          {t("contact.optionDonation", "Education Support")}
                        </option>
                        <option value="volunteer">
                          {t(
                            "contact.optionVolunteer",
                            "Volunteer / Mentorship"
                          )}
                        </option>
                        <option value="general">
                          {t("contact.optionGeneral", "General Inquiry")}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="page-contact-message"
                      className="block font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#CBD5E1] mb-2"
                    >
                      {t("contact.labelMessage", "Message Details")}
                    </label>
                    <textarea
                      id="page-contact-message"
                      name="message"
                      rows={5}
                      required
                      disabled={isSubmitting}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t(
                        "contact.placeholderMessage",
                        "How can we work together?"
                      )}
                      aria-invalid={!!errors.message}
                      aria-describedby={
                        errors.message ? "page-msg-err" : undefined
                      }
                      className="w-full px-3.5 py-3 border border-white/[0.12] bg-[#050D1A]/90 text-white placeholder:text-slate-500 text-base sm:text-sm transition-colors focus:border-[#5A9BD5] focus:outline-none resize-y disabled:opacity-60"
                    />
                    {errors.message && (
                      <p
                        id="page-msg-err"
                        className="mt-1.5 text-xs text-[#E04F5F]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="cosmic-cta w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        {t("contact.btnSending", "Sending...")}
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        {t("contact.btnSubmit", "Send Message")}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
