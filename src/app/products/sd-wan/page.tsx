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
    title: "Application Awareness",
    description:
      "Deep packet inspection identifies 3,000+ applications in real time and routes each across the optimal path.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="20" height="20" rx="4" />
        <circle cx="10" cy="10" r="2" />
        <circle cx="18" cy="10" r="2" />
        <circle cx="10" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
        <path d="M12 10h4M10 12v4M18 12v4M12 18h4" />
      </svg>
    ),
  },
  {
    title: "Zero-Touch Provisioning",
    description:
      "Ship a box to any branch — it auto-configures from the central orchestrator. No on-site engineer needed.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="8" width="18" height="12" rx="2" />
        <path d="M14 4v4M10 4h8" />
        <path d="M11 14l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Hybrid WAN",
    description:
      "Blend MPLS, broadband and LTE into a single overlay. Get MPLS-like performance at broadband economics.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20h20" />
        <path d="M7 20V10l7-6 7 6v10" />
        <path d="M4 20l3-4M24 20l-3-4" />
        <rect x="11" y="14" width="6" height="6" rx="1" />
      </svg>
    ),
  },
  {
    title: "Centralized Control",
    description:
      "Single-pane orchestrator gives you real-time visibility, policy management and analytics across every edge.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="14" r="4" />
        <path d="M14 4v6M14 18v6M4 14h6M18 14h6" />
        <path d="M7 7l4.5 4.5M16.5 16.5L21 21M7 21l4.5-4.5M16.5 11.5L21 7" />
      </svg>
    ),
  },
  {
    title: "Auto Failover",
    description:
      "Sub-second failover between links keeps business running even when a primary circuit goes down.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 14h8l2-6 4 12 2-6h4" />
      </svg>
    ),
  },
  {
    title: "Cloud-First",
    description:
      "Direct breakout to SaaS and IaaS from the branch — no back-hauling traffic through the data centre.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 20a6 6 0 0 1-.5-11A8 8 0 0 1 24 11a5 5 0 0 1 0 9H8z" />
        <path d="M14 15v5M11 18l3 2 3-2" />
      </svg>
    ),
  },
];

function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const steps = [
    { num: "01", title: "Assess", desc: "We audit your current WAN, map applications and define SLA targets." },
    { num: "02", title: "Design", desc: "Our architects build an overlay topology blending MPLS, broadband and LTE." },
    { num: "03", title: "Deploy", desc: "Zero-touch CPE ships to each site — configuration is pushed from the cloud." },
    { num: "04", title: "Optimise", desc: "AI-driven analytics continuously re-route traffic for peak performance." },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.from(".hiw-header", {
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

      // Horizontal Timeline Line
      gsap.fromTo(
        ".timeline-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: ".hiw-grid",
            start: "top 70%",
          },
        }
      );

      // Step Cards Stagger
      gsap.from(".step-card", {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.2,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: ".hiw-grid",
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 lg:py-32 relative" ref={sectionRef}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-0 w-[600px] h-[400px] bg-brand-pink/5 rounded-full blur-[120px]" />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <div className="mb-14">
          <div className="hiw-header flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-brand-pink" />
            <span className="text-xs font-mono text-txt-dim uppercase tracking-[0.3em]">
              How It Works
            </span>
          </div>
          <h2 className="hiw-header font-display font-extrabold text-2xl sm:text-3xl text-txt-primary">
            From legacy WAN to <span className="gradient-text">software-defined</span>
          </h2>
        </div>

        <div className="hiw-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="step-card relative hover:-translate-y-2 transition-transform duration-300"
            >
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-[60px] left-1/2 w-full h-[2px] z-0 px-8">
                  <div className="w-full h-full bg-border-mid rounded-full overflow-hidden">
                    <div className="timeline-line w-full h-full bg-gradient-to-r from-brand-pink via-accent-blue to-accent-cyan origin-left" />
                  </div>
                </div>
              )}
              
              <div className="card-item relative z-10 p-6 h-full border border-border-dim bg-navy/80 backdrop-blur-md">
                <span className="block font-mono text-4xl font-black text-brand-pink/10 mb-4 mix-blend-screen">{step.num}</span>
                <h3 className="font-display font-bold text-lg text-txt-primary mb-3">{step.title}</h3>
                <p className="text-txt-muted text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OverlayDiagram() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header Entrance
      gsap.from(".overlay-header", {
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

      // Entire Box Fade
      gsap.from(".overlay-box", {
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".overlay-box",
          start: "top 75%",
        },
      });

      // Orchestrator Ping (Pulse effect instead of just CSS ping)
      gsap.to(".orchestrator-ping", {
        scale: 1.5,
        opacity: 0,
        duration: 1.5,
        repeat: -1,
        ease: "power1.out",
      });

      // Connecting lines drawing (from orchestrator / links down to nodes)
      gsap.fromTo(
        ".ctrl-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1,
          stagger: 0.1,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".overlay-box",
            start: "top 60%",
          },
        }
      );

      // Edge Nodes popping
      gsap.from(".edge-node", {
        y: 20,
        opacity: 0,
        scale: 0.8,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: ".overlay-box",
          start: "top 55%",
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 lg:py-32" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-12">
          <div className="overlay-header flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-brand-pink" />
            <span className="text-xs font-mono text-txt-dim uppercase tracking-[0.3em]">
              Architecture
            </span>
          </div>
          <h2 className="overlay-header font-display font-extrabold text-2xl sm:text-3xl text-txt-primary">
            Overlay <span className="gradient-text">architecture</span>
          </h2>
        </div>

        <div className="overlay-box relative p-8 sm:p-12 lg:p-16 bg-navy/40 border-y border-brand-pink/10 overflow-hidden backdrop-blur-sm shadow-[0_0_50px_rgba(217,70,239,0.02)]">
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:30px_30px]" />
          
          {/* Orchestrator layer */}
          <div className="relative text-center mb-16 z-10">
            <div className="inline-flex items-center gap-3 px-6 py-4 bg-elevated/80 border border-brand-pink/30 rounded-card shadow-[0_0_20px_rgba(217,70,239,0.1)]">
              <div className="relative w-3 h-3">
                <div className="absolute inset-0 rounded-full bg-brand-pink" />
                <div className="orchestrator-ping absolute inset-0 rounded-full bg-brand-pink" />
              </div>
              <span className="font-mono text-sm font-bold text-txt-primary uppercase tracking-wider">
                Central Orchestrator
              </span>
            </div>
            {/* Control plane line dropping down to transport layer */}
            <div className="ctrl-line outline-none border-none origin-top mx-auto w-[2px] h-10 mt-2 bg-gradient-to-b from-brand-pink/30 to-brand-pink/5" />
          </div>

          {/* Connection layer */}
          <div className="relative flex items-center justify-center mb-16 z-10">
            <div className="absolute w-[80%] h-[1px] bg-gradient-to-r from-transparent via-brand-pink/20 to-transparent" />
            <div className="flex gap-4 sm:gap-8">
              {["MPLS", "Broadband", "LTE/5G"].map((label) => (
                <div key={label} className="relative group">
                  <div className="absolute inset-0 bg-brand-pink/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="relative z-10 px-4 py-2 bg-navy border border-brand-pink/30 rounded-full text-xs font-mono font-bold text-txt-primary uppercase shadow-md">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Lines down to edges */}
          <div className="relative z-0 h-10 -mt-16 mb-6 flex justify-around px-8 sm:px-16 pointer-events-none">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="ctrl-line w-[1px] h-full bg-gradient-to-b from-brand-pink/10 to-transparent origin-top" />
            ))}
          </div>

          {/* Edge layer */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {["HQ", "Branch A", "Branch B", "Cloud"].map((site) => (
              <div key={site} className="edge-node flex flex-col items-center gap-4 p-5 sm:p-6 bg-deep/80 border border-border-dim rounded-card hover:border-accent-cyan/50 hover:bg-elevated/40 transition-all cursor-crosshair group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-blue/0 via-accent-cyan/50 to-accent-blue/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-12 h-12 rounded-full bg-navy border border-brand-pink/20 flex items-center justify-center shadow-inner group-hover:border-accent-cyan group-hover:shadow-[0_0_15px_rgba(0,212,255,0.2)] transition-all">
                  <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-txt-muted group-hover:text-accent-cyan transition-colors">
                    <rect x="2" y="4" width="12" height="8" rx="1" />
                    <path d="M5 8h6" />
                  </svg>
                </div>
                <span className="text-xs font-mono font-semibold text-txt-primary uppercase tracking-wide group-hover:text-accent-cyan transition-colors">{site}</span>
                <span className="text-[9px] font-mono text-txt-dim uppercase px-2 py-0.5 border border-border-dim rounded bg-navy/50">Edge Node</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function SdWanPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Products"
        title="SD-WAN"
        titleAccent=""
        description="Application-aware routing with centralized orchestration. Transform your WAN from rigid and expensive to agile and intelligent."
        badge="Software-Defined"
      />

      <section className="py-20 lg:py-32 relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-pink/5 rounded-full blur-[150px] -z-10" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <FeatureGrid features={features} columns={3} />
        </div>
      </section>

      <HowItWorks />
      <OverlayDiagram />

      <CTABanner
        heading="Modernise your WAN"
        description="Book a demo of our SD-WAN orchestrator and see application-level analytics in action."
        ctaText="Book a Demo →"
        ctaHref="/contact"
      />
    </PageShell>
  );
}
