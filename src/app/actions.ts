'use server';

import { moderateBroadcast, ModerateBroadcastInput } from '@/ai/flows/emergency-broadcast-moderation';
import { z } from 'zod';

const inputSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty.'),
});

type BroadcastResult = {
  success: true;
  message: string;
  isEmergency: boolean;
  reason: string;
} | {
  success: false;
  error: string;
};

export async function submitBroadcast(message: string): Promise<BroadcastResult> {
  const validation = inputSchema.safeParse({ message });
  if (!validation.success) {
    return { success: false, error: validation.error.errors[0].message };
  }

  const input: ModerateBroadcastInput = { message };

  try {
    // The GenAI flow is called here
    const result = await moderateBroadcast(input);
    return {
      success: true,
      message,
      isEmergency: result.isEmergency,
      reason: result.reason,
    };
  } catch (error) {
    console.error('Error in moderateBroadcast flow:', error);
    return { success: false, error: 'Failed to process the broadcast message due to an internal error.' };
  }
}
