import { Logo } from '@/components/logo';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <Logo className="mb-8 justify-center" iconClassName="h-10 w-10" />
        {children}
      </div>
    </div>
  );
}
