"use client"

import React, { useRef } from "react"
import { Button } from "@/components/ui/button"
import { motion, useInView } from "framer-motion"
import {
  Radar,
  Trash2,
  Eye,
  BarChart3,
  Zap,
  Code2,
  FolderTree,
  Palette,
  Download,
  ChevronRight,
  Github,
  Twitter,
  Play,
} from "lucide-react"

function AnimatedSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function FeatureCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}

function StaticCodePreview() {
  const codeLines = [
    { line: 1, content: "function processUser(user) {", type: "code" },
    { line: 2, content: "  console.log('Processing user:', user);", type: "log" },
    { line: 3, content: "  const validated = validateUser(user);", type: "code" },
    { line: 4, content: "  console.warn('Deprecated validation');", type: "warn" },
    { line: 5, content: "  if (!validated) {", type: "code" },
    { line: 6, content: "    console.error('Validation failed');", type: "error" },
    { line: 7, content: "    return null;", type: "code" },
    { line: 8, content: "  }", type: "code" },
    { line: 9, content: "  console.debug('User passed validation');", type: "debug" },
    { line: 10, content: "  return saveUser(validated);", type: "code" },
    { line: 11, content: "}", type: "code" },
  ]

  const typeColors: Record<string, string> = {
    log: "var(--log-blue)",
    warn: "var(--warn-yellow)",
    error: "var(--error-red)",
    debug: "var(--debug-green)",
    code: "transparent",
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
      <div className="flex items-center justify-between border-b border-border bg-secondary/30 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-[var(--error-red)]" />
          <div className="h-3 w-3 rounded-full bg-[var(--warn-yellow)]" />
          <div className="h-3 w-3 rounded-full bg-[var(--debug-green)]" />
          <span className="ml-4 text-sm text-muted-foreground">userService.js</span>
        </div>
      </div>
      <div className="p-4 font-mono text-sm">
        <div className="space-y-0.5">
          {codeLines.map((line, index) => (
            <motion.div
              key={line.line}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`rounded px-2 py-1 ${
                line.type !== "code" ? "border-l-2" : ""
              }`}
              style={{
                borderLeftColor: line.type !== "code" ? typeColors[line.type] : "transparent",
                backgroundColor: line.type !== "code" ? `color-mix(in oklch, ${typeColors[line.type]} 15%, transparent)` : "transparent",
              }}
            >
              <span className="mr-4 inline-block w-5 select-none text-right text-muted-foreground/50">
                {line.line}
              </span>
              <span
                style={{
                  color: line.type !== "code" ? typeColors[line.type] : "var(--muted-foreground)",
                }}
              >
                {line.content}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--log-blue)]">
              <Radar className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold">LogRadar</span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#demo" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Demo</a>
            <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Features</a>
            <a href="#commands" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Commands</a>
          </div>
          <Button 
            className="gap-2"
            onClick={() => window.open('vscode:extension/logradar', '_blank')}
          >
            <Download className="h-4 w-4" />
            Install Free
          </Button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-32">
        {/* Animated gradient orbs - placed first so they're behind everything */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[var(--log-blue)]/20 blur-[120px]"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -top-20 -right-40 h-[400px] w-[400px] rounded-full bg-[var(--debug-green)]/15 blur-[100px]"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-[var(--warn-yellow)]/10 blur-[150px]"
        />
        
        {/* Grid pattern - SVG-based for reliability */}
        <div className="absolute inset-0 z-[1]">
          <svg className="absolute inset-0 h-full w-full" style={{ maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse at center, black 0%, transparent 70%)' }}>
            <defs>
              <pattern id="hero-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid)" />
          </svg>
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm"
            >
              <span className="text-[var(--log-blue)]">Free & Open Source</span>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-balance text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
            >
              Stop shipping{" "}
              <span className="text-[var(--log-blue)]">debug code</span>{" "}
              to production
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl"
            >
              Find and remove console statements instantly. LogRadar highlights and removes
              console.log, console.warn, console.error, and console.debug statements
              from your codebase with a single command.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Button 
                size="lg" 
                className="w-full gap-2 sm:w-auto"
                onClick={() => window.open('vscode:extension/logradar', '_blank')}
              >
                <Download className="h-5 w-5" />
                Install in VS Code
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full gap-2 sm:w-auto bg-transparent"
                onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Play className="h-4 w-4" />
                Try Demo
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-card/50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { value: "4", label: "Console Types Supported", color: "var(--log-blue)" },
            { value: "13", label: "Powerful Commands", color: "var(--warn-yellow)" },
            { value: "100%", label: "Free Forever", color: "var(--debug-green)" },
            { value: "0", label: "Leftover Debug Code", color: "var(--error-red)" },
          ].map((stat, index) => (
            <AnimatedSection key={stat.label} delay={index * 0.1}>
              <div className="text-center">
                <div className="text-3xl font-bold sm:text-4xl" style={{ color: stat.color }}>{stat.value}</div>
                <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Code Preview Section */}
      <section id="demo" className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              See it in action
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              LogRadar highlights console statements with color-coded indicators so you can spot them instantly.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="mx-auto max-w-3xl">
              <StaticCodePreview />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-y border-border bg-card/30 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to clean your code
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Powerful features designed to make console cleanup effortless
            </p>
          </AnimatedSection>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Eye, title: "Smart Highlighting", desc: "Instantly see all console statements color-coded by type. Blue for log, yellow for warn, red for error, green for debug.", color: "var(--log-blue)" },
              { icon: Trash2, title: "Selective Removal", desc: "Remove specific console types or all at once. Keep your error handling while removing debug logs.", color: "var(--warn-yellow)" },
              { icon: FolderTree, title: "Workspace Analysis", desc: "Scan your entire workspace at once. Find every console statement across all files instantly.", color: "var(--debug-green)" },
              { icon: BarChart3, title: "Statistics Dashboard", desc: "Get a breakdown of all console statements in your file. Know exactly what you're dealing with.", color: "var(--error-red)" },
              { icon: Palette, title: "Customizable Colors", desc: "Personalize highlight colors to match your theme. Full control over background and border colors.", color: "var(--log-blue)" },
              { icon: Zap, title: "Toggle On/Off", desc: "Enable or disable highlighting with a single command. Stay focused when you need to.", color: "var(--warn-yellow)" },
            ].map((feature, index) => (
              <FeatureCard key={feature.title} delay={index * 0.1}>
                <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-opacity-50 hover:-translate-y-1 hover:shadow-lg"
                  style={{ ["--hover-color" as string]: feature.color }}
                >
                  <div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `color-mix(in oklch, ${feature.color} 15%, transparent)` }}
                  >
                    <feature.icon className="h-6 w-6" style={{ color: feature.color }} />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.desc}</p>
                </div>
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <AnimatedSection>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Ship cleaner code,{" "}
                <span className="text-[var(--log-blue)]">faster</span>
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Stop manually hunting for console statements. LogRadar automates
                the tedious cleanup work so you can focus on what matters.
              </p>

              <div className="mt-10 space-y-6">
                {[
                  { icon: Code2, title: "No More Embarrassing Logs", desc: "Never accidentally deploy console.log(\"testing 123\") to production again.", color: "var(--log-blue)" },
                  { icon: Zap, title: "Save Hours Every Week", desc: "What used to take minutes per file now takes seconds for your entire project.", color: "var(--warn-yellow)" },
                  { icon: BarChart3, title: "Understand Your Codebase", desc: "See statistics on console usage to identify areas that need attention.", color: "var(--debug-green)" },
                ].map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                      style={{ backgroundColor: `color-mix(in oklch, ${benefit.color} 15%, transparent)` }}
                    >
                      <benefit.icon className="h-5 w-5" style={{ color: benefit.color }} />
                    </div>
                    <div>
                      <h3 className="font-semibold">{benefit.title}</h3>
                      <p className="mt-1 text-muted-foreground">{benefit.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="relative">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="overflow-hidden rounded-xl border border-border bg-card p-6"
                >
                  <div className="mb-4 flex items-center gap-2">
                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="h-2 w-2 rounded-full bg-[var(--debug-green)]"
                    />
                    <span className="text-sm text-muted-foreground">LogRadar Statistics</span>
                  </div>
                  <div className="space-y-4">
                    {[
                      { type: "console.log", count: 12, color: "var(--log-blue)" },
                      { type: "console.warn", count: 3, color: "var(--warn-yellow)" },
                      { type: "console.error", count: 5, color: "var(--error-red)" },
                      { type: "console.debug", count: 2, color: "var(--debug-green)" },
                    ].map((stat, index) => (
                      <motion.div
                        key={stat.type}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                        className="flex items-center justify-between rounded-lg bg-secondary/50 p-4"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-3 w-3 rounded-full" style={{ backgroundColor: stat.color }} />
                          <span>{stat.type}</span>
                        </div>
                        <span className="font-mono" style={{ color: stat.color }}>{stat.count}</span>
                      </motion.div>
                    ))}
                  </div>
                  <div className="mt-6 border-t border-border pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Total statements</span>
                      <span className="text-xl font-bold">22</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Commands Section */}
      <section id="commands" className="border-y border-border bg-card/30 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Powerful commands at your fingertips
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Access all commands via the command palette (Cmd/Ctrl + Shift + P)
            </p>
          </AnimatedSection>

          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            <AnimatedSection delay={0.1}>
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                  <Code2 className="h-5 w-5 text-[var(--log-blue)]" />
                  Current File
                </h3>
                <div className="space-y-3">
                  {[
                    { label: "Remove All Console", icon: Trash2 },
                    { label: "Remove console.log", color: "var(--log-blue)" },
                    { label: "Remove console.warn", color: "var(--warn-yellow)" },
                    { label: "Remove console.error", color: "var(--error-red)" },
                    { label: "Remove console.debug", color: "var(--debug-green)" },
                    { label: "Show Statistics", icon: BarChart3 },
                  ].map((cmd, index) => (
                    <motion.div
                      key={cmd.label}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3 font-mono text-sm"
                    >
                      <span>{cmd.label}</span>
                      {cmd.icon ? (
                        <cmd.icon className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cmd.color }} />
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                  <FolderTree className="h-5 w-5 text-[var(--debug-green)]" />
                  Entire Workspace
                </h3>
                <div className="space-y-3">
                  {[
                    { label: "Analyze Workspace", icon: Radar },
                    { label: "Remove All Console", icon: Trash2 },
                    { label: "Remove console.log", color: "var(--log-blue)" },
                    { label: "Remove console.warn", color: "var(--warn-yellow)" },
                    { label: "Remove console.error", color: "var(--error-red)" },
                    { label: "Remove console.debug", color: "var(--debug-green)" },
                    { label: "Toggle Highlighting", icon: Eye },
                  ].map((cmd, index) => (
                    <motion.div
                      key={cmd.label}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3 font-mono text-sm"
                    >
                      <span>{cmd.label}</span>
                      {cmd.icon ? (
                        <cmd.icon className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cmd.color }} />
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Open Source Section */}
      <section className="border-y border-border bg-card/50 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mx-auto max-w-3xl text-center mb-16">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/30 px-4 py-2">
              <Github className="h-4 w-4 text-[var(--log-blue)]" />
              <span className="text-sm font-medium">Open Source</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Built by the community, for developers
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              LogRadar is 100% open source. Contribute features, report bugs, or just browse the code. Everyone's contributions matter.
            </p>
          </AnimatedSection>

          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Contribute Code",
                description: "Add features, fix bugs, improve performance. Whether it's your first contribution or your hundredth, we'd love your help.",
                icon: Code2,
                color: "var(--log-blue)",
              },
              {
                title: "Report Issues",
                description: "Found a bug? Have a feature idea? Open an issue on GitHub and help make LogRadar better for everyone.",
                icon: Radar,
                color: "var(--error-red)",
              },
              {
                title: "Share & Spread",
                description: "Love LogRadar? Star us on GitHub, tweet about it, or recommend it to your developer friends.",
                icon: Download,
                color: "var(--debug-green)",
              },
            ].map((item, index) => (
              <FeatureCard key={item.title} delay={index * 0.1}>
                <div className="flex flex-col rounded-lg border border-border bg-card p-6 transition-all hover:border-[var(--log-blue)]/50 hover:shadow-lg">
                  <div 
                    className="flex h-12 w-12 items-center justify-center rounded-lg mb-4"
                    style={{ backgroundColor: `color-mix(in oklch, ${item.color} 20%, transparent)` }}
                  >
                    <item.icon className="h-6 w-6" style={{ color: item.color }} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground flex-1 mb-4">{item.description}</p>
                  <motion.a
                    href="https://github.com/anasjmirza/logradar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[var(--log-blue)] text-muted-foreground"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    Visit GitHub
                    <ChevronRight className="h-4 w-4" />
                  </motion.a>
                </div>
              </FeatureCard>
            ))}
          </div>

          <AnimatedSection delay={0.3} className="mt-16 text-center">
            <p className="mb-6 text-muted-foreground">
              Have questions about contributing? Check out our GitHub repository.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Button 
                size="lg" 
                className="gap-2"
                onClick={() => window.open('https://github.com/anasjmirza/logradar', '_blank')}
              >
                <Github className="h-5 w-5" />
                Contribute on GitHub
              </Button>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to clean up your code?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Install LogRadar for free and start shipping cleaner code today.
              No sign-up required, no credit card, just clean code.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Button 
                size="lg" 
                className="w-full gap-2 sm:w-auto"
                onClick={() => window.open('https://open-vsx.org/extension/anas/logradar', '_blank')}
              >
                <Download className="h-5 w-5" />
                Install in VS Code
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full gap-2 sm:w-auto bg-transparent"
                onClick={() => window.open('https://open-vsx.org/extension/anas/logradar', '_blank')}
              >
                View on Marketplace
                <ChevronRight className="h-4 w-4" />
              </Button>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 text-sm text-muted-foreground"
            >
              Or search "LogRadar" in VS Code Extensions
            </motion.p>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--log-blue)]">
                <Radar className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold">LogRadar</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="https://github.com/anasjmirza/logradar" className="text-muted-foreground transition-colors hover:text-foreground">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <a href="https://x.com/anasjmirza" className="text-muted-foreground transition-colors hover:text-foreground">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              Free & Open Source
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
