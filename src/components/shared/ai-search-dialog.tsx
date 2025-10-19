"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Search, FileText } from "lucide-react";
import { getSearchResults } from "@/lib/actions";
import { supportDocuments } from "@/lib/data";

type AiSearchDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function AiSearchDialog({ open, onOpenChange }: AiSearchDialogProps) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResults(null);

    const documentsContent = supportDocuments.map(doc => `Title: ${doc.title}\nContent: ${doc.content}`);
    const response = await getSearchResults({ query, documents: documentsContent });

    if (response.success && response.data) {
      setResults(response.data.results);
    } else {
      setError(response.error || "An unknown error occurred.");
    }

    setLoading(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">AI-Powered Search</DialogTitle>
          <DialogDescription>
            Find relevant information within support guides, SOPs, and manuals.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSearch}>
          <div className="flex w-full items-center space-x-2">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="e.g., 'How to fix ORA-19815 error?'"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Search"
              )}
            </Button>
          </div>
        </form>
        <div className="mt-4 max-h-[400px] overflow-y-auto pr-4">
          {loading && (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          {error && <p className="text-sm text-destructive">{error}</p>}
          {results && (
            <div className="space-y-4">
              {results.length > 0 ? (
                results.map((result, index) => (
                  <div key={index} className="p-4 border rounded-lg bg-secondary/50">
                    <p className="text-sm text-foreground flex">
                      <FileText className="h-4 w-4 mr-2 shrink-0 mt-0.5" />
                      <span>{result}</span>
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No relevant documents found for your query.
                </p>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
