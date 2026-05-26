import React, { useMemo, useState } from "react";
import { ArrowUpRight, CalendarCheck, CreditCard, Smartphone, BarChart3, Users, Building2, GraduationCap, HeartPulse, Sparkles, Network, Dumbbell } from "lucide-react";

const ACCENTS = {
  orange: "#FF5A1F",
  aqua: "#25D7D9",
  lavender: "#D7A7F4",
  lime: "#E6FF2E",
  blue: "#2488D4",
  green: "#34C987",
};

const sectors = [
  {
    title: "Fitness, Sport & Active Lifestyles",
    short: "PTs, coaches, gyms, clubs, racquets, golf and sport operators.",
    accent: ACCENTS.orange,
    icon: Dumbbell,
    examples: ["Personal trainers", "Sports coaches", "Group exercise", "Yoga & Pilates", "Golf professionals", "Tennis coaches", "Martial arts & boxing", "Gym owners", "Studio managers", "Racquets clubs", "Sports clubs", "Multi-site operators"],
  },
  {
    title: "Wellness, Therapy & Health",
    short: "Massage, physio, therapists, wellness and appointment-led services.",
    accent: ACCENTS.aqua,
    icon: HeartPulse,
    examples: ["Massage therapists", "Physiotherapists", "Wellness practitioners", "Therapists", "Health coaches", "Treatment providers", "Rehab / recovery", "Appointment-led services"],
  },
  {
    title: "Beauty, Spa & Hospitality",
    short: "Salons, spas, hotel experiences, treatment rooms and packages.",
    accent: ACCENTS.lavender,
    icon: Sparkles,
    examples: ["Spa therapists", "Beauty therapists", "Salon owners", "Spa managers", "Hotel spas", "Treatment rooms", "Retreat operators", "Experience packages"],
  },
  {
    title: "Education, Training & Content",
    short: "Tutors, course providers, creators, training companies and educators.",
    accent: ACCENTS.lime,
    icon: GraduationCap,
    examples: ["Tutors", "Teachers", "Training providers", "Course creators", "Education partners", "Instructor training", "Professional development", "Live + on-demand educators"],
  },
  {
    title: "Community & Public Sector",
    short: "Councils, active partnerships, NHS, NGBs and participation programmes.",
    accent: ACCENTS.blue,
    icon: Building2,
    examples: ["Local authorities", "NHS / social care", "Community wellbeing", "Active partnerships", "NGBs", "Schools & colleges", "Participation schemes", "Regional networks"],
  },
  {
    title: "Marketplaces & Networks",
    short: "Franchises, partner networks, multi-provider models and ecosystems.",
    accent: ACCENTS.green,
    icon: Network,
    examples: ["Multi-provider marketplaces", "Franchise models", "Partner networks", "White-label programmes", "Brand ecosystems", "Corporate wellbeing", "National programmes", "Regional programmes"],
  },
];

const businessDetails = {
  "Personal trainers": { product: "CORE", text: "Sell sessions, take payments, manage clients and grow repeat income from one place." },
  "Sports coaches": { product: "CORE", text: "Promote sessions, manage bookings and keep clients moving without spreadsheet admin." },
  "Group exercise": { product: "CORE / GALAXY", text: "Fill classes, manage attendance, take payments and keep schedules live." },
  "Yoga & Pilates": { product: "CORE / GALAXY", text: "Run classes, courses, packs and memberships with a simple customer booking journey." },
  "Golf professionals": { product: "CORE", text: "Package lessons, clinics and programmes while making bookings and payments easier." },
  "Tennis coaches": { product: "CORE", text: "Manage coaching slots, courses and client payments without message-chasing." },
  "Martial arts & boxing": { product: "CORE / GALAXY", text: "Run classes, gradings, memberships, student records and payments in one flow." },
  "Gym owners": { product: "GALAXY", text: "Run memberships, timetables, staff, payments, bookings and marketing from one operating system." },
  "Studio managers": { product: "GALAXY", text: "Keep classes, instructors, capacity, bookings and payments connected." },
  "Racquets clubs": { product: "GALAXY / ENTERPRISE", text: "Manage courts, coaching, memberships, events and utilisation in one connected system." },
  "Sports clubs": { product: "GALAXY", text: "Book spaces, collect payments, manage programmes and improve member participation." },
  "Multi-site operators": { product: "ENTERPRISE", text: "Standardise operations, reporting, governance and bookings across locations." },
  "Massage therapists": { product: "CORE", text: "Take bookings while you work, reduce no-shows and manage payments professionally." },
  "Physiotherapists": { product: "CORE / GALAXY", text: "Run appointment-led services with bookings, client records, reminders and payments connected." },
  "Wellness practitioners": { product: "CORE", text: "Sell services, programmes and packages while keeping admin light." },
  "Therapists": { product: "CORE", text: "Manage appointments, confirmations and payments through one simple system." },
  "Health coaches": { product: "CORE / PULSAR", text: "Sell coaching, programmes, live sessions and on-demand support." },
  "Treatment providers": { product: "CORE / GALAXY", text: "Package treatments, manage availability and give clients a cleaner booking experience." },
  "Rehab / recovery": { product: "CORE / GALAXY", text: "Coordinate programmes, sessions, attendance and repeat participation." },
  "Appointment-led services": { product: "CORE", text: "Make availability visible, bookable and paid without admin becoming the job." },
  "Spa therapists": { product: "CORE", text: "Sell treatments, packages and repeat services with bookings and payments connected." },
  "Beauty therapists": { product: "CORE", text: "Let customers book, pay and return with less chasing and more polish." },
  "Salon owners": { product: "GALAXY", text: "Manage staff, bookings, services, customers, payments and promotions together." },
  "Spa managers": { product: "GALAXY", text: "Coordinate treatment rooms, therapists, packages and bookings in one system." },
  "Hotel spas": { product: "GALAXY / ENTERPRISE", text: "Connect experiences, rooms, treatments, capacity and reporting." },
  "Treatment rooms": { product: "GALAXY", text: "Make space, staff and appointment availability easy to manage and sell." },
  "Retreat operators": { product: "PULSAR / ENTERPRISE", text: "Package live experiences, programmes, content and bookings into a joined-up offer." },
  "Experience packages": { product: "GALAXY / PULSAR", text: "Bundle services, content, events and payments into sellable experiences." },
  "Tutors": { product: "PULSAR", text: "Sell live lessons, courses, guides and on-demand content with access control." },
  "Teachers": { product: "PULSAR", text: "Package expertise into bookable, repeatable learning products." },
  "Training providers": { product: "PULSAR / ENTERPRISE", text: "Run cohorts, courses, content libraries, bookings and programme access." },
  "Course creators": { product: "PULSAR", text: "Turn knowledge into courses, memberships, live sessions and repeatable revenue." },
  "Education partners": { product: "ENTERPRISE", text: "Support learners with commercial tools, reporting and partner-led growth pathways." },
  "Instructor training": { product: "PULSAR / ENTERPRISE", text: "Package certification, content, live delivery and graduate support." },
  "Professional development": { product: "PULSAR", text: "Sell structured learning, live training and on-demand libraries." },
  "Live + on-demand educators": { product: "PULSAR", text: "Deliver live sessions, replays, libraries and subscription content." },
  "Local authorities": { product: "ENTERPRISE", text: "Manage bookings, participation, reporting and multi-site delivery at scale." },
  "NHS / social care": { product: "ENTERPRISE", text: "Support wellbeing programmes, access, reporting and trusted delivery partners." },
  "Community wellbeing": { product: "ENTERPRISE", text: "Connect local activity providers, bookings, outcomes and participation data." },
  "Active partnerships": { product: "ENTERPRISE", text: "Coordinate programmes, providers, regional participation and reporting." },
  "NGBs": { product: "ENTERPRISE", text: "Support national programmes, local delivery, data visibility and partner activity." },
  "Schools & colleges": { product: "ENTERPRISE", text: "Manage lettings, programmes, learner pathways and bookable facilities." },
  "Participation schemes": { product: "ENTERPRISE", text: "Make programmes easier to find, book, manage, measure and grow." },
  "Regional networks": { product: "ENTERPRISE", text: "Run multi-provider delivery with local flexibility and central oversight." },
  "Multi-provider marketplaces": { product: "ENTERPRISE", text: "Connect supply and demand across providers, customers, bookings and payments." },
  "Franchise models": { product: "ENTERPRISE", text: "Central governance with local autonomy for locations, staff and offers." },
  "Partner networks": { product: "ENTERPRISE", text: "Coordinate providers, permissions, reporting and shared infrastructure." },
  "White-label programmes": { product: "ENTERPRISE", text: "Launch branded experiences on fibodo infrastructure without building from scratch." },
  "Brand ecosystems": { product: "ENTERPRISE", text: "Connect offers, audiences, partners and activity-based campaigns." },
  "Corporate wellbeing": { product: "ENTERPRISE", text: "Deliver bookable wellbeing services, reporting and partner access for teams." },
  "National programmes": { product: "ENTERPRISE", text: "Scale delivery, governance, data and reporting across a national network." },
  "Regional programmes": { product: "ENTERPRISE", text: "Run local delivery with consistent standards and central visibility." },
};

const platformBlocks = [
  { title: "Bookings", icon: CalendarCheck, copy: "Sessions, classes, appointments, events and programmes." },
  { title: "Payments", icon: CreditCard, copy: "PAYG, packs, memberships, vouchers and renewals." },
  { title: "Customer apps", icon: Smartphone, copy: "Give people an easy way to find, book, pay and return." },
  { title: "Reporting", icon: BarChart3, copy: "See what fills, what earns and where growth is happening." },
];

function Badge({ children }) {
  return <span className="inline-flex rounded-full bg-[#E6FF2E] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#06110F]">{children}</span>;
}

function ProductBadge({ product }) {
  const colors = {
    CORE: "bg-orange-100 text-orange-900 border-orange-200",
    GALAXY: "bg-emerald-100 text-emerald-900 border-emerald-200",
    PULSAR: "bg-violet-100 text-violet-900 border-violet-200",
    ENTERPRISE: "bg-blue-100 text-blue-900 border-blue-200",
  };
  const first = product.split(" / ")[0];
  return <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-bold tracking-wide ${colors[first] || "bg-gray-100 text-gray-900 border-gray-200"}`}>{product} by fibodo</span>;
}

export default function FibodoSectorsMockup() {
  const [selected, setSelected] = useState("Personal trainers");
  const details = businessDetails[selected] || { product: "CORE", text: "A connected way to get booked, get paid and grow." };

  const selectedSector = useMemo(() => sectors.find((sector) => sector.examples.includes(selected)), [selected]);

  return (
    <div className="min-h-screen bg-[#F3F1EE] text-[#06110F]">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#F3F1EE]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="text-2xl font-black tracking-tight">fibodo</div>
          <nav className="hidden items-center gap-10 text-sm font-bold md:flex">
            <a className="hover:text-[#FF5A1F]" href="#products">Products</a>
            <a className="hover:text-[#FF5A1F]" href="#sectors">Sectors</a>
            <a className="hover:text-[#FF5A1F]" href="#why">Why fibodo?</a>
            <a className="hover:text-[#FF5A1F]" href="#partners">Partners</a>
          </nav>
          <button className="rounded-xl bg-[#06110F] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-black">Talk to us</button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-[#06110F] text-white">
          <div className="absolute right-[9%] top-20 h-24 w-24 bg-[#E6FF2E]">
            <ArrowUpRight className="h-full w-full stroke-[1.8] p-5 text-[#06110F]" />
          </div>
          <div className="absolute right-[18%] top-40 h-20 w-20 bg-[#D7A7F4] opacity-95">
            <div className="grid h-full w-full place-items-center text-4xl">◎</div>
          </div>
          <div className="absolute bottom-10 right-12 hidden h-28 w-40 bg-[radial-gradient(circle,#F3F1EE_1.5px,transparent_1.5px)] [background-size:12px_12px] opacity-30 lg:block" />

          <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
            <Badge>Sectors</Badge>
            <h1 className="mt-8 max-w-4xl text-6xl font-black leading-[0.92] tracking-[-0.055em] md:text-8xl">
              Built for businesses that sell time, space, services and experiences
            </h1>
            <p className="mt-8 max-w-3xl text-xl leading-8 text-white/75 md:text-2xl">
              fibodo helps people and organisations manage bookings, payments, customers, staff, content and growth across physical, digital and hybrid businesses.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="#sectors" className="rounded-xl bg-[#FF5A1F] px-7 py-4 text-center text-sm font-black uppercase tracking-wide text-white transition hover:-translate-y-0.5">Find your sector</a>
              <a href="#business-types" className="rounded-xl border border-white/35 px-7 py-4 text-center text-sm font-black uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-white/10">Find yourself here</a>
            </div>
          </div>
        </section>

        <section id="sectors" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Badge>Choose your sector</Badge>
              <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] md:text-6xl">Start with the sector. Then see the product.</h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-slate-600">The top cards are broad routes. They scroll to visible business types below — no dropdown maze, no hidden journey.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sectors.map((sector) => {
              const Icon = sector.icon;
              return (
                <a key={sector.title} href={`#${sector.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="group relative overflow-hidden rounded-3xl border border-black/10 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="absolute left-0 top-0 h-full w-2" style={{ background: sector.accent }} />
                  <div className="mb-8 flex items-center justify-between">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl" style={{ background: `${sector.accent}33` }}>
                      <Icon className="h-7 w-7" style={{ color: sector.accent }} />
                    </div>
                    <ArrowUpRight className="h-6 w-6 opacity-0 transition group-hover:opacity-100" />
                  </div>
                  <h3 className="text-2xl font-black tracking-[-0.03em]">{sector.title}</h3>
                  <p className="mt-4 min-h-[72px] text-base leading-7 text-slate-600">{sector.short}</p>
                  <div className="mt-6 text-sm font-black uppercase tracking-wide text-[#06110F]">See examples</div>
                </a>
              );
            })}
          </div>
        </section>

        <section id="business-types" className="border-y border-black/10 bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-10 max-w-4xl">
              <Badge>Sector recognition</Badge>
              <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] md:text-7xl">Find yourself here.</h2>
              <p className="mt-5 text-xl leading-8 text-slate-600">Business types stay visible by default for recognition, SEO and accessibility. Hover or tap to see the recommended product and benefit.</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
              <div className="grid gap-6 md:grid-cols-2">
                {sectors.map((sector) => (
                  <div id={sector.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")} key={sector.title} className="rounded-3xl border border-black/10 bg-[#F3F1EE] p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="h-4 w-4 rounded-full" style={{ background: sector.accent }} />
                      <h3 className="text-xl font-black tracking-[-0.025em]">{sector.title}</h3>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {sector.examples.map((item) => (
                        <button
                          key={item}
                          onMouseEnter={() => setSelected(item)}
                          onFocus={() => setSelected(item)}
                          onClick={() => setSelected(item)}
                          className={`group flex items-center justify-between rounded-xl border px-3 py-3 text-left text-sm font-semibold transition hover:-translate-y-0.5 hover:border-[#06110F] hover:bg-white hover:shadow-sm ${selected === item ? "border-[#06110F] bg-white shadow-sm" : "border-transparent bg-white/50"}`}
                        >
                          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: sector.accent }} />{item}</span>
                          <ArrowUpRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <aside className="sticky top-28 h-fit rounded-3xl bg-[#06110F] p-7 text-white shadow-2xl">
                <div className="mb-6 flex items-center justify-between">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white/75">Selected type</span>
                  <span className="h-3 w-3 rounded-full" style={{ background: selectedSector?.accent || ACCENTS.orange }} />
                </div>
                <h3 className="text-4xl font-black tracking-[-0.045em]">{selected}</h3>
                <p className="mt-5 text-lg leading-8 text-white/75">{details.text}</p>
                <div className="mt-6"><ProductBadge product={details.product} /></div>
                <button className="mt-8 w-full rounded-xl bg-[#E6FF2E] px-5 py-4 text-sm font-black uppercase tracking-wide text-[#06110F] transition hover:-translate-y-0.5">Explore product fit</button>
                <p className="mt-5 text-sm leading-6 text-white/45">Desktop: hover reveals this panel. Mobile: tap opens the same content.</p>
              </aside>
            </div>
          </div>
        </section>

        <section id="why" className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <Badge>Same platform</Badge>
              <h2 className="mt-5 text-5xl font-black leading-[0.95] tracking-[-0.055em] md:text-7xl">Different sectors. Same connected system.</h2>
              <p className="mt-6 text-xl leading-8 text-slate-600">Whether you run a gym, teach Pilates, manage a spa, deliver a training course or operate a public-sector programme, the building blocks are similar. fibodo configures around how your sector actually works.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {platformBlocks.map((block) => {
                const Icon = block.icon;
                return (
                  <div key={block.title} className="rounded-3xl border border-black/10 bg-white p-7 shadow-sm">
                    <Icon className="h-8 w-8 text-[#FF5A1F]" />
                    <h3 className="mt-6 text-2xl font-black tracking-[-0.03em]">{block.title}</h3>
                    <p className="mt-3 text-base leading-7 text-slate-600">{block.copy}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="products" className="bg-[#06110F] px-6 py-20 text-white">
          <div className="mx-auto max-w-7xl">
            <Badge>Product bridge</Badge>
            <h2 className="mt-5 max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.055em] md:text-7xl">Choose the product that fits how you work.</h2>
            <div className="mt-12 grid gap-5 md:grid-cols-4">
              {[
                ["CORE", "Independent providers", "Sessions, services, clients and payments."],
                ["GALAXY", "Gyms, studios and clubs", "Timetables, memberships, staff and payments."],
                ["PULSAR", "Creators and educators", "Content, courses, live and on-demand delivery."],
                ["ENTERPRISE", "Complex organisations", "Scale, governance, reporting and integrations."],
              ].map(([product, who, copy], i) => (
                <div key={product} className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10">
                  <div className="mb-14 text-sm font-black uppercase tracking-[0.2em]" style={{ color: [ACCENTS.orange, ACCENTS.green, ACCENTS.lavender, ACCENTS.blue][i] }}>{product}</div>
                  <h3 className="text-2xl font-black tracking-[-0.03em]">{who}</h3>
                  <p className="mt-4 leading-7 text-white/65">{copy}</p>
                  <div className="mt-8 text-sm font-black uppercase tracking-wide">Explore {product} →</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#F3F1EE] px-6 py-10 text-sm text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row">
          <div className="font-black text-[#06110F]">fibodo</div>
          <div className="flex flex-wrap gap-6">
            <span>Products</span><span>Sectors</span><span>Why fibodo?</span><span>Partners</span><span>Trust Centre</span><span>Company</span><span>Legal</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
