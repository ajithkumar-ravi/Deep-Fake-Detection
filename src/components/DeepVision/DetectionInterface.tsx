"use client"

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, Play, Loader2, Video, ScanFace, BrainCircuit, Search, CheckCircle2 } from 'lucide-react';
import { detectDeepfakesInRealTime } from '@/ai/flows/detect-deepfakes-in-real-time';
import { extractSpatialFeatures } from '@/ai/flows/extract-spatial-features-with-cnn';
import { analyzeTemporalFeaturesWithLSTM } from '@/ai/flows/analyze-temporal-features-with-lstm';
import { AnalysisResults } from './AnalysisResults';
import { useToast } from '@/hooks/use-toast';

export function DetectionInterface() {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [analysisStep, setAnalysisStep] = useState<string>('');
  const [results, setResults] = useState<any>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) {
        toast({ title: "File too large", description: "Maximum file size is 50MB", variant: "destructive" });
        return;
      }
      setVideoFile(file);
      setVideoPreviewUrl(URL.createObjectURL(file));
      setResults(null);
      setProgress(0);
    }
  };

  const startAnalysis = async () => {
    if (!videoPreviewUrl || !videoFile) return;

    setIsAnalyzing(true);
    setProgress(0);
    setAnalysisStep('Loading video buffer...');

    try {
      // 1. Convert video to Data URI (simplified for prototype)
      const reader = new FileReader();
      const videoDataUriPromise = new Promise<string>((resolve) => {
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.readAsDataURL(videoFile);
      });
      const videoDataUri = await videoDataUriPromise;

      // 2. Mock Preprocessing & Face Detection (UI Simulation)
      setProgress(20);
      setAnalysisStep('Extracting frames and detecting facial regions...');
      await new Promise(r => setTimeout(r, 1500));
      
      // 3. Spatial Feature Extraction (CNN)
      setProgress(40);
      setAnalysisStep('Performing spatial analysis with CNN (ResNet50)...');
      // Capture a frame for analysis
      const canvas = canvasRef.current;
      const video = videoRef.current;
      let spatialFeatures = "";
      if (canvas && video) {
        canvas.width = 224;
        canvas.height = 224;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(video, 0, 0, 224, 224);
        const frameUri = canvas.toDataURL('image/jpeg');
        const spatialResult = await extractSpatialFeatures({ 
          faceFrameDataUri: frameUri,
          cnnModelName: 'ResNet50'
        });
        spatialFeatures = spatialResult.featureVector;
      }

      // 4. Temporal Feature Analysis (LSTM)
      setProgress(60);
      setAnalysisStep('Processing temporal sequences with Bidirectional LSTM...');
      const temporalResult = await analyzeTemporalFeaturesWithLSTM({
        cnnExtractedFeatures: spatialFeatures || "mock_features_vector_sample"
      });

      // 5. Overall Real-time Detection
      setProgress(80);
      setAnalysisStep('Aggregating neural outputs for final classification...');
      const overallResult = await detectDeepfakesInRealTime({ videoDataUri });

      setProgress(100);
      setAnalysisStep('Analysis complete.');
      
      setResults({
        ...overallResult,
        ...temporalResult
      });
    } catch (error) {
      console.error(error);
      toast({ title: "Analysis failed", description: "Could not process video. Please try a different file.", variant: "destructive" });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8 py-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <Card className="border-primary/10 bg-white shadow-xl shadow-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary font-headline">
              <Video className="h-5 w-5" />
              Source Video
            </CardTitle>
            <CardDescription>Upload an MP4 or MOV file for analysis (Max 50MB)</CardDescription>
          </CardHeader>
          <CardContent>
            {!videoPreviewUrl ? (
              <label className="flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/20 bg-muted/30 transition-all hover:bg-muted/50">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <div className="mb-4 rounded-full bg-primary/10 p-4">
                    <Upload className="h-8 w-8 text-primary" />
                  </div>
                  <p className="mb-2 text-sm font-semibold">Click to upload</p>
                  <p className="text-xs text-muted-foreground">MP4, MOV or AVI</p>
                </div>
                <input type="file" className="hidden" accept="video/*" onChange={handleFileChange} />
              </label>
            ) : (
              <div className="relative overflow-hidden rounded-xl border shadow-inner">
                <video 
                  ref={videoRef}
                  src={videoPreviewUrl} 
                  className="h-auto w-full max-h-[400px]" 
                  controls 
                />
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="absolute right-4 top-4 bg-background/80 backdrop-blur-sm"
                  onClick={() => {
                    setVideoPreviewUrl(null);
                    setVideoFile(null);
                    setResults(null);
                  }}
                >
                  Change Video
                </Button>
                {/* Hidden canvas for frame capture */}
                <canvas ref={canvasRef} className="hidden" />
              </div>
            )}

            <Button 
              className="mt-6 w-full bg-primary hover:bg-primary/90 text-white h-12 text-lg font-semibold" 
              disabled={!videoPreviewUrl || isAnalyzing}
              onClick={startAnalysis}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing Sequence...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-5 w-5" />
                  Begin Forensic Analysis
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card className="border-primary/10 bg-white shadow-xl shadow-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary font-headline">
              <BrainCircuit className="h-5 w-5" />
              Neural Processing Pipeline
            </CardTitle>
            <CardDescription>Visualizing the CNN-LSTM detection layers</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative space-y-8 before:absolute before:left-4 before:top-2 before:h-[calc(100%-16px)] before:w-0.5 before:bg-muted">
              <Step 
                icon={<Upload />} 
                title="Input Pipeline" 
                desc="Frame extraction & normalization" 
                active={progress >= 20} 
                loading={isAnalyzing && progress < 20}
              />
              <Step 
                icon={<ScanFace />} 
                title="Face Detection (MTCNN)" 
                desc="Isolating region of interest" 
                active={progress >= 40} 
                loading={isAnalyzing && progress >= 20 && progress < 40}
              />
              <Step 
                icon={<BrainCircuit />} 
                title="Spatial CNN (ResNet50)" 
                desc="Extracting local artifacts" 
                active={progress >= 60} 
                loading={isAnalyzing && progress >= 40 && progress < 60}
              />
              <Step 
                icon={<Loader2 />} 
                title="Temporal LSTM" 
                desc="Analyzing sequence consistency" 
                active={progress >= 80} 
                loading={isAnalyzing && progress >= 60 && progress < 80}
              />
              <Step 
                icon={<CheckCircle2 />} 
                title="Decision Layer" 
                desc="Binary classification output" 
                active={progress >= 100} 
                loading={isAnalyzing && progress >= 80 && progress < 100}
              />
            </div>

            {isAnalyzing && (
              <div className="space-y-2 pt-4">
                <div className="flex justify-between text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <span>{analysisStep}</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {results && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <AnalysisResults results={results} />
        </div>
      )}
    </div>
  );
}

function Step({ icon, title, desc, active, loading }: { icon: React.ReactNode, title: string, desc: string, active: boolean, loading: boolean }) {
  return (
    <div className={`relative flex gap-4 pl-10 transition-opacity ${active ? 'opacity-100' : 'opacity-40'}`}>
      <div className={`absolute left-0 z-10 flex h-8 w-8 items-center justify-center rounded-full border bg-background shadow-sm ${active ? 'border-accent text-accent' : 'border-muted text-muted-foreground'}`}>
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : React.cloneElement(icon as React.ReactElement, { className: 'h-4 w-4' })}
      </div>
      <div>
        <h4 className={`text-sm font-bold ${active ? 'text-foreground' : 'text-muted-foreground'}`}>{title}</h4>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}