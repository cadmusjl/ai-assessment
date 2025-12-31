"use client";

import { useState, useEffect } from "react";
import {
  CheckCircle2,
  FileText,
  TrendingUp,
  Shield,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  BarChart3,
  Target,
  Zap,
  Award,
  Lock,
  Lightbulb,
  Layers,
  GitBranch,
  FileCheck,
  Brain,
  Building2,
  Scale,
  Rocket,
  Sparkles,
  CircuitBoard,
  Cpu,
  Database,
  Globe,
  LineChart,
  Network,
  Fingerprint,
  ShieldCheck,
  Blocks,
} from "lucide-react";
import { EmailCaptureModal } from "@/components/email-capture-modal";
import { cn } from "@/lib/cn";

// Enhanced animated orb with more color variation
function AnimatedOrb({
  className,
  delay = 0,
  duration = 20,
  colors,
}: {
  className?: string;
  delay?: number;
  duration?: number;
  colors: string[];
}) {
  return (
    <div
      className={cn("absolute rounded-full", className)}
      style={{
        background: `radial-gradient(circle at 30% 30%, ${colors.join(", ")})`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
        filter: "blur(80px)",
      }}
    />
  );
}

// Sophisticated icon component with glow and depth
function GlowIcon({
  icon: Icon,
  gradient,
  size = "md",
  pulse = false,
}: {
  icon: React.ElementType;
  gradient: string;
  size?: "sm" | "md" | "lg" | "xl";
  pulse?: boolean;
}) {
  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-14 h-14",
    lg: "w-16 h-16",
    xl: "w-20 h-20",
  };
  const iconSizes = {
    sm: "w-5 h-5",
    md: "w-7 h-7",
    lg: "w-8 h-8",
    xl: "w-10 h-10",
  };

  return (
    <div className="relative">
      {/* Glow effect */}
      <div
        className={cn(
          "absolute inset-0 rounded-2xl opacity-60 blur-xl",
          gradient,
          pulse && "animate-pulse"
        )}
      />
      {/* Icon container */}
      <div
        className={cn(
          "relative rounded-2xl flex items-center justify-center",
          "bg-gradient-to-br border border-white/10",
          "shadow-lg backdrop-blur-sm",
          sizeClasses[size],
          gradient
        )}
      >
        {/* Inner glow */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-transparent to-white/10" />
        <Icon className={cn("relative text-white drop-shadow-lg", iconSizes[size])} />
      </div>
    </div>
  );
}

// Floating particles background
function ParticleField() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white/20 rounded-full animate-float-particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${15 + Math.random() * 20}s`,
          }}
        />
      ))}
    </div>
  );
}

// Global animated background
function GlobalBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {/* Deep base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-[#0a0f1e] to-slate-950" />

      {/* Primary color layer */}
      <div className="absolute inset-0">
        <AnimatedOrb
          className="w-[800px] h-[800px] -top-[200px] -left-[200px] opacity-40 animate-float-slow"
          colors={["#3b82f6", "#8b5cf6", "#06b6d4"]}
          delay={0}
          duration={30}
        />
        <AnimatedOrb
          className="w-[600px] h-[600px] top-[20%] -right-[100px] opacity-30 animate-float-reverse"
          colors={["#06b6d4", "#3b82f6", "#8b5cf6"]}
          delay={5}
          duration={35}
        />
        <AnimatedOrb
          className="w-[700px] h-[700px] top-[50%] left-[10%] opacity-25 animate-float-slow"
          colors={["#8b5cf6", "#ec4899", "#3b82f6"]}
          delay={10}
          duration={28}
        />
        <AnimatedOrb
          className="w-[500px] h-[500px] top-[70%] right-[20%] opacity-35 animate-float-reverse"
          colors={["#3b82f6", "#06b6d4", "#10b981"]}
          delay={15}
          duration={32}
        />
        <AnimatedOrb
          className="w-[400px] h-[400px] bottom-[10%] left-[30%] opacity-30 animate-float-slow"
          colors={["#ec4899", "#8b5cf6", "#3b82f6"]}
          delay={8}
          duration={25}
        />
      </div>

      {/* Subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }} />

      {/* Radial overlay for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />

      {/* Particle field */}
      <ParticleField />
    </div>
  );
}

// Glass card component
function GlassCard({
  children,
  className,
  hover = true,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative rounded-3xl overflow-hidden",
        "bg-white/[0.03] backdrop-blur-xl",
        "border border-white/[0.08]",
        "shadow-[0_8px_32px_rgba(0,0,0,0.3)]",
        hover && "hover:bg-white/[0.06] hover:border-white/[0.12] hover:shadow-[0_8px_40px_rgba(59,130,246,0.15)] transition-all duration-500",
        className
      )}
    >
      {/* Inner highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      {children}
    </div>
  );
}

// Animated counter for stats
function AnimatedStat({ value, suffix = "", prefix = "", label }: { value: number; suffix?: string; prefix?: string; label: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="text-center">
      <div className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent mb-2">
        {prefix}{count}{suffix}
      </div>
      <div className="text-blue-200/60 text-sm uppercase tracking-wider">{label}</div>
    </div>
  );
}

// Feature card with enhanced visuals
function FeatureCard({
  icon: Icon,
  title,
  description,
  gradient,
  iconGradient,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
  iconGradient: string;
}) {
  return (
    <GlassCard className="group p-8">
      <div className="relative z-10">
        <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
          <GlowIcon icon={Icon} gradient={iconGradient} size="lg" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
        <p className="text-blue-100/60 leading-relaxed">{description}</p>
      </div>
      {/* Hover gradient */}
      <div className={cn(
        "absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500",
        gradient
      )} />
    </GlassCard>
  );
}

// Premium report feature
function ReportFeature({ icon: Icon, title, description, index }: { icon: React.ElementType; title: string; description: string; index: number }) {
  return (
    <div
      className="flex gap-5 p-4 rounded-2xl hover:bg-white/[0.03] transition-colors group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex-shrink-0 transform group-hover:scale-110 transition-transform">
        <GlowIcon icon={Icon} gradient="from-blue-500 to-cyan-500" size="sm" />
      </div>
      <div>
        <h4 className="font-semibold text-white mb-1">{title}</h4>
        <p className="text-blue-100/50 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

const assessmentBenefits = [
  {
    icon: CircuitBoard,
    title: "AI Maturity Benchmarking",
    description: "See exactly where you stand across 10 critical AI readiness dimensions compared to industry standards.",
    gradient: "bg-gradient-to-br from-purple-500/30 to-pink-500/30",
    iconGradient: "from-purple-500 to-pink-500",
  },
  {
    icon: ShieldCheck,
    title: "Federal Compliance Alignment",
    description: "Evaluate your readiness for OMB M-24-10, DoD CDAO requirements, CMMC, and FedRAMP standards.",
    gradient: "bg-gradient-to-br from-blue-500/30 to-cyan-500/30",
    iconGradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Target,
    title: "Gap Identification",
    description: "Pinpoint specific weaknesses preventing you from competing for high-value AI contracts.",
    gradient: "bg-gradient-to-br from-orange-500/30 to-red-500/30",
    iconGradient: "from-orange-500 to-red-500",
  },
  {
    icon: Blocks,
    title: "10 Category Deep-Dive",
    description: "Comprehensive analysis across data, technology, workforce, leadership, compliance, and more.",
    gradient: "bg-gradient-to-br from-emerald-500/30 to-teal-500/30",
    iconGradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: LineChart,
    title: "Instant Scoring",
    description: "Get your AI readiness score immediately upon completion with category-level breakdowns.",
    gradient: "bg-gradient-to-br from-indigo-500/30 to-purple-500/30",
    iconGradient: "from-indigo-500 to-purple-500",
  },
  {
    icon: Fingerprint,
    title: "Secure & Confidential",
    description: "Your assessment data is encrypted and never shared. We take GovCon confidentiality seriously.",
    gradient: "bg-gradient-to-br from-slate-500/30 to-zinc-500/30",
    iconGradient: "from-slate-400 to-zinc-400",
  },
];

const premiumReportFeatures = [
  { icon: FileText, title: "Executive Summary", description: "Board-ready overview with your AI maturity score, competitive positioning, and strategic recommendations." },
  { icon: BarChart3, title: "10-Category Analysis", description: "Detailed breakdown across Data, Technology, Workforce, Leadership, Compliance, Automation, Use Cases, Governance, Change Management, and Vendor Ecosystem." },
  { icon: Target, title: "Gap Analysis with Priorities", description: "Specific identification of capability gaps ranked by impact on your ability to win AI contracts." },
  { icon: Scale, title: "OMB & CDAO Compliance Guide", description: "Detailed alignment assessment with OMB M-24-10, DoD CDAO Responsible AI requirements, and NIST AI RMF." },
  { icon: GitBranch, title: "Personalized Roadmap", description: "Step-by-step implementation plan with 30-day quick wins and 90-day strategic initiatives." },
  { icon: Lightbulb, title: "Use Case Recommendations", description: "AI application opportunities specific to your capabilities and target federal markets." },
  { icon: FileCheck, title: "Proposal-Ready Documentation", description: "Language and frameworks you can incorporate into RFP responses to demonstrate AI readiness." },
  { icon: Award, title: "Benchmark Comparisons", description: "See how your scores compare to small, mid-size, and large GovCon firms." },
];

const whyNowReasons = [
  { icon: Zap, title: "Federal AI Spending is Accelerating", description: "The federal government allocated over $3 billion for AI initiatives in FY2024, with significant increases planned. Contractors without AI capabilities are being left behind.", gradient: "from-yellow-500 to-orange-500" },
  { icon: Scale, title: "New Compliance Requirements", description: "OMB M-24-10 and DoD CDAO mandates are creating new requirements for contractors. Those who demonstrate compliance early gain competitive advantage.", gradient: "from-blue-500 to-indigo-500" },
  { icon: Building2, title: "Primes Seeking AI-Ready Subs", description: "Large primes are actively seeking subcontractors with documented AI capabilities. Your assessment results can open teaming opportunities.", gradient: "from-emerald-500 to-teal-500" },
  { icon: Rocket, title: "First-Mover Advantage", description: "Small GovCon firms establishing AI capabilities now will be positioned as the federal AI market matures over the next 3-5 years.", gradient: "from-purple-500 to-pink-500" },
];

const faqs = [
  { question: "How long does the assessment take?", answer: "The comprehensive 50-question assessment takes approximately 15-20 minutes to complete. Questions are designed to be answerable by anyone familiar with your organization's operations—no technical AI expertise required." },
  { question: "What's included in the free assessment vs. premium report?", answer: "The free assessment gives you your overall AI readiness score and high-level category breakdown. The premium report ($99) includes detailed analysis across all 10 categories, personalized recommendations, compliance alignment guidance, prioritized roadmap, benchmark comparisons, and proposal-ready documentation." },
  { question: "Who should take this assessment?", answer: "This assessment is designed for government contractors—from small businesses to mid-size firms—looking to compete for AI-related contracts or enhance their AI capabilities. Ideal for business owners, capture managers, CTOs, and BD professionals." },
  { question: "How is my data protected?", answer: "All assessment data is encrypted in transit and at rest, stored in SOC 2 compliant infrastructure, and never shared with third parties. We understand the sensitivity of GovCon competitive intelligence." },
  { question: "What if I score poorly?", answer: "A lower score isn't a failure—it's valuable intelligence. The assessment identifies exactly where to focus your efforts. Many successful GovCon firms started at 'Foundational' level and used the roadmap to systematically build capabilities." },
  { question: "Can I retake the assessment?", answer: "Yes! We recommend retaking every 6 months to track progress. Many clients use successive assessments to demonstrate capability growth to agency customers and teaming partners." },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/[0.06] last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-6 text-left focus:outline-none group"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-medium text-white pr-4 group-hover:text-blue-200 transition-colors">{question}</span>
        <div className={cn(
          "flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300",
          isOpen ? "bg-blue-500 rotate-0" : "bg-white/[0.05] rotate-0"
        )}>
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-white" />
          ) : (
            <ChevronDown className="w-5 h-5 text-blue-200/50" />
          )}
        </div>
      </button>
      <div className={cn(
        "overflow-hidden transition-all duration-500 ease-out",
        isOpen ? "max-h-96 pb-6" : "max-h-0"
      )}>
        <p className="text-blue-100/50 leading-relaxed pr-14">{answer}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen text-white relative">
      {/* Global styles */}
      <style jsx global>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.05); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes float-reverse {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-30px, 20px) scale(0.95); }
          66% { transform: translate(20px, -30px) scale(1.05); }
        }
        @keyframes float-particle {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100vh) translateX(50px); opacity: 0; }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-float-slow { animation: float-slow 25s ease-in-out infinite; }
        .animate-float-reverse { animation: float-reverse 30s ease-in-out infinite; }
        .animate-float-particle { animation: float-particle 20s linear infinite; }
        .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 8s ease infinite;
        }
      `}</style>

      {/* Global animated background */}
      <GlobalBackground />

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/40 backdrop-blur-2xl border-b border-white/[0.05]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <a
                href="https://innovixdynamix.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <GlowIcon icon={TrendingUp} gradient="from-blue-500 to-cyan-500" size="sm" />
                <div className="hidden sm:block">
                  <span className="font-bold text-white text-lg">AI Readiness</span>
                  <span className="text-blue-200/50 text-sm ml-2">by Innovix Dynamix</span>
                </div>
              </a>
              <button
                onClick={() => setIsModalOpen(true)}
                className={cn(
                  "px-6 py-3 rounded-xl font-semibold text-sm",
                  "bg-gradient-to-r from-blue-500 to-cyan-500 text-white",
                  "hover:from-blue-400 hover:to-cyan-400",
                  "shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30",
                  "transition-all duration-300 hover:scale-105",
                  "border border-white/10"
                )}
              >
                Start Assessment
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
            <div className="text-center max-w-4xl mx-auto">
              {/* Badge */}
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/[0.05] backdrop-blur-xl border border-white/[0.1] mb-10 animate-pulse-glow">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-blue-100/80 text-sm">GovCon AI Readiness Assessment</span>
                <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold">
                  50 Questions
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold leading-[1.1] tracking-tight mb-8">
                <span className="text-white">Is Your GovCon Firm</span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent animate-gradient-shift">
                  Ready for AI Contracts?
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-xl sm:text-2xl text-blue-100/60 mb-12 max-w-3xl mx-auto leading-relaxed">
                The federal AI market is exploding. Discover your AI maturity score,
                identify capability gaps, and get a roadmap to win more contracts.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-14">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className={cn(
                    "group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl",
                    "bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 text-white font-bold text-lg",
                    "hover:from-blue-400 hover:via-cyan-400 hover:to-teal-400",
                    "shadow-2xl shadow-cyan-500/30 hover:shadow-cyan-500/50",
                    "transition-all duration-300 hover:scale-105",
                    "border border-white/20"
                  )}
                >
                  Start Free Assessment
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="#premium-report"
                  className={cn(
                    "w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl",
                    "bg-white/[0.05] backdrop-blur-xl text-white font-semibold",
                    "border border-white/[0.1] hover:border-white/[0.2] hover:bg-white/[0.1]",
                    "transition-all duration-300"
                  )}
                >
                  See What&apos;s in the Report
                </a>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-blue-200/50">
                {[
                  { icon: CheckCircle2, text: "Free instant score" },
                  { icon: Lock, text: "No credit card required" },
                  { icon: Cpu, text: "15-20 minutes" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-cyan-400" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Animated stats */}
            <div className="mt-24 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-5xl mx-auto">
              <GlassCard className="p-8" hover={false}>
                <AnimatedStat value={50} label="Questions" />
              </GlassCard>
              <GlassCard className="p-8" hover={false}>
                <AnimatedStat value={10} label="Categories" />
              </GlassCard>
              <GlassCard className="p-8" hover={false}>
                <AnimatedStat value={4} label="Maturity Levels" />
              </GlassCard>
              <GlassCard className="p-8" hover={false}>
                <AnimatedStat value={99} prefix="$" label="Premium Report" />
              </GlassCard>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-10 h-10 rounded-full bg-white/[0.05] backdrop-blur-xl border border-white/[0.1] flex items-center justify-center">
              <ChevronDown className="w-5 h-5 text-blue-200/50" />
            </div>
          </div>
        </section>

        {/* Why Take This Assessment */}
        <section className="relative py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                  Why Take This Assessment?
                </span>
              </h2>
              <p className="text-xl text-blue-100/50 max-w-3xl mx-auto">
                In 15 minutes, gain clarity on your AI readiness and get a clear path forward.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {assessmentBenefits.map((benefit, index) => (
                <FeatureCard key={index} {...benefit} />
              ))}
            </div>
          </div>
        </section>

        {/* Why Now Section */}
        <section className="relative py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                  Why Now?
                </span>
              </h2>
              <p className="text-xl text-blue-100/50 max-w-3xl mx-auto">
                The federal AI landscape is shifting rapidly. Early movers will capture market share.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {whyNowReasons.map((reason, index) => (
                <GlassCard key={index} className="p-10">
                  <div className="mb-8">
                    <GlowIcon icon={reason.icon} gradient={reason.gradient} size="xl" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{reason.title}</h3>
                  <p className="text-blue-100/50 leading-relaxed text-lg">{reason.description}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* Premium Report Section */}
        <section id="premium-report" className="relative py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Left content */}
              <div className="lg:sticky lg:top-32">
                <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 mb-8">
                  <Award className="w-5 h-5 text-cyan-400" />
                  <span className="text-cyan-300 font-medium">Premium Report</span>
                </div>

                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
                  <span className="text-white">Your Complete AI</span>
                  <br />
                  <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                    Readiness Roadmap
                  </span>
                </h2>

                <p className="text-xl text-blue-100/50 mb-10 leading-relaxed">
                  The free assessment gives you your score. The premium report tells you
                  exactly what to do about it—with actionable recommendations, compliance
                  guidance, and a prioritized implementation plan.
                </p>

                <div className="flex items-baseline gap-3 mb-10">
                  <span className="text-6xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">$99</span>
                  <span className="text-blue-200/50 text-xl">one-time</span>
                </div>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className={cn(
                    "group inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl",
                    "bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 text-white font-bold text-lg",
                    "hover:from-blue-400 hover:via-cyan-400 hover:to-teal-400",
                    "shadow-2xl shadow-cyan-500/30 hover:shadow-cyan-500/50",
                    "transition-all duration-300 hover:scale-105",
                    "border border-white/20"
                  )}
                >
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <p className="text-blue-200/40 text-sm mt-6">
                  Complete the free assessment first, then unlock your full report.
                </p>
              </div>

              {/* Right content - Feature list */}
              <GlassCard className="p-10">
                <h3 className="text-2xl font-bold text-white mb-8">What&apos;s Included:</h3>
                <div className="space-y-2">
                  {premiumReportFeatures.map((feature, index) => (
                    <ReportFeature key={index} {...feature} index={index} />
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>
        </section>

        {/* Free vs Premium Comparison */}
        <section className="relative py-32">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                  Free Score vs. Premium Report
                </span>
              </h2>
              <p className="text-xl text-blue-100/50 max-w-2xl mx-auto">
                See the difference between your free assessment results and the full premium report.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Free */}
              <GlassCard className="p-10">
                <div className="text-center mb-10">
                  <span className="text-lg font-medium text-blue-200/60">Free Assessment</span>
                  <div className="text-5xl font-bold text-white mt-3">$0</div>
                </div>
                <ul className="space-y-5">
                  {[
                    "Overall AI readiness score",
                    "10-category score breakdown",
                    "Maturity level classification",
                    "High-level strengths summary",
                    "Basic gap identification",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mt-0.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      </div>
                      <span className="text-blue-100/70">{item}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className={cn(
                    "w-full mt-10 py-4 px-6 rounded-xl font-semibold",
                    "bg-white/[0.05] text-white border border-white/[0.1]",
                    "hover:bg-white/[0.1] hover:border-white/[0.2]",
                    "transition-all duration-300"
                  )}
                >
                  Start Free Assessment
                </button>
              </GlassCard>

              {/* Premium */}
              <div className="relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span className="px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-bold shadow-lg shadow-cyan-500/30">
                    Recommended
                  </span>
                </div>
                <GlassCard className="p-10 border-blue-500/30">
                  <div className="text-center mb-10">
                    <span className="text-lg font-medium text-cyan-300">Premium Report</span>
                    <div className="text-5xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent mt-3">$99</div>
                  </div>
                  <ul className="space-y-5">
                    {[
                      "Everything in Free, plus:",
                      "Detailed 10-category analysis",
                      "OMB M-24-10 & CDAO alignment",
                      "Personalized recommendations",
                      "Prioritized action roadmap",
                      "30-day & 90-day implementation plans",
                      "Benchmark comparisons",
                      "Proposal-ready documentation",
                      "PDF download for sharing",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center mt-0.5">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                        </div>
                        <span className="text-blue-100/70">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className={cn(
                      "w-full mt-10 py-4 px-6 rounded-xl font-bold",
                      "bg-gradient-to-r from-blue-500 to-cyan-500 text-white",
                      "hover:from-blue-400 hover:to-cyan-400",
                      "shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/30",
                      "transition-all duration-300 hover:scale-[1.02]"
                    )}
                  >
                    Get Started Now
                  </button>
                </GlassCard>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="relative py-32">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                  Frequently Asked Questions
                </span>
              </h2>
              <p className="text-xl text-blue-100/50">
                Everything you need to know about the assessment.
              </p>
            </div>

            <GlassCard className="p-8 sm:p-12">
              {faqs.map((faq, index) => (
                <FAQItem key={index} {...faq} />
              ))}
            </GlassCard>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative py-32">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/[0.05] backdrop-blur-xl border border-white/[0.1] mb-10">
              <Network className="w-5 h-5 text-cyan-400" />
              <span className="text-blue-100/80">Join Forward-Thinking GovCon Firms</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-8 leading-tight">
              <span className="text-white">Ready to Discover Your</span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent animate-gradient-shift">
                AI Readiness Score?
              </span>
            </h2>

            <p className="text-xl text-blue-100/50 mb-12 max-w-2xl mx-auto">
              Take the first step toward competing in the AI-driven future of federal contracting.
            </p>

            <button
              onClick={() => setIsModalOpen(true)}
              className={cn(
                "group inline-flex items-center justify-center gap-4 px-12 py-6 rounded-2xl",
                "bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 text-white font-bold text-xl",
                "hover:from-blue-400 hover:via-cyan-400 hover:to-teal-400",
                "shadow-2xl shadow-cyan-500/40 hover:shadow-cyan-500/60",
                "transition-all duration-300 hover:scale-105",
                "border border-white/20"
              )}
            >
              Start Your Free Assessment
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative border-t border-white/[0.05] py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-12">
              <div className="md:col-span-2">
                <a
                  href="https://innovixdynamix.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 mb-8 group"
                >
                  <GlowIcon icon={TrendingUp} gradient="from-blue-500 to-cyan-500" size="sm" />
                  <span className="font-bold text-2xl text-white">AI Readiness Assessment</span>
                </a>
                <p className="text-blue-100/40 mb-6 max-w-md leading-relaxed">
                  Helping government contractors assess and build AI capabilities to
                  compete in the evolving federal marketplace.
                </p>
                <p className="text-blue-200/30 text-sm">
                  A product by{" "}
                  <a
                    href="https://innovixdynamix.com"
                    className="text-cyan-400 hover:text-cyan-300 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Innovix Dynamix
                  </a>
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white mb-6">Quick Links</h3>
                <ul className="space-y-4 text-sm">
                  <li>
                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="text-blue-100/40 hover:text-white transition-colors"
                    >
                      Start Assessment
                    </button>
                  </li>
                  <li>
                    <a href="#premium-report" className="text-blue-100/40 hover:text-white transition-colors">
                      Premium Report
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://innovixdynamix.com/about"
                      className="text-blue-100/40 hover:text-white transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://innovixdynamix.com/contact"
                      className="text-blue-100/40 hover:text-white transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-white mb-6">Legal</h3>
                <ul className="space-y-4 text-sm">
                  <li>
                    <a
                      href="https://innovixdynamix.com/privacy"
                      className="text-blue-100/40 hover:text-white transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://innovixdynamix.com/terms"
                      className="text-blue-100/40 hover:text-white transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Terms of Service
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-white/[0.05] text-center text-sm text-blue-200/30">
              <p>&copy; {new Date().getFullYear()} Innovix Dynamix. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>

      {/* Email Capture Modal */}
      <EmailCaptureModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
