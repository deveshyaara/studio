import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';

export default function LessonsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen />
          Lessons
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>This is a placeholder for the lessons page. Teachers will be able to upload and broadcast lessons, and students will see a list of available lessons here with their sync status.</p>
        <div className="mt-4 flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
          <p className="text-muted-foreground">Lesson content will appear here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
