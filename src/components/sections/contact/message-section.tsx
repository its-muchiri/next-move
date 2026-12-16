import { Clock, ExternalLink, Mail, MessageCircle, Phone } from "lucide-react";
import { SectionContainer } from "@/components/layout/containers";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animation/reveal";
import { ContactForm } from "@/components/contact/contact-form";
import { contactPage } from "@/data/contact";
import { siteConfig } from "@/config/site";

/** Split layout: form (left) and direct channels (right). */
export function MessageSection() {
  const { form, channels } = contactPage;
  const socials = siteConfig.social.filter((s): s is { label: string; href: string } => !!s.href);
  return (
    <SectionContainer id="message" tone="cream" className="scroll-mt-14" aria-labelledby="message-title">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal variant="slideRight" className="lg:col-span-7">
          <div className="relative rounded-2xl border border-border bg-card p-6 shadow-lift sm:p-10">
            <SectionHeading id="message-title" eyebrow={form.eyebrow} title={form.title} description={form.description} />
            <div className="mt-10">
              <ContactForm />
            </div>
          </div>
        </Reveal>

        <Reveal variant="slideLeft" delay={0.1} className="lg:col-span-5">
          <aside aria-label={channels.title} className="surface-royal relative isolate overflow-hidden rounded-2xl p-8 sm:p-10">
            <span aria-hidden className="bg-board pointer-events-none absolute inset-0 -z-10 text-cream-50/[0.05] [background-size:56px_56px] [mask-image:linear-gradient(200deg,#000,transparent_70%)]" />
            <h2 className="font-serif text-headline font-semibold text-heading">{channels.title}</h2>
            <dl className="mt-8 space-y-7">
              <div className="flex gap-4">
                <Mail aria-hidden className="mt-0.5 size-5 shrink-0 text-ember-400" />
                <div>
                  <dt className="eyebrow text-[0.625rem] text-cream-200/70">Email</dt>
                  <dd className="mt-1 text-cream-50">
                    {siteConfig.contactEmail ? (
                      <a href={`mailto:${siteConfig.contactEmail}`} className="underline-offset-4 hover:underline">
                        {siteConfig.contactEmail}
                      </a>
                    ) : (
                      <span className="text-muted-foreground">{channels.emailPending}</span>
                    )}
                  </dd>
                </div>
              </div>
              {siteConfig.contactPhone ? (
                <div className="flex gap-4">
                  <Phone aria-hidden className="mt-0.5 size-5 shrink-0 text-ember-400" />
                  <div>
                    <dt className="eyebrow text-[0.625rem] text-cream-200/70">Phone</dt>
                    <dd className="notation mt-1 text-cream-50">
                      <a href={siteConfig.contactPhone.href} className="underline-offset-4 hover:underline">
                        {siteConfig.contactPhone.display}
                      </a>
                    </dd>
                  </div>
                </div>
              ) : null}
              <div className="flex gap-4">
                <Clock aria-hidden className="mt-0.5 size-5 shrink-0 text-ember-400" />
                <div>
                  <dt className="eyebrow text-[0.625rem] text-cream-200/70">{channels.responseTitle}</dt>
                  <dd className="mt-1 text-cream-50">{channels.response}</dd>
                  <dd className="notation mt-1 text-xs text-muted-foreground">{channels.hours}</dd>
                </div>
              </div>
              {socials.length ? (
                <div className="flex gap-4">
                  <MessageCircle aria-hidden className="mt-0.5 size-5 shrink-0 text-ember-400" />
                  <div>
                    <dt className="eyebrow text-[0.625rem] text-cream-200/70">Follow & play</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {socials.map((s) => (
                        <a
                          key={s.label}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-3 py-1.5 text-sm text-cream-50 transition-colors hover:bg-cream-50/10"
                        >
                          {s.label} <ExternalLink aria-hidden className="size-3.5" />
                        </a>
                      ))}
                    </dd>
                  </div>
                </div>
              ) : null}
            </dl>
          </aside>
        </Reveal>
      </div>
    </SectionContainer>
  );
}
