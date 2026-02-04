'use server';

/**
 * @fileOverview Extracts spatial features from preprocessed face frames using a pre-trained CNN.
 *
 * - extractSpatialFeatures - A function that extracts spatial features from preprocessed face frames.
 * - ExtractSpatialFeaturesInput - The input type for the extractSpatialFeatures function.
 * - ExtractSpatialFeaturesOutput - The return type for the extractSpatialFeatures function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractSpatialFeaturesInputSchema = z.object({
  faceFrameDataUri: z
    .string()
    .describe(
      'A preprocessed face frame, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' +
        'This should be a cropped and resized image of a face extracted from a video frame.'
    ),
  cnnModelName: z
    .string()
    .default('ResNet50')
    .describe(
      'The name of the pre-trained CNN model to use for feature extraction. Options: ResNet50, VGG16, InceptionV3, EfficientNet.'
    ),
});
export type ExtractSpatialFeaturesInput = z.infer<typeof ExtractSpatialFeaturesInputSchema>;

const ExtractSpatialFeaturesOutputSchema = z.object({
  featureVector: z
    .string()
    .describe(
      'A feature vector extracted from the CNN intermediate layers, suitable for input to an LSTM network.'
    ),
});
export type ExtractSpatialFeaturesOutput = z.infer<typeof ExtractSpatialFeaturesOutputSchema>;

export async function extractSpatialFeatures(input: ExtractSpatialFeaturesInput): Promise<ExtractSpatialFeaturesOutput> {
  return extractSpatialFeaturesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractSpatialFeaturesPrompt',
  input: {schema: ExtractSpatialFeaturesInputSchema},
  output: {schema: ExtractSpatialFeaturesOutputSchema},
  prompt: `You are an AI expert in image processing and deep learning.

You will receive a preprocessed face frame from a video and your task is to extract spatial features from it using a pre-trained CNN.
Specifically, you will use the CNN model: {{{cnnModelName}}} to process the image.

Here is the preprocessed face frame:
{{media url=faceFrameDataUri}}

Extract a feature vector from the intermediate layers of the CNN. The feature vector should capture the spatial characteristics of the face in the image.

Output the extracted feature vector as a string.

Ensure that the extracted feature vector is suitable for input to an LSTM network for further temporal analysis.
`, // Ensure clear instructions and formatting
});

const extractSpatialFeaturesFlow = ai.defineFlow(
  {
    name: 'extractSpatialFeaturesFlow',
    inputSchema: ExtractSpatialFeaturesInputSchema,
    outputSchema: ExtractSpatialFeaturesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
