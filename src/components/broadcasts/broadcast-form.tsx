'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Send } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

interface BroadcastFormProps {
  onBroadcast: (message: string) => Promise<void>;
  isLoading: boolean;
}

export function BroadcastForm({ onBroadcast, isLoading }: BroadcastFormProps) {
  const [message, setMessage] = useState('');
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    onBroadcast(message).then(() => {
      setMessage('');
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('send_broadcast')}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t('broadcast_message_placeholder')}
            rows={4}
            disabled={isLoading}
            className="resize-none"
          />
          <div className="flex justify-end">
            <Button type="submit" disabled={isLoading || !message.trim()}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t('sending')}
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  {t('send_broadcast')}
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
