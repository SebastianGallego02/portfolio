"use client";

import { motion } from "motion/react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Github, Linkedin, Loader2, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { useI18n } from "@/i18n/I18nProvider";
import { AccentTitle } from "./AccentTitle";
import { GothicOrnament } from "./GothicOrnament";
import { SectionLayout } from "./SectionLayout";

interface ContactProps {
  onBack: () => void;
}

const EMAIL = "sebasglha@gmail.com";

const SOCIAL_LINKS = [
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/sebastian-gallego-loaiza",
    label: "LinkedIn",
    external: true,
  },
  {
    icon: Github,
    href: "https://github.com/SebastianGallego02",
    label: "GitHub",
    external: true,
  },
  { icon: Mail, href: `mailto:${EMAIL}`, label: EMAIL, external: false },
];

const EMPTY_FORM = { from_name: "", from_email: "", message: "" };
type FormData = typeof EMPTY_FORM;

const EMAILJS = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};

const inputClass =
  "w-full rounded-lg border border-purple-500/20 bg-void px-4 py-3 text-gray-100 transition-colors placeholder:text-gray-500 focus:border-purple-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/40 disabled:cursor-not-allowed disabled:opacity-50";

export function Contact({ onBack }: ContactProps) {
  const { t } = useI18n();
  const c = t.contact;
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const { serviceId, templateId, publicKey } = EMAILJS;
    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS environment variables are missing.");
      toast.error(c.toast.unavailableTitle, {
        description: c.toast.unavailableDescription(EMAIL),
      });
      return;
    }

    setIsLoading(true);
    try {
      await emailjs.send(serviceId, templateId, formData, publicKey);
      toast.success(c.toast.successTitle, {
        description: c.toast.successDescription,
        duration: 5000,
      });
      setFormData(EMPTY_FORM);
    } catch (error) {
      console.error("Error sending email:", error);
      toast.error(c.toast.errorTitle, {
        description: c.toast.errorDescription(EMAIL),
        duration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SectionLayout
      id="contact"
      onBack={onBack}
      width="max-w-5xl"
      title={<AccentTitle value={c.title} />}
      subtitle={c.subtitle}
    >
      <div className="grid gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-8"
        >
          <div>
            <h3 className="mb-4 text-gray-100">{c.connectTitle}</h3>
            <p className="leading-relaxed text-gray-400">{c.connectText}</p>
          </div>

          <ul className="space-y-4">
            {SOCIAL_LINKS.map(({ icon: Icon, href, label, external }, index) => (
              <motion.li
                key={label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              >
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 text-gray-300 transition-colors hover:text-purple-400"
                >
                  <span className="rounded-lg border border-purple-500/20 bg-purple-500/10 p-3 transition-colors group-hover:border-purple-500/40 group-hover:bg-purple-500/20">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <span>{label}</span>
                </a>
              </motion.li>
            ))}
          </ul>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="space-y-2 border-t border-purple-500/20 pt-8 text-gray-400"
          >
            <div>
              <dt className="inline text-purple-400">{c.locationLabel}: </dt>
              <dd className="inline">{c.location}</dd>
            </div>
            <div>
              <dt className="inline text-purple-400">{c.responseLabel}: </dt>
              <dd className="inline">{c.response}</dd>
            </div>
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form
            onSubmit={handleSubmit}
            aria-busy={isLoading}
            className="relative space-y-6 rounded-lg border border-purple-500/20 bg-gradient-to-br from-purple-950/10 to-transparent p-8"
          >
            <GothicOrnament position="top-left" className="opacity-20" />
            <GothicOrnament position="bottom-right" className="opacity-20" />

            <div>
              <label htmlFor="from_name" className="mb-2 block text-gray-300">
                {c.form.name}
              </label>
              <input
                id="from_name"
                name="from_name"
                type="text"
                autoComplete="name"
                value={formData.from_name}
                onChange={handleChange}
                required
                disabled={isLoading}
                className={inputClass}
                placeholder={c.form.namePlaceholder}
              />
            </div>

            <div>
              <label htmlFor="from_email" className="mb-2 block text-gray-300">
                {c.form.email}
              </label>
              <input
                id="from_email"
                name="from_email"
                type="email"
                autoComplete="email"
                value={formData.from_email}
                onChange={handleChange}
                required
                disabled={isLoading}
                className={inputClass}
                placeholder={c.form.emailPlaceholder}
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-gray-300">
                {c.form.message}
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                disabled={isLoading}
                rows={5}
                className={`${inputClass} resize-none`}
                placeholder={c.form.messagePlaceholder}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="group flex w-full items-center justify-center gap-2 rounded-lg bg-purple-500 px-6 py-3 text-white shadow-lg shadow-purple-500/20 transition-colors hover:bg-purple-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-purple-500"
            >
              {isLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                  <span>{c.form.sending}</span>
                </>
              ) : (
                <>
                  <span>{c.form.send}</span>
                  <Send size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="mt-20 border-t border-purple-500/20 pt-8 text-center"
      >
        <p className="text-gray-400">
          {c.footer.builtWith} <span className="text-purple-400">♦</span> {c.footer.inspiredBy}
        </p>
        <p className="mt-2 text-gray-500">© {new Date().getFullYear()} Sebastian Gallego Loaiza</p>
      </motion.footer>
    </SectionLayout>
  );
}
