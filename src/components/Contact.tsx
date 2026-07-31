import { useState } from "react";
import type { FormEvent } from "react";
import { Reveal } from "./Reveal";
import {
  contactSection,
  buildWhatsAppLink,
  buildFormMessage,
  WHATSAPP_DISPLAY,
  EMAIL,
} from "@/content/site";
import { track } from "@/lib/track";

type FieldErrors = { name?: string; whatsapp?: string };

export const Contact = () => {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [copied, setCopied] = useState(false);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = contactSection.formNameError;
    const digits = whatsapp.replace(/\D/g, "");
    if (digits.length < 10) next.whatsapp = contactSection.formWhatsappError;
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    track("Lead", "Formulario Pedir Diagnostico");
    window.open(buildWhatsAppLink(buildFormMessage(name.trim(), company.trim())), "_blank");
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-md border bg-tinta/60 px-4 py-3 text-gelo placeholder:text-neblina/50 outline-none transition-colors duration-micro ease-marin focus:border-sinal ${
      hasError ? "border-erro" : "border-linha"
    }`;

  return (
    <section id="contato" className="py-16 md:py-24">
      <div className="container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">
            {contactSection.title}{" "}
            <span className="text-sinal">{contactSection.titleHighlight}</span>
          </h2>
          <p className="mt-6 text-lg text-neblina md:text-xl">
            {contactSection.whatsappLabel}{" "}
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("Contact", "Contact Numero Destaque")}
              className="font-mono font-semibold text-sinal underline-offset-4 hover:underline"
            >
              {WHATSAPP_DISPLAY}
            </a>
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-linha bg-painel p-6 md:p-8"
            >
              <h3 className="font-display text-2xl font-semibold">{contactSection.formTitle}</h3>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm text-neblina">
                    {contactSection.formName} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={contactSection.formNamePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={inputClass(Boolean(errors.name))}
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-sm text-erro">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-company" className="mb-1.5 block text-sm text-neblina">
                    {contactSection.formCompany}
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={contactSection.formCompanyPlaceholder}
                    className={inputClass(false)}
                  />
                </div>

                <div>
                  <label htmlFor="contact-whatsapp" className="mb-1.5 block text-sm text-neblina">
                    {contactSection.formWhatsapp} *
                  </label>
                  <input
                    id="contact-whatsapp"
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder={contactSection.formWhatsappPlaceholder}
                    aria-invalid={Boolean(errors.whatsapp)}
                    aria-describedby={errors.whatsapp ? "contact-whatsapp-error" : undefined}
                    className={inputClass(Boolean(errors.whatsapp))}
                  />
                  {errors.whatsapp && (
                    <p id="contact-whatsapp-error" role="alert" className="mt-1.5 text-sm text-erro">
                      {errors.whatsapp}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-sinal py-4 text-base font-semibold text-sinal-escuro transition-transform duration-micro ease-marin hover:scale-[1.01] active:scale-[0.99]"
                >
                  {contactSection.formSubmit}
                </button>
                <p className="text-xs text-neblina/80">{contactSection.formHint}</p>
                <p className="text-xs text-neblina/60">{contactSection.lgpd}</p>
              </div>
            </form>
          </Reveal>

          <Reveal delay={0.12} className="flex flex-col justify-center">
            <h3 className="font-display text-2xl font-semibold">{contactSection.infoTitle}</h3>
            <p className="mt-3 text-neblina">{contactSection.infoDescription}</p>

            <div className="mt-8 space-y-3">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("Contact", "Contact Info WhatsApp")}
                className="flex items-center justify-between rounded-lg border border-linha bg-painel px-5 py-4 transition-all duration-micro ease-marin hover:-translate-y-0.5 hover:border-sinal/50"
              >
                <div>
                  <div className="text-sm text-neblina">WhatsApp</div>
                  <div className="font-mono font-medium">{WHATSAPP_DISPLAY}</div>
                </div>
                <span aria-hidden="true" className="text-sinal">→</span>
              </a>

              <div className="flex items-center justify-between gap-3 rounded-lg border border-linha bg-painel px-5 py-4">
                <div className="min-w-0">
                  <div className="text-sm text-neblina">E-mail</div>
                  <div className="truncate font-mono font-medium">{EMAIL}</div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="rounded-md border border-linha px-3 py-1.5 text-xs text-neblina transition-colors duration-micro ease-marin hover:border-sinal/50 hover:text-gelo"
                  >
                    {copied ? contactSection.copiedEmail : contactSection.copyEmail}
                  </button>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="rounded-md border border-linha px-3 py-1.5 text-xs text-neblina transition-colors duration-micro ease-marin hover:border-sinal/50 hover:text-gelo"
                  >
                    {contactSection.sendEmail}
                  </a>
                </div>
              </div>

              <div className="rounded-lg border border-linha bg-painel px-5 py-4">
                <div className="text-sm text-neblina">Localização</div>
                <div className="font-medium">{contactSection.location}</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
