import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Send, LoaderCircle, ArrowUpRight } from "lucide-react";
import { contactInfo, content } from "../data/contactFormData.js";
import Toast from "./Toast.jsx";
import FormField from "./FormField.jsx";
import { useToast } from "../hooks/useToast.js";

const iconMap = { mail: Mail, phone: Phone, "map-pin": MapPin };
const initialValues = { name: "", email: "", subject: "", phone: "", message: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  else if (values.name.trim().length < 2) errors.name = "Name must be at least 2 characters.";

  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
  errors.email = "Enter a valid email address.";
  if (!values.subject.trim()) errors.subject = "Subject is required.";
  if (!values.message.trim()) errors.message = "Message is required.";
  else if (values.message.trim().length < 10) errors.message = "Message must be at least 10 characters.";
  else if (values.message.length > content.characterLimit) errors.message = `Message cannot exceed ${content.characterLimit} characters.`;
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [sending, setSending] = useState(false);
  const { toasts, showToast, removeToast } = useToast();

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const missingConfig = !serviceId || !templateId || !publicKey;
  
  console.log("Service ID:", serviceId);
  console.log("Template ID:", templateId);
  console.log("Public Key:", publicKey ? "Present" : "Missing");

  function handleChange(event) {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validate(next));
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((previous) => ({ ...previous, [name]: true }));
    setErrors(validate(values));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setTouched({ name: true, email: true, subject: true, phone: true, message: true });

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) {
      showToast(content.toast.validation, "error");
      return;
    }
    if (missingConfig) {
      showToast(content.toast.setup, "error");
      return;
    }

    setSending(true);
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name,
          from_email: values.email,
          subject: values.subject,
          phone: values.phone || "Not provided",
          message: values.message,
        },
        { publicKey }
      );
      showToast(content.toast.success, "success");
      setValues(initialValues);
      setErrors({});
      setTouched({});
    } catch (error) {
      console.error("EmailJS send failed:", error);
      showToast(error?.text || content.toast.failure, "error");
    } finally {
      setSending(false);
    }
  }

  const fieldClass = (name) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:ring-4 focus:ring-violet-100 ${
      touched[name] && errors[name]
        ? "border-red-400 focus:border-red-400"
        : "border-gray-200 focus:border-violet-500"
    }`;

  return (
    <main className="min-h-screen px-5 py-16 sm:px-8 lg:py-24">
      <section className="mx-auto max-w-6xl">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="pt-4">
            <span className="inline-flex rounded-full bg-violet-100 px-4 py-2 text-xs font-bold tracking-widest text-violet-700">
              {content.eyebrow}
            </span>
            <h1 className="mt-6 max-w-xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {content.heading}
            </h1>
            <p className="mt-6 max-w-lg leading-8 text-gray-500">{content.description}</p>

            <div className="mt-10 space-y-4">
              {contactInfo.map((item) => {
                const Icon = iconMap[item.icon];
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.icon === "map-pin" ? "_blank" : undefined}
                    rel={item.icon === "map-pin" ? "noreferrer" : undefined}
                    className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-xs text-gray-400">{item.label}</span>
                      <span className="mt-1 block font-semibold">{item.value}</span>
                    </span>
                    <ArrowUpRight size={18} className="text-gray-400" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-200/50 sm:p-9">
            <h2 className="text-2xl font-bold">{content.cardTitle}</h2>
            <p className="mt-2 text-sm text-gray-500">{content.cardDescription}</p>

            {missingConfig && (
              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                {content.setupNotice}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField id="name" label={content.labels.name} required error={errors.name} touched={touched.name}>
                  <input id="name" name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} placeholder={content.placeholders.name} className={fieldClass("name")} disabled={sending} autoComplete="name" />
                </FormField>
                <FormField id="email" label={content.labels.email} required error={errors.email} touched={touched.email}>
                  <input id="email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} placeholder={content.placeholders.email} className={fieldClass("email")} disabled={sending} autoComplete="email" />
                </FormField>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <FormField id="subject" label={content.labels.subject} required error={errors.subject} touched={touched.subject}>
                  <input id="subject" name="subject" value={values.subject} onChange={handleChange} onBlur={handleBlur} placeholder={content.placeholders.subject} className={fieldClass("subject")} disabled={sending} />
                </FormField>
                <FormField id="phone" label={content.labels.phone} error={errors.phone} touched={touched.phone}>
                  <input id="phone" name="phone" type="tel" value={values.phone} onChange={handleChange} onBlur={handleBlur} placeholder={content.placeholders.phone} className={fieldClass("phone")} disabled={sending} autoComplete="tel" />
                </FormField>
              </div>

              <FormField id="message" label={content.labels.message} required error={errors.message} touched={touched.message}>
                <textarea id="message" name="message" rows={5} maxLength={content.characterLimit} value={values.message} onChange={handleChange} onBlur={handleBlur} placeholder={content.placeholders.message} className={fieldClass("message")} disabled={sending} />
                <div className="mt-2 flex justify-end text-xs text-gray-400" aria-live="polite">
                  {values.message.length}/{content.characterLimit}
                </div>
              </FormField>

              <button type="submit" disabled={sending || missingConfig} className="flex w-full items-center justify-center gap-3 rounded-xl bg-violet-600 px-6 py-4 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60">
                {sending ? <><LoaderCircle className="animate-spin" size={20} />{content.sendingLabel}</> : <><Send size={18} />{content.buttonText}</>}
              </button>
              <p className="text-center text-xs text-gray-400">{content.footer}</p>
            </form>
          </div>
        </div>
      </section>

      <div className="fixed bottom-5 right-5 z-50 flex w-[calc(100%-40px)] max-w-sm flex-col gap-3">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
        ))}
      </div>
    </main>
  );
}