import {
  Upload,
  Search,
  Pencil,
  MoreHorizontal,
  SlidersHorizontal,
  ShieldCheck,
  Eye,
  EyeOff,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

const audioRows = [
  {
    id: "AU-1021",
    title: "Seerah Episode 12",
    artist: "Ustadh Kareem",
    category: "Seerah",
    duration: "48:12",
    status: "Published",
    visibility: "Public",
    cover: "/placeholder.svg",
  },
  {
    id: "AU-1019",
    title: "Quran Reflection",
    artist: "Imam Nabil",
    category: "Tafsir",
    duration: "36:40",
    status: "Scheduled",
    visibility: "Members",
    cover: "/placeholder.svg",
  },
  {
    id: "AU-1016",
    title: "Community Q&A",
    artist: "Amina S.",
    category: "Community",
    duration: "22:05",
    status: "Draft",
    visibility: "Private",
    cover: "/placeholder.svg",
  },
  {
    id: "AU-1011",
    title: "Ramadan Series 01",
    artist: "Bilal R.",
    category: "Ramadan",
    duration: "52:19",
    status: "Published",
    visibility: "Public",
    cover: "/placeholder.svg",
  },
  {
    id: "AU-1008",
    title: "Kids Story Hour",
    artist: "Layla A.",
    category: "Kids",
    duration: "18:44",
    status: "Review",
    visibility: "Private",
    cover: "/placeholder.svg",
  },
];

const statusTone: Record<string, string> = {
  Published: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  Scheduled: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  Draft: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  Review: "bg-rose-500/10 text-rose-600 border-rose-500/20",
};

const visibilityTone: Record<string, string> = {
  Public: "bg-slate-500/10 text-slate-600 border-slate-500/20",
  Members: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
  Private: "bg-zinc-500/10 text-zinc-600 border-zinc-500/20",
};

export default function AudioContent() {
  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-foreground">Audio Content</h1>
          <p className="text-muted-foreground">
            Manage uploads, metadata, and moderation with a streamlined workflow.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-1 flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="h-9 w-[160px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="seerah">Seerah</SelectItem>
                  <SelectItem value="tafsir">Tafsir</SelectItem>
                  <SelectItem value="community">Community</SelectItem>
                  <SelectItem value="ramadan">Ramadan</SelectItem>
                  <SelectItem value="kids">Kids</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="visibility-all">
                <SelectTrigger className="h-9 w-[150px]">
                  <SelectValue placeholder="Visibility" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="visibility-all">All Visibility</SelectItem>
                  <SelectItem value="public">Public</SelectItem>
                  <SelectItem value="members">Members</SelectItem>
                  <SelectItem value="private">Private</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="status-all">
                <SelectTrigger className="h-9 w-[150px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="status-all">All Status</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="review">Review</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative min-w-[220px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="h-9 pl-9"
                  placeholder="Search by title, artist, or ID"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="h-9 gap-2">
                <ShieldCheck className="h-4 w-4" />
                Moderation
              </Button>
              <Sheet>
                <SheetTrigger asChild>
                  <Button className="h-9 gap-2" variant="secondary">
                    <Upload className="h-4 w-4" />
                    Upload Audio
                  </Button>
                </SheetTrigger>
                <SheetContent className="w-full sm:max-w-lg">
                  <SheetHeader>
                    <SheetTitle>Upload Audio</SheetTitle>
                    <SheetDescription>
                      Add a new episode with metadata, artwork, and access rules.
                    </SheetDescription>
                  </SheetHeader>
                  <div className="mt-6 space-y-4 text-sm">
                    <div className="space-y-2">
                      <label className="text-foreground">Audio file</label>
                      <div className="rounded-lg border border-dashed border-border bg-muted/30 p-4 text-muted-foreground">
                        Drag and drop or click to select a file.
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-foreground">Title</label>
                      <Input placeholder="Episode title" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <label className="text-foreground">Category</label>
                        <Select defaultValue="seerah">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="seerah">Seerah</SelectItem>
                            <SelectItem value="tafsir">Tafsir</SelectItem>
                            <SelectItem value="community">Community</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-foreground">Visibility</label>
                        <Select defaultValue="public">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="public">Public</SelectItem>
                            <SelectItem value="members">Members</SelectItem>
                            <SelectItem value="private">Private</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <Separator />
                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Cancel</Button>
                      <Button>Save Draft</Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40">
                <TableHead className="w-[48px]">
                  <Checkbox aria-label="Select all" />
                </TableHead>
                <TableHead>Cover</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Artist</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Visibility</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {audioRows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>
                    <Checkbox aria-label={`Select ${row.title}`} />
                  </TableCell>
                  <TableCell>
                    <img
                      src={row.cover}
                      alt={`${row.title} cover`}
                      className="h-10 w-10 rounded-lg border border-border object-cover"
                      loading="lazy"
                    />
                  </TableCell>
                  <TableCell>
                    <div className="font-medium text-foreground">{row.title}</div>
                    <div className="text-xs text-muted-foreground">{row.id}</div>
                  </TableCell>
                  <TableCell className="text-sm text-foreground/90">{row.artist}</TableCell>
                  <TableCell className="text-sm text-foreground/90">{row.category}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{row.duration}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={statusTone[row.status]}>
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={visibilityTone[row.visibility]}>
                      {row.visibility}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Sheet>
                        <SheetTrigger asChild>
                          <Button size="sm" variant="outline" className="h-8 gap-2">
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </Button>
                        </SheetTrigger>
                        <SheetContent className="w-full sm:max-w-lg">
                          <SheetHeader>
                            <SheetTitle>Edit Metadata</SheetTitle>
                            <SheetDescription>
                              Update title, visibility, and moderation details.
                            </SheetDescription>
                          </SheetHeader>
                          <div className="mt-6 space-y-4 text-sm">
                            <div className="space-y-2">
                              <label className="text-foreground">Title</label>
                              <Input defaultValue={row.title} />
                            </div>
                            <div className="space-y-2">
                              <label className="text-foreground">Artist</label>
                              <Input defaultValue={row.artist} />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="space-y-2">
                                <label className="text-foreground">Status</label>
                                <Select defaultValue={row.status.toLowerCase()}>
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="published">Published</SelectItem>
                                    <SelectItem value="scheduled">Scheduled</SelectItem>
                                    <SelectItem value="draft">Draft</SelectItem>
                                    <SelectItem value="review">Review</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-2">
                                <label className="text-foreground">Visibility</label>
                                <Select defaultValue={row.visibility.toLowerCase()}>
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="public">Public</SelectItem>
                                    <SelectItem value="members">Members</SelectItem>
                                    <SelectItem value="private">Private</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            <Separator />
                            <div className="flex justify-end gap-2">
                              <Button variant="outline">Cancel</Button>
                              <Button>Save Changes</Button>
                            </div>
                          </div>
                        </SheetContent>
                      </Sheet>
                      <Button size="icon" variant="ghost" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Checkbox aria-label="Select all rows" />
              <span>3 selected</span>
            </div>
            <Separator orientation="vertical" className="hidden h-5 sm:block" />
            <span className="text-xs">Batch actions apply to selected rows only.</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" variant="outline" className="gap-2">
              <Eye className="h-4 w-4" />
              Publish
            </Button>
            <Button size="sm" variant="outline" className="gap-2">
              <EyeOff className="h-4 w-4" />
              Unpublish
            </Button>
            <Button size="sm" variant="destructive">
              Delete
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
