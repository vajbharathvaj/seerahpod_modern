import { useMemo, useState } from "react";
import { Plus, Search, Sparkles, Music2 } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";

const initialPlaylists = [
  {
    name: "Seerah Essentials",
    tracks: 42,
    visibility: "Public",
    cover: "/placeholder.svg",
  },
  {
    name: "Morning Reflections",
    tracks: 28,
    visibility: "Members",
    cover: "/placeholder.svg",
  },
  {
    name: "Youth Series",
    tracks: 34,
    visibility: "Public",
    cover: "/placeholder.svg",
  },
  {
    name: "Ramadan Nights",
    tracks: 21,
    visibility: "Private",
    cover: "/placeholder.svg",
  },
  {
    name: "Community Voices",
    tracks: 16,
    visibility: "Public",
    cover: "/placeholder.svg",
  },
  {
    name: "Kids Stories",
    tracks: 12,
    visibility: "Private",
    cover: "/placeholder.svg",
  },
];

const songLibrary = [
  { id: "TR-3001", title: "Seerah Episode 12", artist: "Ustadh Kareem", duration: "48:12" },
  { id: "TR-3002", title: "Quran Reflection", artist: "Imam Nabil", duration: "36:40" },
  { id: "TR-3003", title: "Community Q&A", artist: "Amina S.", duration: "22:05" },
  { id: "TR-3004", title: "Ramadan Series 01", artist: "Bilal R.", duration: "52:19" },
  { id: "TR-3005", title: "Youth Circle Talk", artist: "Yusuf H.", duration: "31:18" },
  { id: "TR-3006", title: "Kids Story Hour", artist: "Layla A.", duration: "18:44" },
  { id: "TR-3007", title: "Morning Dhikr", artist: "Amina S.", duration: "12:07" },
  { id: "TR-3008", title: "Lessons from Makkah", artist: "Bilal R.", duration: "40:02" },
];

const visibilityTone: Record<string, string> = {
  Public: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  Members: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
  Private: "bg-zinc-500/10 text-zinc-600 border-zinc-500/20",
};

export default function Playlists() {
  const [playlists, setPlaylists] = useState(initialPlaylists);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [playlistName, setPlaylistName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSongs, setSelectedSongs] = useState<string[]>([]);

  const filteredSongs = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase();
    if (!normalized) return songLibrary;
    return songLibrary.filter((song) =>
      `${song.title} ${song.artist} ${song.id}`.toLowerCase().includes(normalized)
    );
  }, [searchTerm]);

  const toggleSong = (id: string) => {
    setSelectedSongs((prev) =>
      prev.includes(id) ? prev.filter((songId) => songId !== id) : [...prev, id]
    );
  };

  const handleCreatePlaylist = () => {
    if (!playlistName.trim() || selectedSongs.length === 0) return;
    setPlaylists((prev) => [
      {
        name: playlistName.trim(),
        tracks: selectedSongs.length,
        visibility: "Private",
        cover: "/placeholder.svg",
      },
      ...prev,
    ]);
    setPlaylistName("");
    setSearchTerm("");
    setSelectedSongs([]);
    setIsCreateOpen(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Playlists</h1>
            <p className="text-muted-foreground">
              Visual playlist management with curated stories and moods.
            </p>
          </div>
          <Button variant="gradient" className="gap-2" onClick={() => setIsCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            Create Playlist
          </Button>
        </div>

        <section>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {playlists.map((playlist) => (
              <div
                key={playlist.name}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <AspectRatio ratio={4 / 3}>
                  <img
                    src={playlist.cover}
                    alt={`${playlist.name} cover`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </AspectRatio>
                <div className="space-y-3 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {playlist.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {playlist.tracks} tracks
                      </p>
                    </div>
                    <Badge variant="outline" className={visibilityTone[playlist.visibility]}>
                      {playlist.visibility}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Auto-curated mood set
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Playlist</DialogTitle>
              <DialogDescription>
                Search songs, add them to a new playlist, and publish when ready.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Playlist name</label>
                <Input
                  placeholder="e.g. Seerah Highlights"
                  value={playlistName}
                  onChange={(event) => setPlaylistName(event.target.value)}
                />
              </div>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="pl-9"
                  placeholder="Search songs to add"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </div>
              <div className="max-h-[280px] space-y-3 overflow-y-auto rounded-xl border border-border bg-muted/10 p-3">
                {filteredSongs.map((song) => {
                  const isSelected = selectedSongs.includes(song.id);
                  return (
                    <button
                      key={song.id}
                      type="button"
                      onClick={() => toggleSong(song.id)}
                      className="flex w-full items-center gap-3 rounded-lg border border-border bg-background/80 px-3 py-2 text-left transition hover:bg-background"
                    >
                      <Checkbox checked={isSelected} className="pointer-events-none" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{song.title}</p>
                        <p className="text-xs text-muted-foreground">{song.artist}</p>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Music2 className="h-4 w-4" />
                        {song.duration}
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm text-muted-foreground">
                <span>{selectedSongs.length} songs selected</span>
                <span>Private by default</span>
              </div>
            </div>
            <DialogFooter className="gap-2">
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreatePlaylist} disabled={!playlistName.trim() || selectedSongs.length === 0}>
                Create Playlist
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
