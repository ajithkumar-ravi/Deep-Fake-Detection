import { Navbar } from '@/components/DeepVision/Navbar';
import { DetectionInterface } from '@/components/DeepVision/DetectionInterface';
import { ShieldAlert, Info, History } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function Dashboard() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F0F2F5]">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-primary font-headline">Detection Center</h1>
          <p className="text-muted-foreground">Secure neural analysis for deepfake detection</p>
        </div>

        <Alert className="mb-8 border-accent/20 bg-accent/5">
          <Info className="h-4 w-4 text-accent" />
          <AlertTitle className="text-accent font-bold">Privacy Notice</AlertTitle>
          <AlertDescription className="text-accent/80">
            Uploaded videos are processed in real-time. We do not store your raw video files after analysis is complete.
          </AlertDescription>
        </Alert>

        <DetectionInterface />
      </main>

      <footer className="border-t py-6 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center text-xs text-muted-foreground uppercase tracking-widest">
          DeepVision Neural Core v2.4.1 • Model: CNN-LSTM Bi-Directional Sequence Analysis
        </div>
      </footer>
    </div>
  );
}