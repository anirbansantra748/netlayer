"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import FeatureGrid from "@/components/FeatureGrid";
import CTABanner from "@/components/CTABanner";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const features = [
  {
    title: "Dedicated Bandwidth",
    description:
      "Guaranteed throughput with no contention from other users. Your bandwidth is exclusively reserved end-to-end.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="14" r="10" />
        <path d="M14 8v6l4 2" />
        <path d="M4 14h3M21 14h3" />
      </svg>
    ),
  },
  {
    title: "Symmetric Upload/Download",
    description:
      "Equal upload and download speeds ensure smooth bi-directional data flow for VoIP, video conferencing and cloud apps.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 4v20M8 8l6-4 6 4M8 20l6 4 6-4" />
      </svg>
    ),
  },
  {
    title: "99.9% SLA",
    description:
      "Carrier-grade uptime backed by contractual SLAs with proactive monitoring and service credits.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 3l3.5 7 7.5 1-5.5 5 1.5 7.5L14 20l-7 3.5 1.5-7.5L3 11l7.5-1z" />
      </svg>
    ),
  },
  {
    title: "24/7 NOC Support",
    description:
      "Round-the-clock Network Operations Centre with dedicated engineers monitoring your circuit in real time.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="6" width="20" height="14" rx="2" />
        <path d="M10 24h8M14 20v4" />
        <circle cx="14" cy="13" r="3" />
      </svg>
    ),
  },
  {
    title: "Scalable (100Mbps–10Gbps)",
    description:
      "Start at 100 Mbps and scale seamlessly to 10 Gbps without replacing hardware or re-provisioning circuits.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 24l6-8 4 4 6-10 4 6" />
        <path d="M20 6h4v4" />
      </svg>
    ),
  },
  {
    title: "Last Mile Fiber",
    description:
      "End-to-end fiber connectivity from our backbone to your premises, eliminating copper bottlenecks.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 14h6l2-4 4 8 2-4h6" />
      </svg>
    ),
  },
];

const tiers = [
  { bandwidth: "100 Mbps", upload: "100 Mbps", sla: "99.9%", ideal: "Small offices, branches" },
  { bandwidth: "250 Mbps", upload: "250 Mbps", sla: "99.9%", ideal: "Mid-size enterprise" },
  { bandwidth: "500 Mbps", upload: "500 Mbps", sla: "99.95%", ideal: "Data-heavy operations" },
  { bandwidth: "1 Gbps", upload: "1 Gbps", sla: "99.95%", ideal: "Large enterprise, DC" },
  { bandwidth: "10 Gbps", upload: "10 Gbps", sla: "99.99%", ideal: "Hyperscale, CDN PoPs" },
];

const useCases = [
  {
    title: "Enterprise HQ",
    description: "Central office connectivity for large organisations needing predictable, dedicated performance for mission-critical applications.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="4" width="20" height="24" rx="2" />
        <path d="M10 10h4M18 10h4M10 16h4M18 16h4M10 22h12" />
      </svg>
    ),
  },
  {
    title: "Data Centre Interconnect",
    description: "High-capacity, low-latency links between data centres for replication, backup and disaster recovery workflows.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="6" width="10" height="8" rx="1" />
        <rect x="18" y="6" width="10" height="8" rx="1" />
        <rect x="4" y="18" width="10" height="8" rx="1" />
        <rect x="18" y="18" width="10" height="8" rx="1" />
        <path d="M14 10h4M14 22h4M9 14v4M23 14v4" />
      </svg>
    ),
  },
  {
    title: "SaaS & Cloud Workloads",
    description: "Symmetric bandwidth eliminates upload bottlenecks for cloud-first businesses running SaaS, VoIP and video.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 22a6 6 0 0 1-.5-12A8 8 0 0 1 24 12a5 5 0 0 1 0 10H8z" />
        <path d="M12 18l4-4 4 4" />
      </svg>
    ),
  },
];

function SpecsTable() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(".header-element", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Table rows sequential entrance
      gsap.from(".table-row", {
        x: -20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".table-container",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 lg:py-32" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-12">
          <div className="header-element flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-accent-blue" />
            <span className="text-xs font-mono text-txt-dim uppercase tracking-[0.3em]">
              Bandwidth Tiers
            </span>
          </div>
          <h2 className="header-element font-display font-extrabold text-2xl sm:text-3xl text-txt-primary">
            Choose your <span className="gradient-text">capacity</span>
          </h2>
        </div>

        <div className="table-container overflow-x-auto relative">
          <table className="w-full border-collapse min-w-[600px] relative z-10">
            <thead>
              <tr className="border-b border-border-mid">
                <th className="text-left py-4 px-4 text-xs font-mono text-txt-dim uppercase tracking-wider">Bandwidth</th>
                <th className="text-left py-4 px-4 text-xs font-mono text-txt-dim uppercase tracking-wider">Upload</th>
                <th className="text-left py-4 px-4 text-xs font-mono text-txt-dim uppercase tracking-wider">SLA</th>
                <th className="text-left py-4 px-4 text-xs font-mono text-txt-dim uppercase tracking-wider">Ideal For</th>
              </tr>
            </thead>
            <tbody>
              {tiers.map((tier) => (
                <tr
                  key={tier.bandwidth}
                  className="table-row border-b border-border-dim hover:bg-navy/40 transition-colors group cursor-default"
                >
                  <td className="py-5 px-4 font-mono text-sm text-accent-blue font-semibold group-hover:text-accent-cyan transition-colors">{tier.bandwidth}</td>
                  <td className="py-5 px-4 font-mono text-sm text-txt-secondary">{tier.upload}</td>
                  <td className="py-5 px-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-pill border border-border-mid bg-elevated/40 text-[10px] font-mono uppercase text-status-up shadow-[0_0_10px_rgba(16,185,129,0.1)]">
                      {tier.sla}
                    </span>
                  </td>
                  <td className="py-5 px-4 text-sm text-txt-muted">{tier.ideal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function UseCases() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header
      gsap.from(".uc-header", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Cards
      gsap.from(".uc-card", {
        y: 40,
        opacity: 0,
        scale: 0.95,
        duration: 0.7,
        stagger: 0.1,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: ".cards-grid",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 lg:py-32 relative" ref={sectionRef}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-brand-pink/5 rounded-full blur-[150px]" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <div className="mb-16">
          <div className="uc-header flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-accent-blue" />
            <span className="text-xs font-mono text-txt-dim uppercase tracking-[0.3em]">
              Use Cases
            </span>
          </div>
          <h2 className="uc-header font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-txt-primary">
            Built for <span className="gradient-text">demanding workloads</span>
          </h2>
        </div>

        <div className="cards-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          {useCases.map((uc) => (
            <div
              key={uc.title}
              className="uc-card relative p-8 bg-navy/50 border border-border-dim rounded-card hover:border-border-bright hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-brand-pink/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-card" />
              <div className="relative z-10 text-accent-blue mb-6 group-hover:text-accent-cyan transition-colors group-hover:scale-110 origin-left duration-300">
                {uc.icon}
              </div>
              <h3 className="relative z-10 font-display font-bold text-lg text-txt-primary mb-3">
                {uc.title}
              </h3>
              <p className="relative z-10 text-txt-muted text-sm leading-relaxed">
                {uc.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function InternetLeasedLinePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Products"
        title="Internet"
        titleAccent="Leased Line"
        description="Dedicated symmetric bandwidth that's yours and yours alone. Enterprise-grade connectivity with guaranteed performance, zero contention and end-to-end SLA."
        badge="Dedicated Circuit"
      />

      <section className="py-20 lg:py-32 relative overflow-hidden">
        {/* Pink Glow Background */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-pink/5 rounded-full blur-[150px] -z-10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-txt-primary mb-6 italic uppercase tracking-tighter">
              The <span className="gradient-text">Gold Standard</span> in Connectivity
            </h2>
            <div className="w-20 h-1 bg-brand-pink rounded-full shadow-[0_0_15px_rgba(217,70,239,0.5)]" />
          </div>
          <FeatureGrid features={features} columns={3} />
        </div>
      </section>

      <SpecsTable />
      <UseCases />

      <CTABanner
        heading="Get a dedicated leased line quote"
        description="We'll survey your site and deliver a proposal within 48 hours."
        ctaText="Request a Quote →"
        ctaHref="/contact"
      />
    </PageShell>
  );
}
