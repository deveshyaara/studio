import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart2 } from 'lucide-react';

export default function ProgressPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart2 />
          Progress Dashboard
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>This is a placeholder for the progress dashboard. Teachers will see class-wide statistics and charts, while students will see their individual performance.</p>
        <div className="mt-4 flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
          <p className="text-muted-foreground">Progress charts and data will appear here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
