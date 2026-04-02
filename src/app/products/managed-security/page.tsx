"use client";

import { useLayoutEffect, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import CTABanner from "@/components/CTABanner";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ─── Animated Threat Dot ─── */
function ThreatDot({ delay, x, y }: { delay: number; x: number; y: number }) {
  return (
    <div
      className="threat-dot absolute w-2 h-2 rounded-full bg-status-down opacity-0"
      style={{ left: `${x}%`, top: `${y}%` }}
      data-delay={delay}
    >
      <div className="absolute inset-0 rounded-full bg-status-down animate-ping opacity-40" />
    </div>
  );
}

/* ─── Split Screen: Threat Monitor + Stats ─── */
function SplitThreatMonitor() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [blockedCount, setBlockedCount] = useState(2413847);
  const [isActive, setIsActive] = useState(false);

  // Counter loop
  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setBlockedCount((c) => c + Math.floor(Math.random() * 12 + 1));
    }, 200);
    return () => clearInterval(interval);
  }, [isActive]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.from(".monitor-header", {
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

      // Split Box Entrance
      gsap.from(".split-box", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".split-box",
          start: "top 75%",
          onEnter: () => setIsActive(true),
        },
      });

      // Left Panel: Threat Dots continuous animation map
      const dots = gsap.utils.toArray(".threat-dot");
      dots.forEach((dot: any) => {
        const delay = parseFloat(dot.getAttribute("data-delay") || "0");
        gsap.to(dot, {
          opacity: 1,
          scale: 1.2,
          duration: 1.2,
          yoyo: true,
          repeat: -1,
          delay: delay,
          repeatDelay: Math.random() * 2 + 0.5,
          ease: "power1.inOut",
        });
      });

      // Center Shield Pulse
      gsap.to(".shield-icon", {
        scale: 1.08,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Right Stats Stagger
      gsap.from(".stat-block", {
        x: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".split-box",
          start: "top 70%",
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { label: "Threats Blocked Today", value: blockedCount.toLocaleString(), color: "text-status-down", mono: true },
    { label: "Mean Time to Detect", value: "<5 min", color: "text-status-warn", mono: false },
    { label: "SOC Uptime", value: "99.99%", color: "text-status-up", mono: false },
  ];

  return (
    <section className="py-20 lg:py-28 relative" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-12">
          <div className="monitor-header flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-brand-pink" />
            <span className="text-xs font-mono text-txt-dim uppercase tracking-[0.3em]">Live Protection</span>
          </div>
          <h2 className="monitor-header font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-txt-primary">
            Real-time <span className="gradient-text">threat neutralisation</span>
          </h2>
        </div>

        <div className="split-box grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border-dim rounded-card overflow-hidden shadow-2xl">
          {/* Left: Threat Monitor */}
          <div className="relative h-[360px] lg:h-[480px] bg-navy/90 border-b lg:border-b-0 lg:border-r border-border-dim overflow-hidden">
            <div className="absolute inset-0 opacity-[0.15]" style={{
              backgroundImage: "radial-gradient(circle, rgba(56,136,255,0.4) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }} />
            
            {/* Animated threat dots generated with deterministic-like randoms for stability */}
            {Array.from({ length: 18 }).map((_, i) => {
              // Note: math random is fine for visual dots that mount once.
              const x = Math.random() * 90 + 5;
              const y = Math.random() * 80 + 10;
              return <ThreatDot key={i} delay={i * 0.3} x={x} y={y} />;
            })}
            
            {/* Shield center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="shield-icon w-24 h-24 rounded-full border-2 border-accent-blue/40 flex items-center justify-center bg-deep/80 backdrop-blur-md shadow-[0_0_30px_rgba(56,136,255,0.2)]">
                <svg width="36" height="36" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent-blue">
                  <path d="M14 3l10 4v7c0 5.5-4 10.5-10 12C8 24.5 4 19.5 4 14V7l10-4z" />
                  <path d="M10 14l3 3 5-5" />
                </svg>
              </div>
            </div>
            <div className="absolute bottom-6 left-6 px-4 py-2 bg-deep/90 border border-border-mid rounded-pill backdrop-blur-md">
              <span className="text-[10px] font-mono font-bold text-status-up flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-status-up animate-pulse" />
                MONITORING ACTIVE
              </span>
            </div>
          </div>

          {/* Right: Stats stacking vertically */}
          <div className="flex flex-col bg-deep/40">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`stat-block flex-1 p-8 lg:p-12 flex flex-col justify-center ${i < stats.length - 1 ? "border-b border-border-dim" : ""} hover:bg-navy/50 transition-colors`}
              >
                <span className={`block font-display font-extrabold text-4xl lg:text-5xl ${stat.color} mb-2 ${stat.mono ? "font-mono tabular-nums tracking-tight" : ""}`}>
                  {stat.value}
                </span>
                <span className="text-txt-dim text-xs font-mono font-bold uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Horizontal Scrolling Defense Layers ─── */
function DefenseInDepth() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const layers = [
    { name: "Perimeter", num: "01", items: ["Next-Gen Firewall", "WAF", "IPS/IDS"], color: "border-status-down/40", text: "text-status-down" },
    { name: "Network", num: "02", items: ["DDoS Scrubbing", "Micro-Segmentation", "DNS Security"], color: "border-status-warn/40", text: "text-status-warn" },
    { name: "Endpoint", num: "03", items: ["EDR", "Patch Management", "Device Posture"], color: "border-accent-cyan/40", text: "text-accent-cyan" },
    { name: "Identity", num: "04", items: ["MFA", "Zero Trust", "PAM"], color: "border-accent-blue/40", text: "text-accent-blue" },
    { name: "Data", num: "05", items: ["Encryption at Rest", "DLP", "Backup & Recovery"], color: "border-status-up/40", text: "text-status-up" },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header Entrance
      gsap.from(".defense-header", {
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

      // Horizontal Layer Cards
      gsap.from(".layer-card", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "back.out(1)",
        scrollTrigger: {
          trigger: ".layers-scroll",
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
        <div className="mb-4">
          <div className="defense-header flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-brand-pink" />
            <span className="text-xs font-mono text-txt-dim uppercase tracking-[0.3em]">Defence in Depth</span>
          </div>
          <h2 className="defense-header font-display font-extrabold text-2xl sm:text-3xl text-txt-primary mb-2">
            Five layers of <span className="gradient-text">protection</span>
          </h2>
          <p className="defense-header text-txt-muted text-sm">Scroll to explore each security layer</p>
        </div>
      </div>

      <div className="layers-scroll overflow-x-auto pb-8 scrollbar-hide">
        <div className="flex gap-5 px-6 lg:px-12 min-w-max">
          {layers.map((layer, i) => (
            <div
              key={layer.name}
              className={`layer-card relative w-[300px] shrink-0 p-8 rounded-card border ${layer.color} bg-navy/60 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.5)] group hover:-translate-y-2 transition-transform duration-300`}
              style={{ marginTop: i * 16 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br from-transparent to-current opacity-5 rounded-card pointer-events-none ${layer.text}`} />
              <div className="flex items-center justify-between mb-6">
                <span className={`font-mono font-black text-xl ${layer.text} opacity-50`}>{layer.num}</span>
                <svg width="24" height="24" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className={layer.text}>
                  <path d="M10 2l7 3v5c0 4-3 7.5-7 8.5C6 17.5 3 14 3 10V5l7-3z" />
                </svg>
              </div>
              <h3 className="font-display font-bold text-2xl text-txt-primary mb-5">{layer.name}</h3>
              <div className="space-y-3">
                {layer.items.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className={`w-1.5 h-1.5 rounded-full ${layer.text.replace("text-", "bg-")}`} />
                    <span className="text-sm font-medium text-txt-muted group-hover:text-txt-secondary transition-colors">{item}</span>
                  </div>
                ))}
              </div>
              {i < layers.length - 1 && (
                <div className="absolute -right-4 top-1/2 -translate-y-1/2 text-border-mid hidden md:block z-20">
                  <svg width="18" height="18" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 3l4 4-4 4" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Compliance Badges Masonry ─── */
function ComplianceBadges() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const certs = [
    { name: "ISO 27001", desc: "Information Security Management", size: "large" },
    { name: "SOC 2 Type II", desc: "Service Organisation Controls", size: "small" },
    { name: "PCI-DSS", desc: "Payment Card Industry Standard", size: "small" },
    { name: "HIPAA", desc: "Health Data Protection", size: "medium" },
    { name: "GDPR", desc: "EU Data Privacy Regulation", size: "medium" },
    { name: "NIST CSF", desc: "Cybersecurity Framework", size: "large" },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.from(".comp-header", {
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

      // Badges Stagger
      gsap.from(".comp-badge", {
        scale: 0.9,
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: ".comp-grid",
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 lg:py-28 relative" ref={sectionRef}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent-blue/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <div className="mb-12">
          <div className="comp-header flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-brand-pink" />
            <span className="text-xs font-mono text-txt-dim uppercase tracking-[0.3em]">Compliance</span>
          </div>
          <h2 className="comp-header font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-txt-primary">
            Audit-ready from <span className="gradient-text">day one</span>
          </h2>
        </div>

        <div className="comp-grid columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {certs.map((cert) => (
            <div
              key={cert.name}
              className={`comp-badge break-inside-avoid p-8 bg-navy/60 border border-border-dim rounded-card hover:border-accent-blue/40 hover:bg-deep/80 hover:shadow-[0_10px_30px_rgba(56,136,255,0.05)] transition-all duration-300 group ${
                cert.size === "large" ? "py-16" : cert.size === "medium" ? "py-12" : "py-8"
              }`}
            >
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 rounded-full border-2 border-border-mid bg-elevated/80 flex items-center justify-center group-hover:border-accent-blue/50 group-hover:scale-110 transition-all duration-300 shadow-inner">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent-blue">
                    <path d="M12 2l8 3v6c0 5-3 9-8 10.5C7 20 4 16 4 11V5l8-3z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
              </div>
              <h3 className="font-display font-bold text-xl text-txt-primary text-center mb-2">{cert.name}</h3>
              <p className="text-txt-dim text-xs font-mono font-medium text-center uppercase tracking-widest">{cert.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ManagedSecurityPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Products"
        title="Managed"
        titleAccent="Security"
        description="Enterprise-grade protection without the enterprise-grade headcount. Our SOC watches your perimeter so you can focus on your business."
        badge="Security Services"
      />
      <SplitThreatMonitor />
      <DefenseInDepth />
      <ComplianceBadges />
      <CTABanner
        heading="Protect your enterprise"
        description="Get a security assessment and threat landscape report for your organisation."
        ctaText="Request Assessment →"
        ctaHref="/contact"
      />
    </PageShell>
  );
}
