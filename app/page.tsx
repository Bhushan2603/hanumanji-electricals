import type React from "react"
import { Bolt, Cable, ShieldCheck, Wrench, Building2, Phone, Mail, MapPin, ClipboardCheck } from "lucide-react"
import { ReactNode } from "react";
import {
  BriefcaseIcon,
  Building2Icon,
  UsersIcon,
  ZapIcon,
  PhoneCallIcon,
  MapPinIcon,
} from "lucide-react"

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium">
      {children}
    </span>
  )
}

function Stat({
  value,
  label,
  icon,
}: {
  value: string
  label: string
  icon?: ReactNode
}) {
  return (
    <div className="text-center text-white">
      {icon && <div className="flex justify-center mb-2 text-xl">{icon}</div>}
      <div className="text-2xl font-semibold">{value}</div>
      <div className="text-sm opacity-80">{label}</div>
    </div>
  )
}


function Section({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="w-full max-w-5xl mx-auto px-4 py-10">
      <h2 className="text-balance font-heading text-2xl md:text-3xl font-semibold text-foreground mb-6">{title}</h2>
      {children}
    </section>
  )
}

const coreBullets = [
  "HT/LT Breaker, ACB, VCB, RMU services",
  "Protection Relay Testing (Primary/Secondary)",
  "Cable Fault Finding & Termination",
  "GOD Switch Installation",
  "Transformer Installation & Testing",
  "Earthing Installation & Testing",
]

const services = [
  {
    icon: <ShieldCheck className="h-5 w-5 text-accent" aria-hidden="true" />,
    title: "Protection Relay Testing",
    desc: "Primary/Secondary injection testing for all protection relays.",
  },
  {
    icon: <Cable className="h-5 w-5 text-accent" aria-hidden="true" />,
    title: "Cable Fault Finding",
    desc: "HT/LT fault location, termination and reliable cable joint works.",
  },
  {
    icon: <Bolt className="h-5 w-5 text-accent" aria-hidden="true" />,
    title: "HT/LT Switchgear",
    desc: "ACB, MOCB, VCB, SF6 & RMU servicing, maintenance and retrofitting.",
  },
  {
    icon: <Wrench className="h-5 w-5 text-accent" aria-hidden="true" />,
    title: "Panels & Retrofitting",
    desc: "PCC, MCC, APFC, Star-Delta, Synchronizing, HTMC, CSS modifications.",
  },
  {
    icon: <Building2 className="h-5 w-5 text-accent" aria-hidden="true" />,
    title: "SITC & Commissioning",
    desc: "Supply, Installation, Testing & Commissioning of HT/LT equipment.",
  },
  {
    icon: <ClipboardCheck className="h-5 w-5 text-accent" aria-hidden="true" />,
    title: "Testing & Reports",
    desc: "HV testing, RMU coupling & commissioning, oil filtration, leak attending.",
  },
]

export default function Page() {
  return (
    <main className="font-sans">
      {/* HERO */}
      <header className="bg-primary text-primary-foreground">
        <div className="w-full max-w-5xl mx-auto px-4 py-12 md:py-16">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-hanumanji-electricals.jpeg"
                alt="Hanumanji Electricals logo"
                className="h-9 w-auto rounded-sm bg-white/90 p-1"
              />
              <div>
                <p className="font-heading text-base leading-none">Hanumanji Electricals</p>
                <p className="text-xs text-primary-foreground/80">IndiaMART Verified • GST: 24EIZPP5996K1ZW</p>
              </div>
            </div>
            <a
              href="https://IndiaMART.in/GJYP9w1Q"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/20 bg-primary/20 hover:bg-primary/25 text-primary-foreground px-3 py-2"
            >
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              View Catalog
            </a>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10">
            <div className="flex-1">
              <p className="uppercase tracking-widest text-xs text-accent mb-2">Hanumanji Electricals</p>
              <h1 className="font-heading text-balance text-3xl md:text-5xl font-extrabold leading-tight">
                Electrical Installation & Testing Services
              </h1>
              <p className="text-pretty text-primary-foreground/85 mt-3 md:text-lg">
                HT/LT switchgears, relay testing, cable faults, panels, commissioning — done right the first time.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {coreBullets.map((b) => (
                  <Badge key={b}>{b}</Badge>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://IndiaMART.in/GJYP9w1Q"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-primary text-primary-foreground px-4 py-2 hover:opacity-90"
                >
                  <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                  View Catalog
                </a>
                <a
                  href="tel:+918160606466"
                  className="inline-flex items-center gap-2 rounded-md bg-primary-foreground text-primary px-4 py-2 hover:opacity-90"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call +91 8160606466
                </a>
                <a
                  href="https://wa.me/918160606466"
                  className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/20 bg-primary/20 hover:bg-primary/25 text-primary-foreground px-4 py-2"
                >
                  <Bolt className="h-4 w-4" aria-hidden="true" />
                  Get Quote on WhatsApp
                </a>
                <a
                  href="mailto:hanumanjielectricals@gmail.com"
                  className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/20 bg-primary/20 hover:bg-primary/25 text-primary-foreground px-4 py-2"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Us
                </a>
              </div>
            </div>
            <div className="w-full max-w-[220px] md:max-w-[260px] shrink-0">
              <div className="rounded-lg overflow-hidden ring-1 ring-primary-foreground/10 bg-card">
                <img
                  src="/images/owner-rohit-patil.jpg"
                  alt="Owner Rohit Patil - Hanumanji Electricals"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="mt-3">
                <p className="text-sm text-primary-foreground/75">Owner</p>
                <p className="font-heading font-semibold">Rohit Patil</p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 md:grid-cols-6 gap-4">
            <Stat icon={<BriefcaseIcon />} value="6+ yrs" label="Industry Experience" />
            <Stat icon={<Building2Icon />} value="2023" label="Business Since" />
            <Stat icon={<UsersIcon />} value="5–10" label="Skilled Team" />
            <Stat icon={<ZapIcon />} value="HT/LT" label="End-to-End Works" />
            <Stat icon={<PhoneCallIcon />} value="24x7" label="Support (On Call)" />
            <Stat icon={<MapPinIcon />} value="Gujarat" label="Service Region" />
          </div>
        </div>
      </header>

      {/* SERVICES */}
      <Section id="services" title="What We Do">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-lg border border-border p-5 bg-card hover:shadow-sm transition-shadow"
            >
              <div className="flex items-center gap-2">
                {s.icon}
                <h3 className="font-heading font-medium text-foreground">{s.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground mt-2">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-lg bg-muted border border-border p-5">
          <p className="text-sm text-foreground font-medium mb-2">Also handling</p>
          <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
            <li>Testing & Commissioning of entire HT/LT switchgear range</li>
            <li>HV testing of panels, RMU transformer protection relay system</li>
            <li>Complete maintenance & testing of power transformers; oil filtration; leak attending</li>
            <li>SITC of all earthing systems; power/control cable laying; panel modifications</li>
            <li>PCC, MCC, APFC, Star-Delta, Synchronizing, HTMC, CSS works</li>
          </ul>
        </div>
      </Section>

      {/* ABOUT */}
      <Section id="about" title="About Us">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <p className="text-pretty text-muted-foreground leading-relaxed">
              Hanumanji Electricals is an Indian company offering electrical engineering product sourcing, consulting
              and service solutions. We execute projects across Gujarat, backed by hands-on expertise in HT/LT equipment
              and practical field experience.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
              <li>Reduced project costs with smart planning and coordination</li>
              <li>Faster, timely execution with skilled technicians and proper test kits</li>
              <li>Reliable reports and documentation for audits and compliance</li>
              <li>Customized solutions across panels, protection, cabling and commissioning</li>
            </ul>
          </div>
          <div className="rounded-lg border border-border p-5 bg-card">
            <h3 className="font-heading font-medium text-foreground">Why Choose Us?</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                All work done with calibrated instruments (secondary injection kit, universal relay testing kit, etc.)
              </li>
              <li>Strong experience with HT/LT switchgear brands and field challenges</li>
              <li>Clean execution, proper safety, and on-time handover</li>
              <li>Clear communication and single point of contact</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title="Contact & Address">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-lg border border-border p-5 bg-card">
            <div className="flex items-center gap-2 text-foreground font-medium">
              <Phone className="h-5 w-5 text-accent" aria-hidden="true" /> Phone
            </div>
            <a href="tel:+918160606466" className="block mt-2 text-primary hover:underline">
              +91 8160606466
            </a>
            <a href="https://wa.me/918160606466" className="block mt-1 text-primary hover:underline">
              WhatsApp: 8160606466
            </a>
          </div>

          <div className="rounded-lg border border-border p-5 bg-card">
            <div className="flex items-center gap-2 text-foreground font-medium">
              <Mail className="h-5 w-5 text-accent" aria-hidden="true" /> Email
            </div>
            <a href="mailto:hanumanjielectricals@gmail.com" className="block mt-2 text-primary hover:underline">
              hanumanjielectricals@gmail.com
            </a>
          </div>

          <div className="rounded-lg border border-border p-5 bg-card">
            <div className="flex items-center gap-2 text-foreground font-medium">
              <MapPin className="h-5 w-5 text-accent" aria-hidden="true" /> Address
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Shop No. G-67, GF Vighneshwar Developers, Near Vighneshwar, Dindoli Road, Surat, Gujarat – 394210
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="tel:+918160606466"
            className="inline-flex items-center gap-2 rounded-md bg-primary text-primary-foreground px-4 py-2 hover:opacity-90"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Now
          </a>
          <a
            href="mailto:hanumanjielectricals@gmail.com"
            className="inline-flex items-center gap-2 rounded-md border border-border text-foreground px-4 py-2 hover:bg-muted"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email Us
          </a>
        </div>
      </Section>

      {/* CATALOG & GALLERY */}
      <Section id="catalog" title="Catalog & Gallery">
        <div className="rounded-lg border border-border p-4 bg-card mb-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              Explore our product range and detailed specifications on IndiaMART.
            </p>
            <a
              href="https://IndiaMART.in/GJYP9w1Q"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-primary text-primary-foreground px-4 py-2 hover:opacity-90"
            >
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              View Full Catalog
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <figure className="rounded-lg overflow-hidden border border-border bg-muted">
            <img
              src="/images/product-acb.jpeg"
              alt="ACB/Switchgear unit - control and protection"
              className="w-full h-40 md:h-44 object-cover"
            />
            <figcaption className="px-3 py-2 text-xs text-muted-foreground">ACB / Protection Unit</figcaption>
          </figure>

          <figure className="rounded-lg overflow-hidden border border-border bg-muted">
            <img
              src="/images/product-apfc.jpeg"
              alt="APFC panel interior with capacitors and contactors"
              className="w-full h-40 md:h-44 object-cover"
            />
            <figcaption className="px-3 py-2 text-xs text-muted-foreground">APFC Panel (Inside)</figcaption>
          </figure>

          <figure className="rounded-lg overflow-hidden border border-border bg-muted">
            <img
              src="/images/product-htlt-cabinet.jpeg"
              alt="HT/LT enclosed panel cabinet with meters and indicators"
              className="w-full h-40 md:h-44 object-cover"
            />
            <figcaption className="px-3 py-2 text-xs text-muted-foreground">HT/LT Cabinet</figcaption>
          </figure>

          <figure className="rounded-lg overflow-hidden border border-border bg-muted">
            <img
              src="/images/product-rmu.jpeg"
              alt="RMU compact substation cabinet with canopy"
              className="w-full h-40 md:h-44 object-cover"
            />
            <figcaption className="px-3 py-2 text-xs text-muted-foreground">RMU / CSS</figcaption>
          </figure>

          <figure className="rounded-lg overflow-hidden border border-border bg-muted">
            <img
              src="/images/product-mcc-pcc.jpeg"
              alt="MCC/PCC panel lineup with multiple feeders"
              className="w-full h-40 md:h-44 object-cover"
            />
            <figcaption className="px-3 py-2 text-xs text-muted-foreground">MCC / PCC Panel</figcaption>
          </figure>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="bg-muted border-t border-border">
        <div className="w-full max-w-5xl mx-auto px-4 py-8 text-sm text-muted-foreground">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <p>© {new Date().getFullYear()} Hanumanji Electricals. All rights reserved.</p>
            <nav className="flex items-center gap-4">
              <a href="#services" className="hover:underline">
                Our Services
              </a>
              <a href="#about" className="hover:underline">
                About
              </a>
              <a href="#contact" className="hover:underline">
                Contact
              </a>
              <a href="#catalog" className="hover:underline">
                Catalog & Gallery
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </main>
  )
}
