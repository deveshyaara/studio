import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function BlockchainCertificatesPage() {
  const placeholder = PlaceHolderImages.find(p => p.id === 'blockchain-cert-placeholder');

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldCheck />
          Blockchain-Based Certificates
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-muted-foreground">This screen is a placeholder for a secure, verifiable certification system using blockchain technology. Course completions would be recorded as immutable achievements.</p>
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
            <h3 className="text-2xl font-bold text-white">Verifiable Digital Credentials</h3>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
