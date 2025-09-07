
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';
import { config } from 'dotenv';

config({ path: `.env.local` });
config();

export const ai = genkit({
  plugins: [googleAI()],
});
