import { Play, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const recentTracks = [
  {
    id: 1,
    title: "Surah Al-Fatiha",
    artist: "Sheikh Mishary",
    category: "Quran",
    duration: "4:32",
    plays: 12453,
    premium: true,
    cover: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    title: "The Life of Prophet",
    artist: "Dr. Yasir Qadhi",
    category: "Seerah",
    duration: "45:20",
    plays: 8932,
    premium: false,
    cover: "https://images.unsplash.com/photo-1585036156171-384164a8c675?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    title: "Islamic History",
    artist: "Prof. Ahmed",
    category: "History",
    duration: "32:15",
    plays: 6721,
    premium: true,
    cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: 4,
    title: "Meditation & Dhikr",
    artist: "Islamic Audio",
    category: "Spirituality",
    duration: "18:45",
    plays: 5234,
    premium: false,
    cover: "https://images.unsplash.com/photo-1473172707857-f9e276582ab6?w=100&h=100&fit=crop",
  },
  {
    id: 5,
    title: "Daily Duas",
    artist: "Various Artists",
    category: "Dua",
    duration: "12:30",
    plays: 4521,
    premium: false,
    cover: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=100&h=100&fit=crop",
  },
];

export function RecentTracksTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Track</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Category</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Duration</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Plays</th>
            <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
          </tr>
        </thead>
        <tbody>
          {recentTracks.map((track) => (
            <tr
              key={track.id}
              className="border-b border-border/50 hover:bg-secondary/30 transition-colors group"
            >
              <td className="py-3 px-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={track.cover}
                      alt={track.title}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div className="absolute inset-0 bg-primary/80 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Play className="w-4 h-4 text-primary-foreground fill-current" />
                    </div>
                  </div>
                  <div>
                    <p className="font-medium text-foreground flex items-center gap-2">
                      {track.title}
                      {track.premium && (
                        <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                          Premium
                        </Badge>
                      )}
                    </p>
                    <p className="text-sm text-muted-foreground">{track.artist}</p>
                  </div>
                </div>
              </td>
              <td className="py-3 px-4">
                <Badge variant="outline" className="font-normal">
                  {track.category}
                </Badge>
              </td>
              <td className="py-3 px-4 text-muted-foreground">{track.duration}</td>
              <td className="py-3 px-4 text-muted-foreground">{track.plays.toLocaleString()}</td>
              <td className="py-3 px-4 text-right">
                <Button variant="ghost" size="icon" className="rounded-lg">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
