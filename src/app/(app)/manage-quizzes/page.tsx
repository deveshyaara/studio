import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ClipboardList } from 'lucide-react';

export default function ManageQuizzesPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ClipboardList />
          Manage Quizzes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>This is a placeholder for the quiz management page. Teachers will be able to create, edit, and assign quizzes from here.</p>
        <div className="mt-4 flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
          <p className="text-muted-foreground">Quiz management tools will appear here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
