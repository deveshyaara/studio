import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { BroadcastMessage } from '@/app/(app)/broadcasts/page';
import { Siren, Info } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { formatDistanceToNow } from 'date-fns';

interface BroadcastCardProps {
  message: BroadcastMessage;
}

export function BroadcastCard({ message }: BroadcastCardProps) {
  const { t } = useTranslation();
  
  const timeAgo = formatDistanceToNow(new Date(message.timestamp), { addSuffix: true });

  return (
    <Card className={cn('overflow-hidden', message.isEmergency && 'border-destructive')}>
      <CardHeader
        className={cn(
          'flex-row items-center justify-between space-y-0 p-4',
          message.isEmergency && 'bg-destructive text-destructive-foreground'
        )}
      >
        <CardTitle className="flex items-center gap-2 text-lg">
          {message.isEmergency ? <Siren /> : <Info />}
          <span>{message.isEmergency ? t('emergency_broadcast') : 'Announcement'}</span>
        </CardTitle>
        {message.isEmergency && <Badge variant="destructive">Urgent</Badge>}
      </CardHeader>
      <CardContent className="p-4">
        <p className="text-base">{message.message}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 text-xs text-muted-foreground">
        <p>Sent {timeAgo}</p>
      </CardFooter>
    </Card>
  );
}
