'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/contexts/theme-provider';

const Node = ({ top, left, status, size, isYou = false }: { top: string, left: string, status: 'strong' | 'medium' | 'weak', size: number, isYou?: boolean }) => {
  const statusClasses = {
    strong: 'bg-green-500',
    medium: 'bg-yellow-500',
    weak: 'bg-red-500',
  };
  return (
    <div
      className={cn('absolute rounded-full animate-pulse flex items-center justify-center', statusClasses[status])}
      style={{ top, left, width: `${size}px`, height: `${size}px`, animationDuration: `${1 + Math.random()}s` }}
    >
      {isYou && <div className="h-1/3 w-1/3 rounded-full bg-white/80"></div>}
    </div>
  );
};


export default function MeshStatusPage() {
  const { theme } = useTheme();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Share2 />
          Mesh Network Status
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4">A visualization of the local mesh network. Dots represent connected devices and their signal strength.</p>
        <div className="relative h-96 w-full rounded-lg border bg-card overflow-hidden">
           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0">
            <defs>
              <pattern id="smallGrid" width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M 16 0 L 0 0 0 16" fill="none" stroke={theme === 'dark' ? 'hsl(var(--border))' : 'hsl(var(--border))'} strokeWidth="0.5"/>
              </pattern>
              <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <rect width="80" height="80" fill="url(#smallGrid)"/>
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke={theme === 'dark' ? 'hsl(var(--border))' : 'hsl(var(--border))'} strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
          <Node top="45%" left="48%" status="strong" size={40} isYou />
          <Node top="20%" left="30%" status="strong" size={30} />
          <Node top="35%" left="70%" status="medium" size={30} />
          <Node top="70%" left="55%" status="strong" size={30} />
          <Node top="65%" left="20%" status="weak" size={25} />
          <Node top="80%" left="80%" status="medium" size={25} />
        </div>
      </CardContent>
    </Card>
  );
}
