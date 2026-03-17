import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Trash2, Edit2, BookOpen } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

/**
 * KnowledgeHub Component
 * 
 * Design Philosophy: Modern Minimalism
 * - Clean list-based layout for knowledge management
 * - Subtle interactions with hover effects
 * - Clear visual hierarchy for content
 * - Smooth transitions for all state changes
 */

interface Note {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
}

export default function KnowledgeHub() {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: "1",
      title: "React Hooks Best Practices",
      category: "Development",
      excerpt: "Understanding useEffect dependencies and custom hooks patterns...",
      date: "2026-03-15"
    },
    {
      id: "2",
      title: "Tailwind CSS Tips",
      category: "Design",
      excerpt: "Mastering responsive design and custom component patterns...",
      date: "2026-03-14"
    },
    {
      id: "3",
      title: "Productivity System",
      category: "Personal",
      excerpt: "Building an effective daily routine and time management strategy...",
      date: "2026-03-13"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = ["Development", "Design", "Personal", "Business"];

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || note.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddNote = () => {
    toast.success("Feature coming soon! Add note functionality will be available soon.");
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter(note => note.id !== id));
    toast.success("Note deleted successfully");
  };

  const handleEditNote = (id: string) => {
    toast.success("Feature coming soon! Edit functionality will be available soon.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold font-display text-foreground mb-2">
            Knowledge Hub
          </h1>
          <p className="text-muted-foreground">
            Organize and manage your personal notes and articles
          </p>
        </div>
        <Button 
          onClick={handleAddNote}
          className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Plus className="w-4 h-4" />
          New Note
        </Button>
      </div>

      {/* Search and Filter Section */}
      <Card className="border-0 shadow-sm">
        <CardContent className="pt-6">
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-secondary/50 border-0 focus:bg-secondary"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === null
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                All
              </button>
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground hover:bg-secondary/80"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notes List */}
      <div className="space-y-3">
        {filteredNotes.length > 0 ? (
          filteredNotes.map(note => (
            <Card 
              key={note.id}
              className="hover:shadow-md transition-all duration-300 hover:border-primary/20 group"
            >
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                        {note.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                      {note.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {note.excerpt}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(note.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric"
                      })}
                    </p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEditNote(note.id)}
                      className="p-2 hover:bg-secondary rounded-lg transition-colors"
                      title="Edit note"
                    >
                      <Edit2 className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                    </button>
                    <button
                      onClick={() => handleDeleteNote(note.id)}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete note"
                    >
                      <Trash2 className="w-4 h-4 text-muted-foreground hover:text-red-600" />
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="border-dashed">
            <CardContent className="pt-12 pb-12 text-center">
              <BookOpen className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                No notes found
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {searchTerm || selectedCategory
                  ? "Try adjusting your search or filters"
                  : "Start creating your first note to organize your knowledge"}
              </p>
              <Button 
                onClick={handleAddNote}
                variant="outline"
                className="gap-2"
              >
                <Plus className="w-4 h-4" />
                Create Your First Note
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold font-display text-primary mb-1">
              {notes.length}
            </div>
            <p className="text-sm text-muted-foreground">Total Notes</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold font-display text-accent mb-1">
              {categories.length}
            </div>
            <p className="text-sm text-muted-foreground">Categories</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-secondary/50 to-secondary/60">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold font-display text-foreground mb-1">
              {Math.ceil(notes.reduce((acc, note) => acc + note.excerpt.split(" ").length, 0) / 100)}
            </div>
            <p className="text-sm text-muted-foreground">Total Words</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
