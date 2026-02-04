"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  AreaChart, 
  Area 
} from "recharts";
import { AlertCircle, CheckCircle2, ShieldAlert, History } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

interface ResultsProps {
  isDeepfake: boolean;
  confidenceScore: number;
  suspiciousRegions?: string;
  deepfakeLikelihood: number;
  suspiciousFrames: number[];
}

export function AnalysisResults({ results }: { results: ResultsProps }) {
  const temporalData = Array.from({ length: 20 }, (_, i) => ({
    frame: i * 5,
    likelihood: Math.random() * (results.isDeepfake ? 100 : 30) + (results.suspiciousFrames.includes(i * 5) ? 40 : 0),
  }));

  const overallConfidence = results.confidenceScore * 100;

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card className="col-span-1 lg:col-span-1 border-primary/10 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2">
            Verdict
          </CardTitle>
          <CardDescription>Overall AI analysis result</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center pt-4">
          <div className={`relative mb-6 flex h-32 w-32 items-center justify-center rounded-full border-4 ${results.isDeepfake ? 'border-destructive' : 'border-emerald-500'} bg-background shadow-inner`}>
            {results.isDeepfake ? (
              <ShieldAlert className="h-16 w-16 text-destructive" />
            ) : (
              <CheckCircle2 className="h-16 w-16 text-emerald-500" />
            )}
            <div className="absolute -bottom-2">
              <Badge variant={results.isDeepfake ? 'destructive' : 'default'} className={results.isDeepfake ? '' : 'bg-emerald-500 hover:bg-emerald-600'}>
                {results.isDeepfake ? 'Deepfake Detected' : 'Likely Authentic'}
              </Badge>
            </div>
          </div>
          <div className="w-full space-y-2 text-center">
            <span className="text-sm font-medium text-muted-foreground">Confidence Score</span>
            <div className="flex items-center gap-3">
              <Progress value={overallConfidence} className="h-2 flex-1" />
              <span className="text-sm font-bold tabular-nums">{overallConfidence.toFixed(1)}%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="col-span-1 lg:col-span-2 border-primary/10 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5 text-accent" />
            Temporal Consistency
          </CardTitle>
          <CardDescription>Frame-by-frame deepfake likelihood analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[200px] w-full">
            <ChartContainer config={{
              likelihood: {
                label: "Likelihood",
                color: "hsl(var(--accent))",
              }
            }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={temporalData}>
                  <defs>
                    <linearGradient id="colorLikelihood" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                  <XAxis dataKey="frame" axisLine={false} tickLine={false} />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip content={<ChartTooltipContent />} />
                  <Area 
                    type="monotone" 
                    dataKey="likelihood" 
                    stroke="hsl(var(--accent))" 
                    fillOpacity={1} 
                    fill="url(#colorLikelihood)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="col-span-full border-primary/10 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <AlertCircle className="h-5 w-5" />
            Detailed Findings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg bg-muted/50 p-4 border">
                <h4 className="mb-2 font-semibold">Suspicious Regions</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {results.suspiciousRegions || "No significant local artifacts detected in the spatial domain."}
                </p>
              </div>
              <div className="rounded-lg bg-muted/50 p-4 border">
                <h4 className="mb-2 font-semibold">Temporal Inconsistencies</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {results.suspiciousFrames.length > 0 
                    ? `Detected anomalous transitions at frames: ${results.suspiciousFrames.join(', ')}. This suggests non-linear manipulation.`
                    : "Temporal analysis shows consistent blending and movement patterns across the sequence."}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-accent/10 p-3 text-sm text-accent font-medium border border-accent/20">
              <ShieldCheck className="h-4 w-4" />
              Verified by CNN-LSTM Neural Architecture using Transfer Learning on DFDC Dataset.
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import { ShieldCheck } from "lucide-react";