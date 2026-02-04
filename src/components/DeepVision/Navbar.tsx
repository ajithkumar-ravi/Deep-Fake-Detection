import Link from 'next/link';
import { Eye, ShieldCheck, Info, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
            <Eye className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-primary font-headline">DeepVision</span>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          <Link href="/dashboard" className="text-sm font-medium transition-colors hover:text-accent flex items-center gap-1">
            <Activity className="h-4 w-4" />
            Detection
          </Link>
          <Link href="#features" className="text-sm font-medium transition-colors hover:text-accent flex items-center gap-1">
            <ShieldCheck className="h-4 w-4" />
            Security
          </Link>
          <Link href="#about" className="text-sm font-medium transition-colors hover:text-accent flex items-center gap-1">
            <Info className="h-4 w-4" />
            About
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard">Log In</Link>
          </Button>
          <Button size="sm" className="bg-accent hover:bg-accent/90" asChild>
            <Link href="/dashboard">Start Scan</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}