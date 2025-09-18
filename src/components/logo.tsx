import { BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className, iconClassName }: { className?: string; iconClassName?: string }) {
  return (
    <div className={cn('flex items-center gap-2 text-primary', className)}>
      <BrainCircuit className={cn('h-8 w-8', iconClassName)} />
      <span className="text-2xl font-bold font-headline tracking-tight">LearnSphere</span>
    </div>
  );
}
