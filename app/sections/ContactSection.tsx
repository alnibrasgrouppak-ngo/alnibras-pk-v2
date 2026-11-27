"use client";

import { useState } from "react";
import {
  Send,
  MapPin,
  Mail,
  Phone,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { useI18n } from "@/components/I18nContext";

interface ContactApiResponse {
  ok?: boolean;
  id?: string;
  message?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
}

export default function ContactSection() {
  const { t } = useI18n();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim() || formState.name.trim().length < 2) {
      newErrors.name = t(
        "contact.errName",
        "Please enter your full name (at least 2 characters)."
      );
    }
    if (!formState.email.trim()) {
      newErrors.email = t(
        "contact.errEmailRequired",
        "Email address is required."
      );
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formState.email.trim())) {
      newErrors.email = t(
        "contact.errEmailInvalid",
        "Please enter a valid email address."
      );
    }
    if (
      formState.phone.trim() &&
      !/^[0-9+\-\s()]{7,30}$/.test(formState.phone.trim())
    ) {
      newErrors.phone = t(
        "contact.errPhone",
        "Please enter a valid phone number."
      );
    }
    if (!formState.subject) {
      newErrors.subject = t("contact.errSubject", "Please select a subject.");
    }
    if (!formState.message.trim() || formState.message.trim().length < 10) {
      newErrors.message = t(
        "contact.errMessage",
        "Please enter a message (at least 10 characters)."
      );
    }
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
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

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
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

  const inputClass =
    "w-full min-h-[48px] px-4 py-3 border border-white/[0.14] bg-[#050D1A]/85 text-white placeholder:text-slate-400 text-base sm:text-sm transition-colors duration-150 focus:border-[#5A9BD5] focus:outline-none disabled:opacity-60";

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050D1A] overflow-x-clip overflow-y-hidden"
    >
      {/* Oversized Faint Watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-4 end-4 sm:end-10 font-heading font-black uppercase text-[clamp(4.2rem,13vw,11rem)] leading-none tracking-[-0.04em] text-white/[0.03]"
      >
        {t("contact.watermark", "CONTACT")}
      </span>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.24em] text-[#E8B84B] mb-3">
            {t("contact.kicker", "Direct Communication")}
          </p>
          <h2 className="font-heading text-[clamp(1.85rem,5.5vw,3rem)] font-black uppercase tracking-tight mb-3 text-white break-words">
            {t("contact.panelTitle")}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {t("contact.heroSub")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-center justify-center p-12 cosmic-surface text-center min-h-[420px]"
              >
                <CheckCircle
                  className="h-12 w-12 text-[#E8B84B] mb-5"
                  aria-hidden="true"
                />
                <h3 className="font-heading text-2xl font-extrabold uppercase text-white mb-2">
                  {t("contact.successTitle")}
                </h3>
                <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
                  {t("contact.successSub")}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setServerError(null);
                    setFormState({
                      name: "",
                      email: "",
                      phone: "",
                      subject: "",
                      message: "",
                    });
                  }}
                  className="mt-6 min-h-[44px] cosmic-btn-outline px-6 py-3 text-xs cursor-pointer"
                >
                  {t("contact.btnSendAnother", "Send Another Message")}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-5 sm:p-9 cosmic-surface space-y-5"
              >
                {serverError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 border border-[#E04F5F]/50 bg-[#E04F5F]/15 px-4 py-3 text-sm text-red-200"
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
                      htmlFor="contact-name"
                      className="block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-slate-200 mb-2"
                    >
                      {t("contact.labelName")}
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      required
                      disabled={isSubmitting}
                      value={formState.name}
                      onChange={handleChange}
                      placeholder={t("contact.placeholderName")}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={inputClass}
                    />
                    {errors.name && (
                      <p
                        id="name-error"
                        className="mt-1.5 text-xs text-[#E04F5F]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-slate-200 mb-2"
                    >
                      {t("contact.labelEmail")}
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      dir="ltr"
                      required
                      disabled={isSubmitting}
                      value={formState.email}
                      onChange={handleChange}
                      placeholder={t("contact.placeholderEmail")}
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email ? "email-error" : undefined
                      }
                      className={inputClass}
                    />
                    {errors.email && (
                      <p
                        id="email-error"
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
                      htmlFor="contact-phone"
                      className="block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-slate-200 mb-2"
                    >
                      {t("contact.phoneLabel", "Phone")}{" "}
                      <span className="font-normal text-slate-400 normal-case tracking-normal">
                        {t("contact.phoneOptional", "(optional)")}
                      </span>
                    </label>
                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      dir="ltr"
                      disabled={isSubmitting}
                      value={formState.phone}
                      onChange={handleChange}
                      placeholder={t(
                        "contact.phonePlaceholder",
                        "Optional phone or WhatsApp number"
                      )}
                      aria-invalid={!!errors.phone}
                      aria-describedby={
                        errors.phone ? "phone-error" : undefined
                      }
                      className={inputClass}
                    />
                    {errors.phone && (
                      <p
                        id="phone-error"
                        className="mt-1.5 text-xs text-[#E04F5F]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-slate-200 mb-2"
                    >
                      {t("contact.labelAlignment")}
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      required
                      disabled={isSubmitting}
                      value={formState.subject}
                      onChange={handleChange}
                      aria-invalid={!!errors.subject}
                      aria-describedby={
                        errors.subject ? "subject-error" : undefined
                      }
                      className={inputClass}
                    >
                      <option value="">
                        {t("contact.formSubjectSelect", "Select a subject")}
                      </option>
                      <option value="partnership">
                        {t("contact.optionPartnership")}
                      </option>
                      <option value="pilot">
                        {t("contact.optionPilot", "Family / Learner Pilot")}
                      </option>
                      <option value="donation">
                        {t("contact.optionDonation")}
                      </option>
                      <option value="general">
                        {t("contact.optionGeneral")}
                      </option>
                      <option value="volunteer">
                        {t("contact.optionVolunteer")}
                      </option>
                    </select>
                    {errors.subject && (
                      <p
                        id="subject-error"
                        className="mt-1.5 text-xs text-[#E04F5F]"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-slate-200 mb-2"
                  >
                    {t("contact.labelMessage")}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    disabled={isSubmitting}
                    rows={5}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder={t("contact.placeholderMessage")}
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                    className={`${inputClass} resize-y`}
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      className="mt-1.5 text-xs text-[#E04F5F]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] cosmic-cta inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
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
                      {t("contact.btnSubmit")}
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Institutional Contact Details */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="p-5 sm:p-7 cosmic-surface space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center border border-white/[0.12] bg-[#050D1A] text-[#E8B84B] shrink-0">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-white mb-0.5">
                    {t("contact.location")}
                  </h3>
                  <p className="text-sm text-slate-300">
                    {t("contact.locationVal")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center border border-white/[0.12] bg-[#050D1A] text-[#5A9BD5] shrink-0">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-white mb-0.5">
                    {t("contact.email")}
                  </h3>
                  <a
                    href="mailto:info@alnibras.pk"
                    dir="ltr"
                    className="inline-flex min-h-[44px] items-center text-sm text-[#5A9BD5] hover:underline font-medium break-all sm:break-normal"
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
                  <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-white mb-0.5">
                    {t("contact.phoneLabel", "Phone")}
                  </h3>
                  <p dir="ltr" className="text-sm text-slate-300 tabular-nums">
                    +92 331 262 7716
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-7 cosmic-surface space-y-2 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#E04F5F] via-[#E8B84B] to-[#5A9BD5]"
              />
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8B84B]">
                {t("footer.hqTitle", "Headquarters")}
              </p>
              <p className="font-heading text-xl font-extrabold uppercase text-white">
                {t("contact.locationVal")}
              </p>
              <p className="text-xs text-slate-300">
                {t("contact.hqSubtitle")}
              </p>
              <div className="pt-3 mt-3 border-t border-white/[0.08] text-xs text-slate-300">
                <p>{t("contact.hqFounder")}</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
