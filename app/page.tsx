import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { Header } from "@/components/Header";
import { SectionHeading } from "@/components/SectionHeading";

const phone = "+92 4235170702";
const phoneHref = "tel:+924235170702";
const whatsappNumber = "+92 314 4629022";
const whatsappHref = "https://wa.me/923144629022";
const directionsHref = "https://maps.app.goo.gl/2vUzqFXKzsSaMZsj6";
const address =
  "45-A Khayaban-e-Firdousi, Block A, Phase 1, Johar Town, Lahore, 54600, Pakistan";
const imageVersion = "v=2";

function imageSrc(path: string) {
  return `${path}?${imageVersion}`;
}

const services = [
  {
    title: "Bridal Makeup",
    accent: "For nikkah, barat, walima, and receptions",
    description:
      "Refined bridal looks with balanced coverage, soft glamour, and a graceful finish for wedding events."
  },
  {
    title: "Party Makeup",
    accent: "For engagements, dinners, and family events",
    description:
      "Polished makeup for family functions, dinners, engagements, and special celebrations."
  },
  {
    title: "Hair Styling",
    accent: "Blow-dries, curls, buns, and event styling",
    description:
      "Elegant blow-dries, curls, buns, and event styling shaped around your outfit and occasion."
  },
  {
    title: "Hair Cutting",
    accent: "Fresh, wearable salon finishing",
    description:
      "Fresh trims and flattering cuts with a clean salon finish for everyday confidence."
  },
  {
    title: "Facial & Skin Care",
    accent: "Self-care before events or regular visits",
    description:
      "Relaxing facial care and skin treatments designed to refresh, brighten, and soften."
  },
  {
    title: "Manicure & Pedicure",
    accent: "Neat, polished hand and foot care",
    description:
      "Neat nail grooming and hand-foot care for a polished, well-kept look."
  },
  {
    title: "Waxing & Threading",
    accent: "Clean grooming and precise brows",
    description:
      "Precise grooming services for smooth skin and beautifully shaped brows."
  },
  {
    title: "Mehndi / Henna",
    accent: "For brides, families, and festive occasions",
    description:
      "Delicate henna detailing for brides, festive days, and family occasions."
  }
];

const trustSignals = [
  { value: "Johar Town", label: "Convenient Lahore location" },
  { value: "Bridal Focus", label: "Consultation-led occasion looks" },
  { value: "Fast Booking", label: "Call or WhatsApp inquiry" }
];

const bookingSteps = [
  {
    title: "Share Your Event",
    description:
      "Send your event date, service needs, and preferred appointment time."
  },
  {
    title: "Discuss the Look",
    description:
      "Talk through your outfit, finish, hair styling, and bridal or party makeup preferences."
  },
  {
    title: "Visit the Studio",
    description:
      "Use the directions link to reach the salon in Block A, Phase 1, Johar Town."
  }
];

const galleryItems = [
  { src: imageSrc("/images/bridal-1.jpg"), caption: "Bridal Makeup" },
  { src: imageSrc("/images/bridal-2.jpg"), caption: "Photography-Ready Bridal Look" },
  { src: imageSrc("/images/makeup-1.jpg"), caption: "Party Look" },
  { src: imageSrc("/images/hair-1.jpg"), caption: "Hair Styling" },
  { src: imageSrc("/images/salon-interior.jpg"), caption: "Salon Interior" },
  { src: imageSrc("/images/gallery-1.jpg"), caption: "Mehndi" },
  { src: imageSrc("/images/gallery-2.jpg"), caption: "Skin Care" },
  { src: imageSrc("/images/gallery-3.jpg"), caption: "Beauty Care" }
];

const choices = [
  {
    title: "Bridal-focused expertise",
    description:
      "Looks are planned around the event, outfit, photography, and comfort."
  },
  {
    title: "Convenient Johar Town location",
    description:
      "Easy to find in Block A, Phase 1, with Google Maps directions ready."
  },
  {
    title: "Friendly salon environment",
    description:
      "A welcoming setting for brides, families, and regular beauty appointments."
  },
  {
    title: "Personalized beauty services",
    description:
      "Each service is shaped around your occasion, preferences, and schedule."
  }
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: "Hamna's Beauty Salon & Bridal Studio",
  image: "/images/hero-salon.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "45-A Khayaban-e-Firdousi, Block A, Phase 1",
    addressLocality: "Johar Town, Lahore",
    postalCode: "54600",
    addressCountry: "PK"
  },
  telephone: "+924235170702",
  url: directionsHref,
  hasMap: directionsHref,
  areaServed: ["Johar Town", "Lahore"],
  sameAs: [directionsHref],
  makesOffer: services.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.title,
      description: service.description
    }
  })),
  priceRange: "$$"
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Header />
      <main className="pb-20 lg:pb-0">
        <section id="home" className="relative overflow-hidden pt-8 sm:pt-12 lg:pt-14">
          <div className="section-shell grid items-center gap-10 pb-14 lg:grid-cols-[0.98fr_1.02fr] lg:pb-20">
            <div className="relative z-10 min-w-0">
              <div className="mb-5 inline-flex max-w-full rounded-full border border-rose/20 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-rose shadow-sm sm:tracking-[0.16em]">
                <span className="sm:hidden">Johar Town bridal salon</span>
                <span className="hidden sm:inline">
                  Beauty salon in Johar Town | Bridal studio in Lahore
                </span>
              </div>
              <h1 className="max-w-2xl break-words font-display text-[2.55rem] leading-[1.06] text-charcoal sm:text-5xl md:text-6xl">
                Bridal Beauty
                <span className="block text-[2.35rem] text-rose sm:text-5xl md:text-6xl">
                  Designed for Your Moment
                </span>
                <span className="mt-4 block text-2xl leading-tight text-charcoal/80 sm:text-3xl md:text-4xl">
                  in Johar Town, Lahore
                </span>
              </h1>
              <p className="sr-only">
                Elegant Beauty & Bridal Makeovers in Johar Town, Lahore
              </p>
              <p className="mt-6 w-full max-w-xl text-base leading-8 text-charcoal/75 sm:text-lg">
                Hamna&apos;s Beauty Salon & Bridal Studio offers bridal makeup in
                Lahore, party makeup, hair styling, skin care, and beauty salon
                services with a calm, polished studio experience.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href={whatsappHref} target="_blank" rel="noreferrer">
                  WhatsApp Booking
                </ButtonLink>
                <ButtonLink href={phoneHref} variant="secondary">
                  Call Now
                </ButtonLink>
                <ButtonLink
                  href={directionsHref}
                  target="_blank"
                  rel="noreferrer"
                  variant="ghost"
                  className="border border-transparent bg-transparent"
                >
                  Get Directions
                </ButtonLink>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {trustSignals.map((signal) => (
                  <div
                    key={signal.value}
                    className="rounded-2xl border border-rose/20 bg-white/75 p-4 shadow-sm"
                  >
                    <p className="font-display text-xl text-charcoal">
                      {signal.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/60">
                      {signal.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-w-0">
              <div className="absolute -left-6 top-8 h-28 w-28 rounded-full border border-champagne/70" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white p-3 shadow-soft">
                <Image
                  src={imageSrc("/images/hero-salon.jpg")}
                  alt="Elegant bridal beauty salon interior with vanity lighting"
                  width={860}
                  height={980}
                  priority
                  className="h-[390px] w-full rounded-[1.55rem] object-cover object-center sm:h-[560px]"
                />
                <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-white/40 bg-ivory/95 p-5 shadow-soft backdrop-blur sm:bottom-7 sm:left-7 sm:right-7">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose">
                    Bridal | Party | Hair | Skin
                  </p>
                  <p className="mt-2 font-display text-2xl text-charcoal sm:text-3xl">
                    Hamna&apos;s Beauty Salon
                  </p>
                  <p className="mt-2 text-sm leading-6 text-charcoal/70">
                    Call or WhatsApp to inquire about salon appointments and
                    bridal bookings in Johar Town.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="bg-white/70 py-16 sm:py-20">
          <div className="section-shell">
            <SectionHeading
              eyebrow="Services"
              title="Salon Services for Weddings, Events, and Self-Care"
              description="A complete beauty salon in Lahore for bridal appointments, event makeup, hair, skin, henna, and grooming services."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="group flex min-h-64 flex-col rounded-3xl border border-rose/10 bg-ivory/90 p-6 shadow-sm transition hover:-translate-y-1 hover:border-rose/30 hover:shadow-soft"
                >
                  <div className="mb-5 h-1.5 w-16 rounded-full bg-gradient-to-r from-rose via-champagne to-sage" />
                  <h3 className="font-display text-2xl text-charcoal">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-rose">
                    {service.accent}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-charcoal/70">
                    {service.description}
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring mt-auto inline-flex pt-5 text-sm font-bold text-charcoal transition hover:text-rose"
                  >
                    Ask on WhatsApp
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="section-shell rounded-[2rem] border border-rose/20 bg-charcoal p-6 text-ivory shadow-soft sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-champagne">
                  Easy Booking
                </p>
                <h2 className="font-display text-3xl leading-tight sm:text-4xl">
                  Plan Your Visit in Three Simple Steps
                </h2>
                <p className="mt-4 text-sm leading-7 text-ivory/75 sm:text-base">
                  A clear inquiry flow helps brides and salon customers get the
                  right service information quickly.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {bookingSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-3xl border border-ivory/20 bg-ivory/10 p-5"
                  >
                    <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-champagne text-sm font-bold text-charcoal">
                      {index + 1}
                    </div>
                    <h3 className="font-display text-2xl text-ivory">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-ivory/70">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="bridal" className="py-16 sm:py-20">
          <div className="section-shell grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="grid grid-cols-2 gap-4">
              <Image
                src={imageSrc("/images/bridal-1.jpg")}
                alt="Bridal makeup look with soft elegant finish"
                width={520}
                height={650}
                className="h-72 rounded-3xl object-cover shadow-soft sm:h-96"
              />
              <Image
                src={imageSrc("/images/bridal-2.jpg")}
                alt="Detailed bridal beauty look for wedding day"
                width={520}
                height={650}
                className="mt-10 h-72 rounded-3xl object-cover shadow-soft sm:h-96"
              />
            </div>
            <div className="rounded-[2rem] border border-rose/20 bg-white/75 p-7 shadow-soft sm:p-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-rose">
                Bridal Studio
              </p>
              <h2 className="font-display text-3xl leading-tight text-charcoal sm:text-5xl">
                Bridal Looks for Your Special Day
              </h2>
              <p className="mt-5 text-base leading-8 text-charcoal/70 sm:text-lg">
                From consultation to final touch-up, every bridal look is shaped
                to feel confident, elegant, and personal. The focus is on
                long-lasting makeup, balanced detail, and a finish that looks
                graceful in person and beautiful in photographs.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  "Customized bridal look",
                  "Long-lasting finish",
                  "Elegant photography-ready makeup"
                ].map((feature) => (
                  <div
                    key={feature}
                    className="rounded-2xl border border-champagne/40 bg-ivory p-4 text-sm font-semibold leading-6 text-charcoal/80"
                  >
                    {feature}
                  </div>
                ))}
              </div>
              <ButtonLink href={phoneHref} className="mt-8">
                Call to Discuss Bridal Booking
              </ButtonLink>
            </div>
          </div>
        </section>

        <section id="gallery" className="bg-linen/70 py-16 sm:py-20">
          <div className="section-shell">
            <SectionHeading
              eyebrow="Gallery"
              title="A Glimpse of Bridal Beauty, Hair, Skin, and Salon Care"
              description="Soft bridal finishes, party looks, salon details, and beauty care inspiration for customers in Lahore."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Replace these placeholder images with real photos from the Google Business Profile. */}
              {galleryItems.map((item, index) => (
                <figure
                  key={item.src}
                  className={`group overflow-hidden rounded-3xl border border-white/70 bg-white shadow-sm ${
                    index === 0 || index === 4 ? "sm:row-span-2" : ""
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={`${item.caption} at Hamna's Beauty Salon & Bridal Studio`}
                    width={520}
                    height={650}
                    className={`w-full object-cover transition duration-500 group-hover:scale-105 ${
                      index === 0 || index === 4 ? "h-96" : "h-56"
                    }`}
                  />
                  <figcaption className="px-5 py-4 text-sm font-semibold text-charcoal/75">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-16 sm:py-20">
          <div className="section-shell grid gap-10 lg:grid-cols-[1fr_0.92fr]">
            <div>
              <SectionHeading
                align="left"
                eyebrow="About"
                title="An Elegant Salon Experience in Johar Town"
              />
              <p className="max-w-3xl text-lg leading-9 text-charcoal/75">
                Hamna&apos;s Beauty Salon & Bridal Studio is a beauty salon
                located in Johar Town, Lahore, offering salon and bridal
                services in a welcoming, elegant environment. Whether you are
                preparing for your wedding day, a family event, or a regular
                self-care appointment, the salon provides beauty services
                designed to help you look and feel your best.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {choices.map((choice) => (
                <div
                  key={choice.title}
                  className="rounded-3xl border border-rose/20 bg-white/75 p-6 shadow-sm"
                >
                  <div className="mb-5 h-10 w-10 rounded-full bg-gradient-to-br from-blush to-champagne" />
                  <h3 className="font-display text-2xl text-charcoal">
                    {choice.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-charcoal/70">
                    {choice.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-charcoal py-16 text-ivory sm:py-20">
          <div className="section-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-champagne">
                Contact
              </p>
              <h2 className="font-display text-3xl leading-tight sm:text-5xl">
                Book Your Salon Visit or Bridal Consultation
              </h2>
              <p className="mt-5 text-base leading-8 text-ivory/75 sm:text-lg">
                Call, message on WhatsApp, or open directions to visit Hamna&apos;s
                Beauty Salon & Bridal Studio in Johar Town, Lahore.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href={whatsappHref} target="_blank" rel="noreferrer" variant="light">
                  WhatsApp Inquiry
                </ButtonLink>
                <ButtonLink href={phoneHref} variant="light">
                  Click to Call
                </ButtonLink>
                <ButtonLink href={directionsHref} target="_blank" rel="noreferrer" variant="darkOutline">
                  Get Directions
                </ButtonLink>
              </div>
              <div className="mt-8 rounded-3xl border border-ivory/20 bg-ivory/10 p-5">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-champagne">
                  For faster booking
                </p>
                <p className="mt-3 text-sm leading-7 text-ivory/75">
                  Share your event date, service type, preferred time, and any
                  bridal look inspiration when you call or message.
                </p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-ivory/20 bg-ivory/10 p-6 shadow-soft backdrop-blur">
              <div className="grid gap-5 sm:grid-cols-2">
                <Info label="Business" value="Hamna's Beauty Salon & Bridal Studio" />
                <Info label="Category" value="Beauty Salon" />
                <Info label="Phone" value={phone} href={phoneHref} />
                <Info label="WhatsApp" value={whatsappNumber} href={whatsappHref} />
                <Info label="Address" value={address} href={directionsHref} />
              </div>
              <a
                href={directionsHref}
                target="_blank"
                rel="noreferrer"
                className="focus-ring mt-6 block overflow-hidden rounded-3xl border border-champagne/40 bg-gradient-to-br from-ivory via-petal to-champagne/75 p-6 text-charcoal transition hover:-translate-y-0.5"
              >
                <div className="flex min-h-56 flex-col justify-between rounded-2xl border border-rose/20 bg-white/60 p-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose">
                      Map & Directions
                    </p>
                    <p className="mt-3 font-display text-3xl">
                      Johar Town, Lahore
                    </p>
                    <p className="mt-3 text-sm font-semibold leading-7 text-charcoal/70">
                      45-A Khayaban-e-Firdousi, Block A, Phase 1
                    </p>
                  </div>
                  <span className="text-sm font-bold text-charcoal">
                    Open Google Maps
                  </span>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#211b1d] pb-28 pt-10 text-ivory lg:pb-10">
        <div className="section-shell grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-display text-2xl text-ivory">
              Hamna&apos;s Beauty Salon & Bridal Studio
            </p>
            <p className="mt-3 max-w-xl text-sm leading-7 text-ivory/75">{address}</p>
            <p className="mt-2 text-sm text-ivory/75">{phone}</p>
          </div>
          <div className="flex flex-wrap items-start gap-3 md:justify-end">
            {["Home", "Services", "Bridal", "Gallery", "About", "Contact"].map(
              (link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="focus-ring rounded-full px-3 py-2 text-sm font-semibold text-ivory/75 transition hover:bg-ivory/10 hover:text-ivory"
                >
                  {link}
                </a>
              )
            )}
          </div>
        </div>
        <div className="section-shell mt-8 border-t border-ivory/10 pt-6 text-sm text-ivory/70">
          &copy; {new Date().getFullYear()} Hamna&apos;s Beauty Salon & Bridal Studio. All rights reserved.
        </div>
      </footer>
      <StickyMobileCTA />
    </>
  );
}

function Info({
  label,
  value,
  href
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="block text-xs font-bold uppercase tracking-[0.22em] text-champagne">
        {label}
      </span>
      <span className="mt-2 block text-sm font-semibold leading-7 text-ivory/80">
        {value}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        className="focus-ring rounded-2xl border border-ivory/20 bg-ivory/10 p-5 transition hover:bg-ivory/20"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="rounded-2xl border border-ivory/20 bg-ivory/10 p-5">
      {content}
    </div>
  );
}

function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-rose/20 bg-ivory/95 px-4 py-3 shadow-[0_-18px_40px_rgba(44,37,39,0.12)] backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={phoneHref}
          className="focus-ring inline-flex min-h-12 items-center justify-center rounded-full bg-charcoal px-4 text-sm font-bold text-ivory shadow-glow"
        >
          Call Now
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="focus-ring inline-flex min-h-12 items-center justify-center rounded-full border border-rose/30 bg-white px-4 text-sm font-bold text-charcoal shadow-sm"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
