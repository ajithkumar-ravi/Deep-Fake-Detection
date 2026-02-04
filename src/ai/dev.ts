import { config } from 'dotenv';
config();

import '@/ai/flows/detect-deepfakes-in-real-time.ts';
import '@/ai/flows/extract-spatial-features-with-cnn.ts';
import '@/ai/flows/analyze-temporal-features-with-lstm.ts';