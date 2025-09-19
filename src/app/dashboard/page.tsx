import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Film, Clapperboard, Tv } from 'lucide-react';
import Image from 'next/image';

const genres = [
  { name: 'Action', icon: <Clapperboard className="w-8 h-8" /> },
  { name: 'Comedy', icon: <Clapperboard className="w-8 h-8" /> },
  { name: 'Drama', icon: <Clapperboard className="w-8 h-8" /> },
  { name: 'Sci-Fi', icon: <Clapperboard className="w-8 h-8" /> },
];

const MovieCard = ({ title, year }: { title: string, year: string }) => (
  <Card className="overflow-hidden">
    <Image
      src="https://picsum.photos/seed/movie/300/170"
      alt={title}
      width={300}
      height={170}
      className="w-full"
      data-ai-hint="movie poster"
    />
    <CardContent className="p-4">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{year}</p>
    </CardContent>
  </Card>
);


export default function DashboardPage() {
  return (
    <div className="flex-1 p-8 overflow-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Your personal movie and series hub.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Watchlists</CardTitle>
            <Film className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Movies Watched</CardTitle>
            <Clapperboard className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">128</div>
            <p className="text-xs text-muted-foreground">+15 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Series Watched</CardTitle>
            <Tv className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-muted-foreground">+3 this month</p>
          </CardContent>
        </Card>
      </div>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Recently Added</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          <MovieCard title="Galactic Odyssey" year="2024" />
          <MovieCard title="The Last Laugh" year="2023" />
          <MovieCard title="Echoes of Time" year="2024" />
          <MovieCard title="Midnight Runner" year="2023" />
          <MovieCard title="Cyberia" year="2024" />
        </div>
      </section>

    </div>
  );
}
