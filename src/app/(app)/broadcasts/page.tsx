'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/auth-context';
import { useTranslation } from '@/hooks/use-translation';
import { BroadcastForm } from '@/components/broadcasts/broadcast-form';
import { BroadcastCard } from '@/components/broadcasts/broadcast-card';
import { submitBroadcast } from '@/app/actions';

export type BroadcastMessage = {
  id: string;
  message: string;
  isEmergency: boolean;
  reason: string;
  timestamp: string;
};

export default function BroadcastsPage() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const { toast } = useToast();
  const [messages, setMessages] = useState<BroadcastMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleBroadcast = async (message: string) => {
    setIsLoading(true);
    const result = await submitBroadcast(message);
    if (result.success && result.isEmergency !== undefined) {
      const newMessage: BroadcastMessage = {
        id: `msg-${Date.now()}`,
        message: result.message,
        isEmergency: result.isEmergency,
        reason: result.reason,
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [newMessage, ...prev]);

      if (result.isEmergency) {
        toast({
          variant: 'destructive',
          title: t('emergency_broadcast'),
          description: t('admin_review_prompt'),
        });
      } else {
        toast({
          title: 'Broadcast Sent',
          description: 'Your message has been broadcasted.',
        });
      }
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: t('error_try_again'),
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="flex h-full flex-col gap-6">
      {user?.role === 'teacher' && (
        <BroadcastForm onBroadcast={handleBroadcast} isLoading={isLoading} />
      )}
      <div className="flex-1 space-y-4 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex h-full items-center justify-center rounded-lg border-2 border-dashed border-border bg-card/50">
            <p className="text-muted-foreground">No broadcasts yet.</p>
          </div>
        ) : (
          messages.map(msg => <BroadcastCard key={msg.id} message={msg} />)
        )}
      </div>
    </div>
  );
}
