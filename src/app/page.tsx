import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/DeepVision/Navbar';
import { 
  ShieldCheck, 
  Search, 
  Cpu, 
  Clock, 
  Lock, 
  FileCheck, 
  ArrowRight,
  Fingerprint
} from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary py-24 text-primary-foreground md:py-32">
          <div className="absolute inset-0 z-0 opacity-10">
            <Image 
              src="https://picsum.photos/seed/deepvision-hero/1200/600"
              alt="Background"
              fill
              className="object-cover"
              data-ai-hint="neural network digital"
            />
          </div>
          <div className="container relative z-10 mx-auto px-4 text-center">
            <div className="mx-auto mb-6 flex max-w-fit items-center gap-2 rounded-full bg-accent/20 px-4 py-1.5 text-sm font-medium text-accent-foreground backdrop-blur-sm border border-accent/30">
              <Fingerprint className="h-4 w-4" />
              Next-Gen Deepfake Defense
            </div>
            <h1 className="mb-6 text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl font-headline">
              Unmask Digital Deception with <span className="text-accent">AI Precision</span>
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-primary-foreground/80 md:text-xl">
              Protect your integrity with CNN-LSTM forensic analysis. DeepVision detects spatial artifacts and temporal inconsistencies in real-time.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground w-full sm:w-auto h-14 px-8 text-lg font-bold" asChild>
                <Link href="/dashboard">
                  Try DeepVision Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/20 bg-transparent hover:bg-primary-foreground/10 text-primary-foreground w-full sm:w-auto h-14 px-8 text-lg font-bold">
                Watch Demo
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-primary md:text-4xl font-headline">Enterprise-Grade Forensics</h2>
              <p className="mx-auto max-w-2xl text-muted-foreground">
                Our hybrid neural architecture combines the spatial intelligence of CNNs with the sequential memory of LSTMs for unmatched accuracy.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <FeatureCard 
                icon={<Cpu className="h-6 w-6" />}
                title="CNN Spatial Extraction"
                description="Leverages ResNet50 for identifying minute per-frame manipulation artifacts invisible to the human eye."
              />
              <FeatureCard 
                icon={<Clock className="h-6 w-6" />}
                title="LSTM Temporal Analysis"
                description="Detects flickering and movement inconsistencies across video sequences to verify natural flow."
              />
              <FeatureCard 
                icon={<Lock className="h-6 w-6" />}
                title="Transfer Learning"
                description="Pre-trained on FaceForensics++ and DFDC datasets to ensure high recall against sophisticated attacks."
              />
              <FeatureCard 
                icon={<FileCheck className="h-6 w-6" />}
                title="Instant Reports"
                description="Receive a detailed breakdown including confidence scores and highlighted suspicious video regions."
              />
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-24 bg-muted/30 border-y">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div>
                <h2 className="mb-6 text-3xl font-bold text-primary font-headline">Why DeepVision Matters</h2>
                <div className="space-y-6">
                  <ImpactPoint 
                    title="Defend Media Integrity" 
                    desc="Journalists and newsrooms can verify user-generated content before publication." 
                  />
                  <ImpactPoint 
                    title="Biometric Security" 
                    desc="Protect KYC processes and digital identities from injection and presentation attacks." 
                  />
                  <ImpactPoint 
                    title="Legal & Forensic Use" 
                    desc="Empower legal teams with verifiable AI evidence for digital video evidence." 
                  />
                </div>
              </div>
              <div className="relative h-[400px] overflow-hidden rounded-2xl shadow-2xl">
                <Image 
                  src="https://picsum.photos/seed/face-scan/800/600"
                  alt="AI Visualization"
                  fill
                  className="object-cover"
                  data-ai-hint="facial recognition"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex items-end p-8">
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                    <p className="text-white font-medium text-lg italic">
                      "DeepVision provides the speed and accuracy we need to combat the growing threat of synthetic misinformation."
                    </p>
                    <p className="text-accent font-bold mt-2">— Tech Forensics Weekly</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary text-primary-foreground text-center">
          <div className="container mx-auto px-4">
            <h2 className="mb-6 text-3xl font-bold font-headline">Ready to scan your first video?</h2>
            <p className="mb-10 text-primary-foreground/70 max-w-xl mx-auto">
              Join thousands of users securing their digital presence. No credit card required to start your first analysis.
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold h-14 px-10" asChild>
              <Link href="/dashboard">Get Started Now</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 bg-background">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <div className="flex items-center justify-center gap-2 mb-4">
             <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold text-primary font-headline">DeepVision</span>
          </div>
          <p className="text-sm">© 2025 DeepVision AI. All rights reserved. Forensic-grade digital verification.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
      <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary">
        {icon}
      </div>
      <h3 className="mb-3 text-xl font-bold text-primary">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function ImpactPoint({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent">
        <Search className="h-4 w-4" />
      </div>
      <div>
        <h4 className="font-bold text-primary">{title}</h4>
        <p className="text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}