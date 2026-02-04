'use server';
/**
 * @fileOverview This file defines a Genkit flow for real-time deepfake detection in videos.
 *
 * - detectDeepfakesInRealTime - The main function to initiate the deepfake detection flow.
 * - DetectDeepfakesInRealTimeInput - The input type for the detectDeepfakesInRealTime function.
 * - DetectDeepfakesInRealTimeOutput - The output type for the detectDeepfakesInRealTime function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectDeepfakesInRealTimeInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      'A video file as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' + 
      'The video will be processed to determine if it is a deepfake.'
    ),
});
export type DetectDeepfakesInRealTimeInput = z.infer<typeof DetectDeepfakesInRealTimeInputSchema>;

const DetectDeepfakesInRealTimeOutputSchema = z.object({
  isDeepfake: z.boolean().describe('Whether the video is likely a deepfake.'),
  confidenceScore: z
    .number()
    .describe(
      'A score indicating the likelihood that the video is a deepfake (0-1).' + 
      'Higher scores indicate a higher likelihood of being a deepfake.'
    ),
  suspiciousRegions: z
    .string()
    .optional()
    .describe(
      'A description of regions in the video where deepfake artifacts are most apparent.' + 
      'This field is optional and might not always be available.'
    ),
});
export type DetectDeepfakesInRealTimeOutput = z.infer<typeof DetectDeepfakesInRealTimeOutputSchema>;

export async function detectDeepfakesInRealTime(input: DetectDeepfakesInRealTimeInput): Promise<DetectDeepfakesInRealTimeOutput> {
  return detectDeepfakesInRealTimeFlow(input);
}

const detectDeepfakesInRealTimePrompt = ai.definePrompt({
  name: 'detectDeepfakesInRealTimePrompt',
  input: {schema: DetectDeepfakesInRealTimeInputSchema},
  output: {schema: DetectDeepfakesInRealTimeOutputSchema},
  prompt: `You are an expert in detecting deepfakes in videos in real-time.

  Analyze the provided video and determine if it is a deepfake.

  Consider temporal inconsistencies, facial artifacts, and any other anomalies indicative of deepfakes.

  Return a confidence score (0-1) indicating the likelihood that the video is a deepfake.  Explain what you saw in the video to arrive at your conclusion. Highlight any suspicious regions.

  Video: {{media url=videoDataUri}}
`,
});

const detectDeepfakesInRealTimeFlow = ai.defineFlow(
  {
    name: 'detectDeepfakesInRealTimeFlow',
    inputSchema: DetectDeepfakesInRealTimeInputSchema,
    outputSchema: DetectDeepfakesInRealTimeOutputSchema,
  },
  async input => {
    const {output} = await detectDeepfakesInRealTimePrompt(input);
    return output!;
  }
);
