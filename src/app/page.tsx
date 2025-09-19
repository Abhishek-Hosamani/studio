import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Film } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
      <div className="text-center p-8">
        <div className="inline-block bg-primary text-primary-foreground p-4 rounded-full mb-6">
          <Film size={48} />
        </div>
        <h1 className="text-5xl font-bold mb-4">Welcome to FlickSync</h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Your ultimate tool for creating, sharing, and collaborating on movie and series watchlists. Never lose track of what to watch next.
        </p>
        <div className="space-x-4">
          <Button asChild size="lg">
            <Link href="/login">Get Started</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/dashboard">View Demo</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
