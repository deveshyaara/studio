
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { BookOpen, Upload } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { mockLessons } from '@/lib/mock-data';

type Lesson = {
  id: string;
  title: string;
  content: string;
  status: 'synced' | 'pending';
};

function TeacherUploadForm({ onAddLesson }: { onAddLesson: (lesson: Lesson) => void }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;
    const newLesson: Lesson = {
      id: `lesson-${Date.now()}`,
      title,
      content,
      status: 'pending',
    };
    onAddLesson(newLesson);
    setTitle('');
    setContent('');
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload />
          Upload New Lesson
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="Lesson Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Textarea
            placeholder="Lesson Content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows={5}
          />
          <div className="flex justify-end">
            <Button type="submit">Upload Lesson</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export default function LessonsPage() {
  const { user } = useAuth();
  const [lessons, setLessons] = useState<Lesson[]>(mockLessons);

  const handleAddLesson = (lesson: Lesson) => {
    setLessons(prev => [lesson, ...prev]);
  };

  return (
    <div className="space-y-6">
      {user?.role === 'teacher' && <TeacherUploadForm onAddLesson={handleAddLesson} />}
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen />
            Available Lessons
          </CardTitle>
        </CardHeader>
        <CardContent>
          {lessons.length > 0 ? (
            <div className="space-y-4">
              {lessons.map(lesson => (
                <Card key={lesson.id} className="p-4">
                  <h3 className="font-semibold">{lesson.title}</h3>
                  <p className="text-sm text-muted-foreground truncate">{lesson.content}</p>
                  <div className="mt-2 text-xs">
                    Status: <span className={lesson.status === 'synced' ? 'text-green-500' : 'text-yellow-500'}>{lesson.status}</span>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
              <p className="text-muted-foreground">Lesson content will appear here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
