"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ShieldCheck, FileText, Image as ImageIcon, Video, Activity, Fingerprint, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: <FileText className="h-6 w-6 text-primary" />,
    title: "Fake News Detection",
    description: "Analyze articles and news sources for misinformation using advanced NLP models.",
  },
  {
    icon: <ImageIcon className="h-6 w-6 text-accent" />,
    title: "Image Deepfake Detection",
    description: "Detect manipulated images and AI-generated faces with pixel-level analysis.",
  },
  {
    icon: <Video className="h-6 w-6 text-purple-500" />,
    title: "Video Deepfake Detection",
    description: "Scan video frames for temporal inconsistencies and deepfake artifacts.",
  },
  {
    icon: <Activity className="h-6 w-6 text-green-500" />,
    title: "Sentiment Analysis",
    description: "Understand the emotional tone and potential bias in the provided content.",
  },
  {
    icon: <Fingerprint className="h-6 w-6 text-orange-500" />,
    title: "Credibility Scoring",
    description: "Get a comprehensive trust score based on source verification and cross-referencing.",
  },
]

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground overflow-hidden selection:bg-primary/30">
      {/* Background Gradients */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent/10 via-background to-background"></div>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative flex flex-col items-center justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-8"
          >
            <ShieldCheck className="mr-2 h-4 w-4" />
            AI-Powered Threat Intelligence
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-4xl text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70"
          >
            Uncover the Truth with <span className="text-primary">AI Detection</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl text-lg text-muted-foreground mb-10"
          >
            Protect yourself against misinformation, deepfakes, and manipulated media. Our advanced AI models analyze text, images, and videos to give you the confidence you need in a digital world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link href="/dashboard">
              <Button size="lg" className="rounded-full px-8 text-base h-14 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:scale-105">
                Start Analysis <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>

          {/* Hero Illustration (Abstract glass cards) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-20 relative w-full max-w-4xl h-[400px]"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-primary/20 to-accent/20 blur-3xl -z-10" />
            <div className="relative h-full w-full rounded-2xl border border-white/10 glassmorphism shadow-2xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:32px_32px]" />
              <div className="flex flex-col items-center justify-center gap-6 z-10">
                 <ShieldCheck className="h-24 w-24 text-primary opacity-80" />
                 <div className="text-xl font-medium text-foreground/80">Scanning Digital Ecosystem...</div>
                 <div className="flex gap-2">
                   <div className="h-2 w-2 rounded-full bg-primary animate-ping" />
                   <div className="h-2 w-2 rounded-full bg-accent animate-ping delay-150" />
                   <div className="h-2 w-2 rounded-full bg-purple-500 animate-ping delay-300" />
                 </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Comprehensive Analysis Suite</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Our platform utilizes state-of-the-art machine learning to verify content authenticity across all major media formats.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative p-8 rounded-2xl border bg-card hover:bg-card/50 transition-colors"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-background shadow-sm ring-1 ring-border">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* Simple Footer */}
      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} AI Truth Defender. All rights reserved.</p>
      </footer>
    </div>
  )
}
