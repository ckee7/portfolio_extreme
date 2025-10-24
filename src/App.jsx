import React, { useEffect, useMemo, useState } from "react";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";


/**
 * How to use
 * 1) Save as src/App.jsx (or Home.jsx and import in main).
 * 2) Put your profile photo at: /src/assets/profile.jpg (or update paths below).
 * 3) Install: npm i react-simple-maps d3-geo
 * 4) Start:   npm run dev
 * 5) If you want to tweak colors, see TravelMap() palette near the bottom.
 */

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Your countries (ISO-3 codes, deduped)
const countriesVisited = new Set([
  "NZL","AUS","SGP","MYS","THA","KOR","CAN","ITA","MAR","ESP","GBR","CHE","SVK","AUT",
  "CZE","NLD","MEX","JPN","CHN","TUR","GRC","DEU","PRT","EGY","JOR","BRA","BEL","ROU",
  "MDA","ZAF","DNK","FIN","SWE","PAN","LKA","NOR","NGA","ARE","QAT","OMN","SAU","TZA",
  "IND","PER","BHR","IRQ","VEN","DOM","SLE","HUN","BIH","VNM"
]);

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 antialiased">
      <SiteNav />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Hero />
        <Experience />
        <TravelMap />
        <EducationCerts />
        <ContactCTA />
      </main>
      <SiteFooter />
    </div>
  );
}

function SiteNav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-neutral-200/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <img
              src="/src/assets/profile.jpg"
              alt="Christopher Kee headshot"
              className="h-9 w-9 rounded-full object-cover ring-2 ring-neutral-200"
            />
            <span className="font-semibold tracking-tight">Christopher Kee</span>
          </a>
          <nav className="hidden gap-6 text-sm sm:flex">
            <a href="#experience" className="hover:text-neutral-700">Experience</a>
            <a href="#travel" className="hover:text-neutral-700">Travel</a>
            <a href="#education" className="hover:text-neutral-700">Education</a>
            <a href="#contact" className="hover:text-neutral-700">Contact</a>
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center rounded-xl border border-neutral-300 px-3 py-1.5 text-sm hover:bg-neutral-50"
          >
            Let’s talk
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="grid grid-cols-1 items-center gap-10 py-14 md:grid-cols-2">
      <div>
        <p className="mb-3 text-xs tracking-widest text-neutral-500 uppercase">
          Operations • Logistics • Programs
        </p>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
          Operator turned builder:{" "}
          <span className="text-neutral-500">scaling teams, systems, and outcomes</span>
        </h1>
        <p className="mt-5 max-w-prose text-neutral-700">
          Senior ops & project leader with Army-honed discipline and Fortune 500 + startup
          experience. I lead cross-functional teams, stabilize chaos, and ship results.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#experience"
            className="rounded-xl border border-neutral-300 px-4 py-2 hover:bg-neutral-50"
          >
            Work history
          </a>
          <a
            href="/Christopher_Kee_Resume.pdf"
            className="rounded-xl border border-neutral-300 px-4 py-2 hover:bg-neutral-50"
          >
            Download résumé
          </a>
        </div>
      </div>

      {/* Strategic photo placement: prominent and memorable */}
      <div className="relative mx-auto w-full max-w-sm">
        <div className="absolute -inset-2 rounded-3xl bg-neutral-200/60 blur-2xl" aria-hidden />
        <img
          src="/src/assets/profile.jpg"
          alt="Christopher Kee portrait"
          className="relative z-10 aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl"
        />
        <div className="pointer-events-none absolute bottom-2 left-2 z-20 rounded-full bg-white/80 px-3 py-1 text-xs font-medium shadow">
          International Nomad
        </div>
      </div>
    </section>
  );
}

function QuickStats() {
  const items = [
    { k: "Years in ops & PM", v: "15+" },
    { k: "Countries visited", v: "60+" },
  ];
  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map(({ k, v }) => (
        <div key={k} className="rounded-2xl border border-neutral-200 p-4 text-center">
          <div className="text-2xl font-semibold">{v}</div>
          <div className="text-xs uppercase tracking-widest text-neutral-500">{k}</div>
        </div>
      ))}
    </section>
  );
}

function Experience() {
  const roles = [
    {
      title: "Senior Operations Research Analyst (GS-14)",
      org: "HQDA – U.S. Army (Remote)",
      time: "2023–2025",
      bullets: [
        "Led Command Cost modeling across 26 commands; improved cost/material integrity for Army Enterprise Business System - S/4HANA Convergence (EBS-C).",
        "PM lead for COMD aligning master data across LMP, AESIP, GFEBS, G-Army; 250+ hrs to Agile S&F WGs.",
      ],
    },
    {
      title: "Regional Director, Operational Excellence",
      org: "REEF Technology – East Coast",
      time: "2021–2022",
      bullets: [
        "Launched 10+ FreshDirect micro-fulfillment sites; stood up cold chain cutting defects 9%→2%.",
        "Standardized asset tracking & delivery SOPs across markets for consistency and quality.",
      ],
    },
    {
      title: "Regional Operations Manager",
      org: "myLaurel – Capital Region",
      time: "2020–2021",
      bullets: [
        "Directed 1,400 sq mi field ops; led 100+ EMTs/paramedics with route & labor optimization.",
        "Built reporting that raised visibility and regulatory compliance across services.",
      ],
    },
    {
      title: "Market Operations Manager",
      org: "Clutter – DC/Baltimore",
      time: "2018–2020",
      bullets: [
        "Ran 80k sq ft logistics; Lean improvements earned top national rankings 2 years running.",
        "Consolidated two sites into a 350k sq ft facility with end-to-end transition planning—delivered ahead of schedule and under budget; owned full project planning, execution, and closeout.",
      ],
    },
    {
      title: "Delivery Station Manager",
      org: "Amazon – San Antonio, TX",
      time: "2017–2018",
      bullets: [
        "Managed 25k–30k pkgs/day; led 120+ associates and 4 Area Managers with 3 DSP partners.",
        "PM for Amazon Key rollout: DSP coordination, driver vetting, and training execution.",
      ],
    },
    {
      title: "Executive Personal Assistant",
      org: "Operation Mobilisation – London/Brussels",
      time: "2015–2017",
      bullets: [
        "Coordinated 270+ events in 16 countries; supported $2M+ charitable giving initiative.",
        "Established Adilstone Group’s presence in the U.A.E., with follow-on healthcare logistics work in K.S.A.",
      ],
    },
    {
      title: "Asset Leader (Manufacturing)",
      org: "Kimberly-Clark – Fullerton, CA",
      time: "2012–2015",
      bullets: [
        "Asset Leader and fully responsible for $55M asset / $10M budget; led 40+ union hourly workforce with zero OSHA recordables.",
        "+9% line efficiency using Lean & reliability-centered practices.",
      ],
    },
    {
      title: "Captain (Army Logistics Officer)",
      org: "U.S. Army – HI / Thailand / Iraq",
      time: "2007–2012",
      bullets: [
        "Coordinated $4B+ retrograde at Iraq’s largest logistics hub; Contracting Officer Representative for contractor compliance.",
        "Led $2M humanitarian schools project in Thailand as lead logistics planner; built six schools and finished $250k under budget.",
      ],
    },
  ];
  return (
    <section id="experience" className="mt-16">
      <h2 className="text-2xl font-semibold">Experience</h2>
      <ol className="mt-6 space-y-5">
        {roles.map((r) => (
          <li key={r.title} className="rounded-2xl border border-neutral-200 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="font-medium">{r.title} • {r.org}</div>
              <div className="text-sm text-neutral-500">{r.time}</div>
            </div>
            <ul className="mt-2 list-disc pl-5 text-sm text-neutral-700">
              {r.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

// If not already at the top of your file:
// import React, { useEffect, useMemo, useState } from "react";
// import { geoNaturalEarth1, geoPath } from "d3-geo";
// import { feature } from "topojson-client";

function TravelMap() {
  const [countries, setCountries] = useState([]);
  const [err, setErr] = useState("");

  // Load map data (local first, then CDN)
  useEffect(() => {
    const local = "/world-110m.json";
    const cdn = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";
    fetch(local)
      .then((r) => (r.ok ? r : fetch(cdn)))
      .then((r) => r.json())
      .then((topology) => {
        const objs = topology.objects;
        const key =
          Object.keys(objs).find((k) => /country|countries/i.test(k)) ||
          Object.keys(objs)[0];
        const geojson = feature(topology, objs[key]);
        setCountries(geojson.features || []);
      })
      .catch((e) => setErr(e.message));
  }, []);

  // Projection tuned to 980x490
  const { path } = useMemo(() => {
    const projection = geoNaturalEarth1().scale(170).translate([490, 245]);
    return { path: geoPath(projection) };
  }, []);

  // Palette
  const baseFill = "#e5e7eb";     // neutral-200
  const stroke   = "#ffffff";
  const visitedOther = "#10b981"; // emerald-500

  // Visited (ISO3)
  const visitedISO = new Set([
    "NZL","AUS","SGP","MYS","THA","KOR","CAN","ITA","MAR","ESP","GBR","CHE","SVK","AUT",
    "CZE","NLD","MEX","JPN","CHN","TUR","GRC","DEU","PRT","EGY","JOR","BRA","BEL","ROU",
    "MDA","ZAF","DNK","FIN","SWE","PAN","LKA","NOR","NGA","ARE","QAT","OMN","SAU","TZA",
    "IND","PER","BHR","IRQ","VEN","DOM","SLE","HUN","BIH","VNM","FRA","IDN","USA"
  ]);

  // Name fallbacks (covers datasets that label by NAME/NAME_LONG)
  const visitedNames = new Set([
    "New Zealand","Australia","Singapore","Malaysia","Thailand","South Korea","Canada","Italy",
    "Morocco","Spain","United Kingdom","England","Switzerland","Slovakia","Austria","Czech Republic","Czechia",
    "Netherlands","Mexico","Japan","China","Turkey","Greece","Germany","Portugal","Egypt","Jordan","Brazil",
    "Belgium","Romania","Moldova","South Africa","Denmark","Finland","Sweden","Panama","Sri Lanka","Norway",
    "Nigeria","United Arab Emirates","Qatar","Oman","Saudi Arabia","Tanzania","India","Peru","Bahrain",
    "Iraq","Venezuela","Dominican Republic","Sierra Leone","Hungary",
    // Bosnia variants used in different datasets
    "Bosnia and Herzegovina","Bosnia and Herz.","Bosnia & Herzegovina","Bosnia-Herzegovina",
    "Vietnam","France","United States","United States of America","USA","US","U.S."
  ]);

  const isVisited = (p = {}) => {
    const iso  = String((p.ISO_A3 || p.ADM0_A3 || p.iso_a3 || "")).toUpperCase();
    const name = p.NAME_LONG || p.NAME || p.name || "";
    return visitedISO.has(iso) || visitedNames.has(name);
  };

  const isUSA = (p = {}) => {
    const iso  = String((p.ISO_A3 || p.ADM0_A3 || p.iso_a3 || "")).toUpperCase();
    const name = (p.NAME_LONG || p.NAME || p.name || "").toLowerCase();
    return iso === "USA" || /^(united states|united states of america|usa|u\.s\.|us)$/.test(name);
  };

  return (
    <section id="travel" className="mt-16">
      <h2 className="text-2xl font-semibold">Where I’ve Worked & Traveled</h2>

      <div className="mt-6 rounded-3xl border border-neutral-200 p-3">
        <svg viewBox="0 0 980 490" className="block w-full h-auto">
          {/* USA red-white-blue gradient */}
          <defs>
            <linearGradient id="usGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#ef4444" />  {/* red-500 */}
              <stop offset="50%"  stopColor="#ffffff" />
              <stop offset="100%" stopColor="#2563eb" />  {/* blue-600 */}
            </linearGradient>
          </defs>

          {countries.map((f) => {
            const props = f.properties || {};
            const name  = props.NAME_LONG || props.NAME || "Unknown";
            const fill  = isUSA(props)
              ? "url(#usGradient)"
              : (isVisited(props) ? visitedOther : baseFill);

            return (
              <path
                key={(props.ISO_A3 || name)}
                d={path(f)}
                fill={fill}
                stroke={stroke}
              >
                <title>{name}</title>
              </path>
            );
          })}
        </svg>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-neutral-700">
          <div className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: visitedOther }} />
            <span>Visited</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-3 w-3 rounded-sm"
              style={{ background: baseFill, border: "1px solid #e5e7eb" }}
            />
            <span>Not visited</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-3 w-3 rounded-sm"
              style={{ background: "linear-gradient(90deg,#ef4444,#ffffff,#2563eb)" }}
            />
            <span>United States</span>
          </div>
          {err && <span className="ml-auto text-red-600">Map data error: {err}</span>}
        </div>
      </div>
    </section>
  );
}

function EducationCerts() {
  return (
    <section id="education" className="mt-16">
      <h2 className="text-2xl font-semibold">Education</h2>
      <p className="mt-2 text-neutral-700 text-sm">
        Master of Business Administration – University of California, Irvine (2015)
      </p>

      <h3 className="mt-6 text-xl font-semibold">Technical Skills</h3>
      <p className="mt-2 text-neutral-700 text-sm">
        Excel | JIRA | Looker | Microsoft Project | Outlook | PowerPoint | SAP ERP | Slack | Tableau | Teams | Trello | TMS Platforms (Amazon Logistics Tools)
      </p>

      <h3 className="mt-6 text-xl font-semibold">Certifications, Awards & Clearance</h3>
      <ul className="mt-2 list-disc pl-5 text-sm text-neutral-700 space-y-1">
        <li>Active SECRET Clearance | Open to Business Travel</li>
        <li>Certified U.S. Army Cost Practitioner – Defense Acquisition University (DAU)</li>
        <li>Graduate – U.S. Army Quartermaster Officer School, Airborne School, and Infantry School</li>
        <li>Recipient of the Civilian Service Commendation Medal for leadership in Army&apos;s CCMD and COMD initiatives (2025)</li>
        <li>Awarded 15+ U.S. Army medals and ribbons, recognizing excellence in logistics, leadership, operational readiness, and two overseas deployments (Bosnia &amp; Herzegovina and Iraq)</li>
      </ul>
    </section>
  );
}

function ContactCTA() {
  return (
    <section id="contact" className="mt-20 rounded-3xl border border-neutral-200 p-8">
      <h2 className="text-2xl font-semibold">Let’s build something great</h2>
      <p className="mt-2 max-w-prose text-neutral-700">
        Open to roles in operations, supply chain, and program management; and collaborations on mission-driven tech.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href="mailto:hello@christophergkee.com"
          className="rounded-xl bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-800"
        >
          Email me
        </a>
        <a
          href="/Christopher_Kee_Resume.pdf"
          target="_blank"
          rel="noreferrer"
          download
          className="rounded-xl border border-neutral-300 px-4 py-2 hover:bg-neutral-50"
        >
          Résumé (PDF)
        </a>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-neutral-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 text-sm text-neutral-600">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row">
          <p>© {new Date().getFullYear()} Christopher Kee</p>
          <div className="flex gap-4">
            <a href="https://github.com/" className="hover:text-neutral-900">GitHub</a>
            <a href="https://x.com/" className="hover:text-neutral-900">X</a>
            <a href="/Christopher_Kee_Resume.pdf" className="hover:text-neutral-900">Résumé</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
