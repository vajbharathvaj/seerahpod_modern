import { useMemo, useState } from "react";
import { FolderTree, Plus, Save, ToggleLeft, ToggleRight } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

type CategoryStatus = "Active" | "Disabled";

type Category = {
  id: string;
  name: string;
  count: number;
  status: CategoryStatus;
  parent?: string;
  description: string;
  children?: string[];
};

const initialCategories: Category[] = [
  {
    id: "cat-001",
    name: "Seerah",
    count: 214,
    status: "Active",
    description: "Lifecycle and teachings from the Seerah series.",
    children: ["cat-101", "cat-102"],
  },
  {
    id: "cat-101",
    name: "Early Years",
    count: 64,
    status: "Active",
    parent: "cat-001",
    description: "Meccan period and foundational stories.",
  },
  {
    id: "cat-102",
    name: "Medinan Period",
    count: 88,
    status: "Active",
    parent: "cat-001",
    description: "Migration, community building, and leadership themes.",
  },
  {
    id: "cat-002",
    name: "Tafsir",
    count: 173,
    status: "Active",
    description: "Quranic explanations and thematic reflections.",
    children: ["cat-201"],
  },
  {
    id: "cat-201",
    name: "Juz 30",
    count: 39,
    status: "Active",
    parent: "cat-002",
    description: "Short surahs for daily reflection.",
  },
  {
    id: "cat-003",
    name: "Community",
    count: 96,
    status: "Disabled",
    description: "Community Q&A and discussion panels.",
  },
  {
    id: "cat-004",
    name: "Kids",
    count: 51,
    status: "Active",
    description: "Stories and lessons for kids.",
  },
];

const statusTone: Record<CategoryStatus, string> = {
  Active: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  Disabled: "bg-zinc-500/10 text-zinc-600 border-zinc-500/20",
};

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [selectedId, setSelectedId] = useState("cat-001");
  const [newCategoryName, setNewCategoryName] = useState("");

  const selectedCategory = useMemo(
    () => categories.find((category) => category.id === selectedId) ?? categories[0],
    [categories, selectedId]
  );

  const handleRename = (id: string, name: string) => {
    setCategories((prev) =>
      prev.map((category) =>
        category.id === id ? { ...category, name } : category
      )
    );
  };

  const toggleStatus = (id: string) => {
    setCategories((prev) =>
      prev.map((category) =>
        category.id === id
          ? {
              ...category,
              status: category.status === "Active" ? "Disabled" : "Active",
            }
          : category
      )
    );
  };

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return;
    const newCategory: Category = {
      id: `cat-${Date.now()}`,
      name: newCategoryName.trim(),
      count: 0,
      status: "Active",
      description: "New category awaiting configuration.",
    };
    setCategories((prev) => [newCategory, ...prev]);
    setNewCategoryName("");
    setSelectedId(newCategory.id);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Categories & Genres</h1>
          <p className="text-muted-foreground">
            Control taxonomy, parent-child relationships, and visibility rules.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="rounded-2xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <FolderTree className="h-4 w-4 text-primary" />
                Category List
              </div>
              <Badge variant="outline" className="text-xs">
                {categories.length} total
              </Badge>
            </div>
            <Separator className="my-4" />
            <div className="space-y-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedId(category.id)}
                  className={`w-full rounded-xl border px-4 py-3 text-left transition ${
                    selectedId === category.id
                      ? "border-primary/40 bg-primary/5"
                      : "border-border bg-background/50 hover:border-primary/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        {category.parent && (
                          <span className="text-xs text-muted-foreground">
                            ?
                          </span>
                        )}
                        <span className="font-medium text-foreground">
                          {category.name}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {category.count} items
                      </p>
                    </div>
                    <Badge variant="outline" className={statusTone[category.status]}>
                      {category.status}
                    </Badge>
                  </div>
                </button>
              ))}
            </div>
            <Separator className="my-4" />
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Add new category</label>
              <div className="flex gap-2">
                <Input
                  placeholder="Category name"
                  value={newCategoryName}
                  onChange={(event) => setNewCategoryName(event.target.value)}
                />
                <Button variant="outline" onClick={handleAddCategory} className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add
                </Button>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Category Details</h2>
                <p className="text-sm text-muted-foreground">
                  Edit metadata and control enablement for selected category.
                </p>
              </div>
              <Button variant="outline" className="gap-2">
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            </div>

            {selectedCategory && (
              <div className="mt-6 space-y-5">
                <div className="rounded-xl border border-border bg-background/60 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Parent</p>
                      <p className="text-sm font-medium text-foreground">
                        {selectedCategory.parent
                          ? categories.find((category) => category.id === selectedCategory.parent)?.name
                          : "Root"}
                      </p>
                    </div>
                    <Badge variant="outline" className={statusTone[selectedCategory.status]}>
                      {selectedCategory.status}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Rename category</label>
                  <Input
                    value={selectedCategory.name}
                    onChange={(event) => handleRename(selectedCategory.id, event.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Description</label>
                  <Input
                    value={selectedCategory.description}
                    onChange={(event) =>
                      setCategories((prev) =>
                        prev.map((category) =>
                          category.id === selectedCategory.id
                            ? { ...category, description: event.target.value }
                            : category
                        )
                      )
                    }
                  />
                </div>

                <div className="rounded-xl border border-border bg-background/60 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">Enable category</p>
                      <p className="text-xs text-muted-foreground">
                        Disable to hide this category from listeners.
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      className="gap-2"
                      onClick={() => toggleStatus(selectedCategory.id)}
                    >
                      {selectedCategory.status === "Active" ? (
                        <ToggleRight className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <ToggleLeft className="h-4 w-4 text-zinc-500" />
                      )}
                      {selectedCategory.status === "Active" ? "Enabled" : "Disabled"}
                    </Button>
                  </div>
                </div>

                {selectedCategory.children && selectedCategory.children.length > 0 && (
                  <div className="rounded-xl border border-border bg-background/60 p-4">
                    <p className="text-sm font-medium text-foreground">Child categories</p>
                    <div className="mt-3 space-y-2">
                      {selectedCategory.children.map((childId) => {
                        const child = categories.find((category) => category.id === childId);
                        if (!child) return null;
                        return (
                          <div
                            key={child.id}
                            className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2"
                          >
                            <span className="text-sm text-foreground">{child.name}</span>
                            <Badge variant="outline" className={statusTone[child.status]}>
                              {child.status}
                            </Badge>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}
