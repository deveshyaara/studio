import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MessageSquare, Send } from 'lucide-react';

export default function ChatPage() {
  return (
    <div className="flex h-[calc(100vh-10rem)] flex-col">
      <Card className="flex flex-1 flex-col">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare />
            Classroom Chat
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="flex h-full items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">Chat messages will appear here.</p>
          </div>
        </CardContent>
        <div className="border-t p-4">
          <div className="relative">
            <Input placeholder="Type your message..." className="pr-12" />
            <Button size="icon" variant="ghost" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
