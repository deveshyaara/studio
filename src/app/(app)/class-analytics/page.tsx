import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users } from 'lucide-react';

export default function ClassAnalyticsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users />
          Class Analytics
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>This is a placeholder for the class analytics dashboard. Teachers will find detailed visualizations of class performance, engagement metrics, and individual student progress.</p>
        <div className="mt-4 flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
          <p className="text-muted-foreground">Class analytics charts and data will appear here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
