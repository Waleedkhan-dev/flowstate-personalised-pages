import { useState, useEffect } from "react";

// Mock CMS data - yeh Webflow API se aayega real mein
const cmsData = {
  name: "Marcus",
  companyName: "TMX Transform",
  industry: "Logistics and Transport",
  techStack: "Salesforce, Power BI, Custom ERP",
  heroHeadline: "Make better investment decisions with connected data, Marcus",
  subheading:
    "At TMX Transform, you are making decisions where capital, risk, and return all matter. Connecting operational and financial data into a single, queryable platform enables confident investment decisions backed by evidence, not intuition.",
  problemFraming: {
    title: "We understand the problem you are dealing with",
    body: "In logistics and transport, the challenge is rarely a lack of data. It is fragmentation. Data sits across operational systems, financial platforms, asset tools, and reporting layers. Getting a clear answer to a simple question often takes too long, involves too many people, or produces inconsistent results. When insight is slow or unclear, decision making becomes risky.",
  },
  trends: [
    {
      title: "Data confidence over data volume",
      body: "Leaders are investing in platforms that make data trustworthy, connected, and decision ready.",
    },
    {
      title: "ROI visibility and capital discipline",
      body: "Major investments require clear ROI modelling and ongoing financial visibility.",
    },
    {
      title: "From dashboards to interrogation",
      body: "Static reporting is giving way to platforms that allow real time querying and scenario testing.",
    },
  ],
  outcomes: [
    "A connected data platform across the business",
    "The ability to interrogate and query data without friction",
    "Stronger confidence in investment decisions and ROI",
  ],
  capabilityIds: ["data-integration", "insights-optimization", "ai-strategy"],
  testimonials: [
    {
      quote:
        "Flowstate helped us move from fragmented reporting to a connected data platform that leadership could actually interrogate and trust.",
      author: "Executive Sponsor, Industrial Services Organisation",
    },
    {
      quote:
        "Their work gave us the confidence to invest, knowing the data clearly supported the decision.",
      author: "COO, Logistics and Infrastructure Business",
    },
  ],
  finalCta: "Get in touch, Marcus",
  caseStudyReference: "Connected data platform for a national logistics operator",
};

const allCapabilities = [
  {
    id: "data-integration",
    title: "Data Integration",
    description:
      "Connect disparate systems into a single source of truth. Eliminate data silos and enable real-time visibility across your entire operation.",
    icon: "⬡",
  },
  {
    id: "insights-optimization",
    title: "Insights Optimization",
    description:
      "Transform raw data into actionable intelligence. Build query-ready platforms that surface the right insight at the right moment.",
    icon: "◈",
  },
  {
    id: "ai-strategy",
    title: "AI Strategy",
    description:
      "Move beyond automation into intelligence. Design AI-driven workflows that augment decision making at every level of the organisation.",
    icon: "◎",
  },
  {
    id: "crm-lifecycle",
    title: "CRM Lifecycle",
    description:
      "Engineer end-to-end customer journeys. Build CRM systems that capture, nurture, and convert with precision.",
    icon: "◇",
  },
  {
    id: "process-automation",
    title: "Process Automation",
    description:
      "Eliminate operational friction. Automate repeatable workflows to free your team for high-value work.",
    icon: "⬢",
  },
];

export default function PersonalisedLandingPage() {
  const [visible, setVisible] = useState(false);
  const activeCapabilities = allCapabilities.filter((c) =>
    cmsData.capabilityIds.includes(c.id)
  );

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div
      style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif" }}
      className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden"
    >
      {/* Google Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        
        .serif { font-family: 'DM Serif Display', Georgia, serif; }
        
        .fade-up {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .fade-up.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .delay-1 { transition-delay: 0.1s; }
        .delay-2 { transition-delay: 0.25s; }
        .delay-3 { transition-delay: 0.4s; }
        .delay-4 { transition-delay: 0.55s; }

        .capability-card:hover {
          background: rgba(255,255,255,0.06);
          border-color: rgba(255,255,255,0.2);
          transform: translateY(-4px);
        }
        .capability-card {
          transition: all 0.3s ease;
        }

        .grain {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          pointer-events: none;
          z-index: 0;
          opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
        }

        .line-accent {
          width: 48px;
          height: 1px;
          background: #c8a96e;
          display: inline-block;
        }

        .gold { color: #c8a96e; }
        .border-gold { border-color: #c8a96e; }
        
        .hero-grid {
          background-image: 
            linear-gradient(rgba(200,169,110,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,169,110,0.04) 1px, transparent 1px);
          background-size: 80px 80px;
        }

        .tag {
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c8a96e;
          font-weight: 500;
        }

        .outcome-item {
          border-left: 1px solid rgba(200,169,110,0.3);
          padding-left: 24px;
          transition: border-color 0.3s;
        }
        .outcome-item:hover {
          border-color: #c8a96e;
        }

        .cta-btn {
          background: #c8a96e;
          color: #0a0a0a;
          transition: all 0.3s ease;
          letter-spacing: 0.05em;
        }
        .cta-btn:hover {
          background: #e0c28a;
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(200,169,110,0.3);
        }

        .nav-dot {
          width: 4px; height: 4px;
          border-radius: 50%;
          background: rgba(200,169,110,0.5);
          display: inline-block;
          margin: 0 8px;
        }
      `}</style>

      <div className="grain" />

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 backdrop-blur-md bg-[#0a0a0a]/80">
        <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-white font-semibold text-sm tracking-wide">Flowstate</span>
            <span className="nav-dot" />
            <span className="tag" style={{ color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em" }}>
              {cmsData.companyName}
            </span>
          </div>
          <button className="cta-btn text-xs font-semibold px-5 py-2.5 rounded-full">
            {cmsData.finalCta}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero-grid relative min-h-screen flex items-center pt-16">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(200,169,110,0.08) 0%, transparent 60%)",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-8 py-32">
          <div
            className={`fade-up ${visible ? "visible" : ""}`}
            style={{ maxWidth: "720px" }}
          >
            <div className="flex items-center gap-4 mb-10">
              <span className="line-accent" />
              <span className="tag">Prepared for {cmsData.name} · {cmsData.companyName}</span>
            </div>

            <h1
              className="serif text-5xl md:text-7xl font-normal leading-[1.05] mb-8"
              style={{ letterSpacing: "-0.02em" }}
            >
              {cmsData.heroHeadline.split(cmsData.name)[0]}
              <em className="gold not-italic">{cmsData.name}</em>
              {cmsData.heroHeadline.split(cmsData.name)[1]}
            </h1>

            <p
              className={`fade-up delay-2 ${visible ? "visible" : ""} text-white/50 text-lg leading-relaxed mb-12`}
              style={{ maxWidth: "580px" }}
            >
              {cmsData.subheading}
            </p>

            <div className={`fade-up delay-3 ${visible ? "visible" : ""} flex items-center gap-6`}>
              <button className="cta-btn font-semibold px-8 py-4 rounded-full text-sm">
                {cmsData.finalCta} →
              </button>
              <div className="flex items-center gap-3 text-white/30 text-xs">
                <span className="line-accent" style={{ width: "24px" }} />
                <span style={{ letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  {cmsData.industry}
                </span>
              </div>
            </div>
          </div>

          {/* Tech stack tag */}
          <div
            className={`fade-up delay-4 ${visible ? "visible" : ""} mt-20 flex items-center gap-4`}
          >
            <span className="text-white/20 text-xs" style={{ letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Current stack
            </span>
            <span className="nav-dot" />
            <span className="text-white/40 text-sm">{cmsData.techStack}</span>
          </div>
        </div>
      </section>

      {/* PROBLEM FRAMING */}
      <section className="relative py-32 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
            <div className="md:col-span-4">
              <span className="tag block mb-6">The Challenge</span>
              <h2 className="serif text-3xl md:text-4xl font-normal leading-snug" style={{ letterSpacing: "-0.01em" }}>
                {cmsData.problemFraming.title}
              </h2>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <p className="text-white/50 text-lg leading-relaxed">
                {cmsData.problemFraming.body}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUTCOMES */}
      <section className="py-32 border-t border-white/5" style={{ background: "rgba(255,255,255,0.01)" }}>
        <div className="max-w-6xl mx-auto px-8">
          <div className="mb-16">
            <span className="tag block mb-4">Your Priorities</span>
            <h2 className="serif text-3xl md:text-4xl font-normal" style={{ letterSpacing: "-0.01em" }}>
              The outcomes you are working toward
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cmsData.outcomes.map((outcome, i) => (
              <div key={i} className="outcome-item py-2">
                <span className="gold text-xs mb-3 block" style={{ letterSpacing: "0.2em" }}>
                  0{i + 1}
                </span>
                <p className="text-white/80 text-lg leading-snug">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-8">
          <div className="mb-16">
            <span className="tag block mb-4">How We Help</span>
            <h2 className="serif text-3xl md:text-4xl font-normal" style={{ letterSpacing: "-0.01em" }}>
              Capabilities relevant to {cmsData.companyName}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {activeCapabilities.map((cap) => (
              <div
                key={cap.id}
                className="capability-card border border-white/8 rounded-2xl p-8"
                style={{ background: "rgba(255,255,255,0.02)" }}
              >
                <span className="gold text-2xl block mb-6">{cap.icon}</span>
                <h3 className="text-white font-medium text-lg mb-3">{cap.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRENDS */}
      <section className="py-32 border-t border-white/5" style={{ background: "rgba(255,255,255,0.01)" }}>
        <div className="max-w-6xl mx-auto px-8">
          <div className="mb-16">
            <span className="tag block mb-4">Market Context</span>
            <h2 className="serif text-3xl md:text-4xl font-normal" style={{ letterSpacing: "-0.01em" }}>
              What is shaping logistics investment decisions in 2026
            </h2>
          </div>
          <div className="space-y-0">
            {cmsData.trends.map((trend, i) => (
              <div
                key={i}
                className="grid grid-cols-12 gap-8 py-8 border-t border-white/5 group"
              >
                <div className="col-span-1">
                  <span className="gold text-xs" style={{ letterSpacing: "0.2em" }}>
                    0{i + 1}
                  </span>
                </div>
                <div className="col-span-4">
                  <h3 className="text-white font-medium">{trend.title}</h3>
                </div>
                <div className="col-span-6">
                  <p className="text-white/40 text-sm leading-relaxed">{trend.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-8">
          <span className="tag block mb-16">What Clients Say</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cmsData.testimonials.map((t, i) => (
              <div
                key={i}
                className="rounded-2xl p-10 border border-white/8"
                style={{ background: "rgba(200,169,110,0.03)" }}
              >
                <p className="serif text-xl text-white/80 leading-relaxed mb-8 italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <span className="line-accent" style={{ width: "24px" }} />
                  <span className="text-white/30 text-xs" style={{ letterSpacing: "0.05em" }}>
                    {t.author}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDY REFERENCE */}
      <section className="py-16 border-t border-white/5" style={{ background: "rgba(255,255,255,0.01)" }}>
        <div className="max-w-6xl mx-auto px-8 flex items-center gap-6">
          <span className="tag">Related Work</span>
          <span className="nav-dot" />
          <span className="text-white/40 text-sm">{cmsData.caseStudyReference}</span>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-40 border-t border-white/5 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 50% 100%, rgba(200,169,110,0.06) 0%, transparent 60%)",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-8 text-center">
          <span className="tag block mb-8">Ready to Start</span>
          <h2
            className="serif text-5xl md:text-6xl font-normal mb-8"
            style={{ letterSpacing: "-0.02em" }}
          >
            Let's build something
            <br />
            <em className="gold not-italic">worth investing in</em>
          </h2>
          <p className="text-white/40 mb-12 text-lg max-w-md mx-auto leading-relaxed">
            This page was prepared specifically for {cmsData.name} at {cmsData.companyName}.
          </p>
          <button className="cta-btn font-semibold px-10 py-5 rounded-full text-base">
            {cmsData.finalCta} →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-10">
        <div className="max-w-6xl mx-auto px-8 flex items-center justify-between">
          <span className="text-white/20 text-xs" style={{ letterSpacing: "0.1em" }}>
            FLOWSTATE © 2026
          </span>
          <span className="text-white/20 text-xs">
            Prepared for {cmsData.name} · {cmsData.companyName}
          </span>
        </div>
      </footer>
    </div>
  );
}
