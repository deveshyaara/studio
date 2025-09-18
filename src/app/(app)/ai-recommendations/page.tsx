import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AiRecommendationsPage() {
  const placeholder = PlaceHolderImages.find(p => p.id === 'ai-rec-placeholder');

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb />
          AI-Driven Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-muted-foreground">This screen is a placeholder for an AI-powered recommendation engine. The system will personalize learning paths based on student progress and interests.</p>
        <div className="relative aspect-video w-full overflow-hidden rounded-lg">
          {placeholder && (
            <Image
              src={placeholder.imageUrl}
              alt={placeholder.description}
              fill
              className="object-cover"
              data-ai-hint={placeholder.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-4">
            <h3 className="text-2xl font-bold text-white">Your Personalized Learning Path</h3>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
