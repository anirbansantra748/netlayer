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
    title: "Private Network",
    description:
      "Traffic never traverses the public internet. Fully isolated Layer 3 VPN with per-customer VRFs for maximum security.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="10" width="18" height="12" rx="2" />
        <path d="M9 10V7a5 5 0 0 1 10 0v3" />
        <circle cx="14" cy="17" r="2" />
      </svg>
    ),
  },
  {
    title: "QoS Traffic Engineering",
    description:
      "Prioritise voice, video and critical applications with granular Class of Service policies across every node.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20h4v4H4zM10 14h4v10h-4zM16 8h4v16h-4zM22 4h4v20h-4z" />
      </svg>
    ),
  },
  {
    title: "Multi-site Mesh",
    description:
      "Connect dozens of branches, data centres and cloud zones in a fully meshed or hub-spoke topology.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="6" r="3" />
        <circle cx="6" cy="22" r="3" />
        <circle cx="22" cy="22" r="3" />
        <path d="M14 9v4M8.5 20L12 15M19.5 20L16 15" />
        <path d="M9 22h10" />
      </svg>
    ),
  },
  {
    title: "Class of Service",
    description:
      "Up to 6 CoS queues with DSCP marking, allowing fine-grained traffic shaping across real-time, interactive and bulk classes.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h20M4 12h14M4 18h8M4 24h20" />
        <circle cx="24" cy="12" r="2" />
        <circle cx="18" cy="18" r="2" />
      </svg>
    ),
  },
  {
    title: "Managed CPE",
    description:
      "We deploy, configure and maintain customer-premises equipment so your team can focus on business outcomes.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="8" width="22" height="12" rx="2" />
        <circle cx="8" cy="14" r="1.5" />
        <circle cx="14" cy="14" r="1.5" />
        <path d="M19 12v4M21 12v4" />
        <path d="M8 20v3M20 20v3" />
      </svg>
    ),
  },
  {
    title: "Pan-India Reach",
    description:
      "Leverage our backbone spanning 1,200+ cities and 50+ PoPs to connect every branch, campus and remote site nationwide.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="14" r="10" />
        <ellipse cx="14" cy="14" rx="5" ry="10" />
        <path d="M4 14h20M6 8h16M6 20h16" />
      </svg>
    ),
  },
];

function TopologyDiagram() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.from(".topo-header", {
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

      // Cards Entrance
      gsap.from(".topo-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".topo-grid",
          start: "top 75%",
        },
      });

      // Hub & Spoke Animation
      // Target SVG lines
      gsap.fromTo(
        ".hub-line",
        { opacity: 0, strokeDashoffset: 100 },
        {
          opacity: 1,
          strokeDashoffset: 0,
          duration: 1.5,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".topo-grid",
            start: "top 60%",
          },
        }
      );
      
      // Target Hub and Nodes
      gsap.from(".hub-node", {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: ".topo-grid",
          start: "top 60%",
        },
      });
      gsap.from(".spoke-node", {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.2, // sync with lines roughly
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: ".topo-grid",
          start: "top 60%",
        },
      });

      // Full Mesh Animation
      gsap.fromTo(
        ".mesh-line",
        { opacity: 0 },
        {
          opacity: 0.4,
          duration: 1,
          stagger: 0.05,
          scrollTrigger: {
            trigger: ".mesh-card",
            start: "top 60%",
          },
        }
      );
      gsap.from(".mesh-node", {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: ".mesh-card",
          start: "top 60%",
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 lg:py-32 relative" ref={sectionRef}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-brand-pink/5 rounded-full blur-[120px]" />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <div className="mb-16">
          <div className="topo-header flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-brand-pink" />
            <span className="text-xs font-mono text-txt-dim uppercase tracking-[0.3em]">
              Network Topology
            </span>
          </div>
          <h2 className="topo-header font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-txt-primary">
            Flexible <span className="gradient-text">topologies</span>
          </h2>
        </div>

        <div className="topo-grid grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Hub & Spoke */}
          <div className="topo-card card-item !p-8 overflow-hidden group hover:border-border-bright transition-all duration-300 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <h3 className="relative z-10 font-display font-bold text-lg text-txt-primary mb-2">Hub &amp; Spoke</h3>
            <p className="relative z-10 text-txt-muted text-sm mb-8">Central hub connects to all branch offices. Cost-effective for centralised architectures.</p>
            
            <div className="relative h-64 flex items-center justify-center">
              {/* Hub */}
              <div className="hub-node absolute w-16 h-16 rounded-full bg-accent-blue/10 border-2 border-accent-blue flex items-center justify-center z-20 shadow-[0_0_20px_rgba(56,136,255,0.2)] shadow-accent-blue/20">
                <span className="text-[10px] font-mono text-accent-blue uppercase font-bold">Hub</span>
              </div>
              {/* Spokes Container */}
              <div className="absolute inset-0">
                {/* SVG Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="-140 -100 280 200">
                  {[
                    { x: -90, y: -70 },
                    { x: 90, y: -70 },
                    { x: -110, y: 30 },
                    { x: 110, y: 30 },
                    { x: 0, y: 90 },
                  ].map((node, i) => {
                    // Length rough calc for dash array
                    const len = Math.sqrt(node.x * node.x + node.y * node.y);
                    return (
                      <line
                        key={i}
                        className="hub-line"
                        x1="0" y1="0" x2={node.x} y2={node.y}
                        stroke="#3888ff" 
                        strokeWidth="1.5"
                        strokeDasharray={len}
                        strokeDashoffset={len}
                      />
                    );
                  })}
                </svg>
                
                {/* Spoke Nodes */}
                {[
                  { x: -90, y: -70, label: "BR-1" },
                  { x: 90, y: -70, label: "BR-2" },
                  { x: -110, y: 30, label: "BR-3" },
                  { x: 110, y: 30, label: "BR-4" },
                  { x: 0, y: 90, label: "DC" },
                ].map((node) => (
                  <div
                    key={node.label}
                    className="spoke-node absolute w-10 h-10 rounded-full bg-navy border border-border-bright flex items-center justify-center z-10 shadow-lg"
                    style={{
                      left: `calc(50% + ${node.x}px - 20px)`,
                      top: `calc(50% + ${node.y}px - 20px)`,
                    }}
                  >
                    <span className="text-[9px] font-mono text-txt-muted">{node.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Full Mesh */}
          <div className="topo-card mesh-card card-item !p-8 overflow-hidden group hover:border-border-bright transition-all duration-300 relative">
            <div className="absolute inset-0 bg-gradient-to-bl from-accent-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <h3 className="relative z-10 font-display font-bold text-lg text-txt-primary mb-2">Full Mesh</h3>
            <p className="relative z-10 text-txt-muted text-sm mb-8">Every site connects to every other site. Maximum redundancy and lowest inter-site latency.</p>
            
            <div className="relative h-64 flex items-center justify-center">
              {(() => {
                const nodes = [
                  { x: 0, y: -80, label: "DC-1" },
                  { x: 95, y: -25, label: "DC-2" },
                  { x: 60, y: 75, label: "BR-1" },
                  { x: -60, y: 75, label: "BR-2" },
                  { x: -95, y: -25, label: "BR-3" },
                ];
                const lines: React.ReactNode[] = [];
                for (let a = 0; a < nodes.length; a++) {
                  for (let b = a + 1; b < nodes.length; b++) {
                    lines.push(
                      <line
                        key={`${a}-${b}`}
                        className="mesh-line opacity-0"
                        x1={nodes[a].x} y1={nodes[a].y}
                        x2={nodes[b].x} y2={nodes[b].y}
                        stroke="#00d4ff" 
                        strokeWidth="1" 
                      />
                    );
                  }
                }
                return (
                  <>
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="-120 -100 240 200">
                      {lines}
                    </svg>
                    {nodes.map((node) => (
                      <div
                        key={node.label}
                        className="mesh-node absolute w-12 h-12 rounded-full bg-navy border-2 border-accent-cyan/40 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(0,212,255,0.15)] group-hover:border-accent-cyan/80 transition-colors duration-300"
                        style={{
                          left: `calc(50% + ${node.x}px - 24px)`,
                          top: `calc(50% + ${node.y}px - 24px)`,
                        }}
                      >
                        <span className="text-[9px] font-mono font-bold text-accent-cyan">{node.label}</span>
                      </div>
                    ))}
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function MplsVpnPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Products"
        title="MPLS"
        titleAccent="VPN"
        description="Private multi-site connectivity with enterprise-grade QoS. Build a secure, high-performance WAN across every branch, data centre and cloud zone."
        badge="Private WAN"
      />

      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <FeatureGrid features={features} columns={3} />
        </div>
      </section>

      <TopologyDiagram />

      <CTABanner
        heading="Design your private network"
        description="Our solution architects will map your topology and deliver a proposal in 48 hours."
        ctaText="Get a Network Design →"
        ctaHref="/contact"
      />
    </PageShell>
  );
}
