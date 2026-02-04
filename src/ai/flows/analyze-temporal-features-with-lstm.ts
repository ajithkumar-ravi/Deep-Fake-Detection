'use server';
/**
 * @fileOverview Analyzes temporal sequences of CNN-extracted features using LSTM networks to identify inconsistencies indicative of deepfakes.
 *
 * - analyzeTemporalFeaturesWithLSTM - A function that handles the temporal feature analysis process.
 * - AnalyzeTemporalFeaturesWithLSTMInput - The input type for the analyzeTemporalFeaturesWithLSTM function.
 * - AnalyzeTemporalFeaturesWithLSTMOutput - The return type for the analyzeTemporalFeaturesWithLSTM function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeTemporalFeaturesWithLSTMInputSchema = z.object({
  cnnExtractedFeatures: z
    .string()
    .describe(
      'CNN-extracted features from a sequence of face frames, represented as a string.'
    ),
});
export type AnalyzeTemporalFeaturesWithLSTMInput = z.infer<
  typeof AnalyzeTemporalFeaturesWithLSTMInputSchema
>;

const AnalyzeTemporalFeaturesWithLSTMOutputSchema = z.object({
  deepfakeLikelihood: z
    .number()
    .describe(
      'The likelihood that the video is a deepfake, ranging from 0 to 1.'
    ),
  suspiciousFrames: z
    .array(z.number())
    .describe(
      'An array of frame indices where deepfake artifacts are most apparent.'
    ),
  confidenceScore: z
    .number()
    .describe(
      'A confidence score indicating the certainty of the deepfake detection.'
    ),
});
export type AnalyzeTemporalFeaturesWithLSTMOutput = z.infer<
  typeof AnalyzeTemporalFeaturesWithLSTMOutputSchema
>;

export async function analyzeTemporalFeaturesWithLSTM(
  input: AnalyzeTemporalFeaturesWithLSTMInput
): Promise<AnalyzeTemporalFeaturesWithLSTMOutput> {
  return analyzeTemporalFeaturesWithLSTMFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeTemporalFeaturesWithLSTMPrompt',
  input: {schema: AnalyzeTemporalFeaturesWithLSTMInputSchema},
  output: {schema: AnalyzeTemporalFeaturesWithLSTMOutputSchema},
  prompt: `You are an AI researcher specializing in deepfake detection. Analyze the given CNN-extracted features from a sequence of face frames using LSTM networks to identify inconsistencies indicative of deepfakes.

CNN-extracted Features: {{{cnnExtractedFeatures}}}

Based on your analysis, determine the likelihood that the video is a deepfake, identify suspicious frames where deepfake artifacts are most apparent, and provide a confidence score for your detection.

Output the deepfake likelihood as a number between 0 and 1, the suspicious frames as an array of frame indices, and the confidence score as a number indicating the certainty of your detection.

Consider temporal inconsistencies and anomalies in the feature sequences to make your determination.`,
});

const analyzeTemporalFeaturesWithLSTMFlow = ai.defineFlow(
  {
    name: 'analyzeTemporalFeaturesWithLSTMFlow',
    inputSchema: AnalyzeTemporalFeaturesWithLSTMInputSchema,
    outputSchema: AnalyzeTemporalFeaturesWithLSTMOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
