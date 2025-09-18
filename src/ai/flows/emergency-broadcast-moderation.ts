// src/ai/flows/emergency-broadcast-moderation.ts
'use server';

/**
 * @fileOverview Moderates emergency broadcast messages using an LLM to detect potentially dangerous content.
 *
 * - moderateBroadcast - A function that moderates the broadcast message.
 * - ModerateBroadcastInput - The input type for the moderateBroadcast function.
 * - ModerateBroadcastOutput - The return type for the moderateBroadcast function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ModerateBroadcastInputSchema = z.object({
  message: z.string().describe('The emergency broadcast message to be moderated.'),
});
export type ModerateBroadcastInput = z.infer<typeof ModerateBroadcastInputSchema>;

const ModerateBroadcastOutputSchema = z.object({
  isEmergency: z.boolean().describe('Whether the message is an actual emergency.'),
  reason: z.string().describe('The reason for the emergency classification.'),
});
export type ModerateBroadcastOutput = z.infer<typeof ModerateBroadcastOutputSchema>;

export async function moderateBroadcast(input: ModerateBroadcastInput): Promise<ModerateBroadcastOutput> {
  return moderateBroadcastFlow(input);
}

const emergencyDetectionTool = ai.defineTool(
  {
    name: 'emergencyDetection',
    description: 'Detects if a message contains emergency or dangerous content.',
    inputSchema: z.object({
      message: z.string().describe('The message to check for emergency content.'),
    }),
    outputSchema: z.object({
      isEmergency: z.boolean().describe('Whether the message is an actual emergency.'),
      reason: z.string().describe('The reason for the emergency classification.'),
    }),
  },
  async function (input) {
    // Simulated emergency detection logic
    const message = input.message.toLowerCase();
    const emergencyKeywords = ['emergency', 'danger', 'urgent', 'safety', 'critical'];
    const isEmergency = emergencyKeywords.some(keyword => message.includes(keyword));
    const reason = isEmergency ? 'Message contains emergency keywords.' : 'Message does not contain emergency keywords.';
    return {
      isEmergency: isEmergency,
      reason: reason,
    };
  }
);

const moderateBroadcastPrompt = ai.definePrompt({
  name: 'moderateBroadcastPrompt',
  tools: [emergencyDetectionTool],
  input: {schema: ModerateBroadcastInputSchema},
  output: {schema: ModerateBroadcastOutputSchema},
  prompt: `You are an AI assistant helping to moderate emergency broadcast messages.

  A broadcast message will be provided to you, and you must determine if it qualifies as an actual emergency using the emergencyDetection tool.
  The tool will analyze the message and provide an 'isEmergency' flag and a 'reason'.

  Message: {{{message}}}
  `,
});

const moderateBroadcastFlow = ai.defineFlow(
  {
    name: 'moderateBroadcastFlow',
    inputSchema: ModerateBroadcastInputSchema,
    outputSchema: ModerateBroadcastOutputSchema,
  },
  async input => {
    const {output} = await moderateBroadcastPrompt(input);
    return output!;
  }
);
