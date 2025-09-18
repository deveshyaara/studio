import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';

export default function QuizzesPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText />
          Quizzes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>This is a placeholder for the quizzes page. It will feature gamified quizzes with leaderboards, badges, and streaks to enhance student engagement.</p>
        <div className="mt-4 flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
          <p className="text-muted-foreground">Quiz list will appear here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
