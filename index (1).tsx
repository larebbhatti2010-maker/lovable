import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Baby, Clock, MapPin, Phone, Pill } from "lucide-react";
import welcomeImage from "@/assets/clinic-welcome.jpg";
import { CtaButtons } from "@/components/site/CtaButtons";
import { EmergencyNote } from "@/components/site/EmergencyNote";
import { Placeholder } from "@/components/site/Placeholder";
import { site, telHref } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Al Shifa Pharmacy & Child Care Clinic — Caring for local families" },
      {
        name: "description",
        content:
          "Welcome to Al Shifa Pharmacy & Child Care Clinic. Learn about our pharmacy and child care clinic, find us, and request an appointment.",
      },
      { property: "og:title", content: "Al Shifa Pharmacy & Child Care Clinic" },
      {
        property: "og:description",
        content: "A friendly neighbourhood pharmacy and child care clinic for local families.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="bg-tint">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:py-20">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-sm font-semibold text-accent-foreground">
              Pharmacy · Child Care Clinic
            </p>
            <h1 className="text-4xl font-semibold text-foreground sm:text-5xl">
              Al Shifa Pharmacy &amp; <span className="text-primary">Child Care Clinic</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground sm:text-xl">
              Welcome! We're a neighbourhood pharmacy and child care clinic here for local
              families. Get in touch with a question, or send us a request for an appointment and
              we'll get back to you.
            </p>
            <CtaButtons className="mt-8" />
          </div>
          <div className="relative">
            <img
              src={welcomeImage}
              alt="A bright, welcoming pharmacy counter and children's waiting area with plants and toys"
              width={1536}
              height={1024}
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft"
            />
            <p className="mt-2 text-xs text-muted-foreground">Illustrative image.</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 pt-8">
        <EmergencyNote />
      </div>

      <section aria-labelledby="what-we-offer" className="mx-auto max-w-6xl px-5 py-14">
        <h2 id="what-we-offer" className="text-2xl font-semibold text-foreground sm:text-3xl">
          How we can help
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <ServiceCard
            to="/pharmacy"
            icon={<Pill className="size-6" aria-hidden="true" />}
            title="Pharmacy"
            text="Find out about our pharmacy services and how to reach the pharmacy team."
          />
          <ServiceCard
            to="/child-care"
            icon={<Baby className="size-6" aria-hidden="true" />}
            title="Child Care Clinic"
            text="Learn about our child care clinic and how to request a visit for your child."
          />
        </div>
      </section>

      <section aria-labelledby="visit-us" className="border-y border-border bg-muted">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 id="visit-us" className="text-2xl font-semibold text-foreground sm:text-3xl">
            Visit or call us
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <InfoCard icon={<Clock className="size-5" aria-hidden="true" />} title="Opening hours">
              {site.hours ? (
                <ul className="space-y-1">
                  {site.hours.map((h) => (
                    <li key={h.days}>
                      <span className="font-semibold">{h.days}:</span> {h.time}
                    </li>
                  ))}
                </ul>
              ) : (
                <Placeholder inline label="Add hours" />
              )}
            </InfoCard>
            <InfoCard icon={<MapPin className="size-5" aria-hidden="true" />} title="Location">
              {site.address ?? <Placeholder inline label="Add address or map link" />}
            </InfoCard>
            <InfoCard icon={<Phone className="size-5" aria-hidden="true" />} title="Phone">
              {site.phone ? (
                <a href={telHref(site.phone)} className="font-semibold text-primary underline-offset-4 hover:underline">
                  {site.phone}
                </a>
              ) : (
                <Placeholder inline label="Add phone" />
              )}
            </InfoCard>
          </div>
          <Link
            to="/visit"
            className="mt-6 inline-flex min-h-12 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
          >
            Hours, location and directions <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="rounded-3xl bg-primary px-6 py-10 text-primary-foreground sm:px-10">
          <h2 className="text-2xl font-semibold sm:text-3xl">Would you like to book a visit?</h2>
          <p className="mt-3 max-w-2xl text-lg opacity-90">
            Send us an appointment request with your preferred date and time. It's a request only
            — we'll contact you to confirm.
          </p>
          <Link
            to="/appointment"
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-background px-6 font-semibold text-primary hover:bg-secondary"
          >
            Request an Appointment <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

function ServiceCard({
  to,
  icon,
  title,
  text,
}: {
  to: "/pharmacy" | "/child-care";
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <Link
      to={to}
      className="group flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 transition-shadow hover:shadow-soft sm:p-8"
    >
      <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
        {icon}
      </span>
      <span>
        <span className="block font-display text-xl font-semibold text-foreground">{title}</span>
        <span className="mt-2 block text-base text-muted-foreground">{text}</span>
      </span>
      <span className="mt-auto inline-flex items-center gap-2 font-semibold text-primary">
        Learn more
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="flex items-center gap-2 text-primary">
        {icon}
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      </div>
      <div className="mt-3 text-base text-foreground">{children}</div>
    </div>
  );
}
