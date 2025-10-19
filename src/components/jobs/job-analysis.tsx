"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { JobRun } from "@/lib/types";
import { getJobAnalysis } from "@/lib/actions";
import { Loader2, AlertTriangle, ShieldCheck, ListTodo, HelpCircle, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

interface JobAnalysisProps {
  job: JobRun | null;
  isOpen: boolean;
  onClose: () => void;
}

type AnalysisResult = {
  priority: string;
  reason: string;
  escalationRequired: boolean;
  suggestedActions: string;
};

export function JobAnalysis({ job, isOpen, onClose }: JobAnalysisProps) {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (job && isOpen) {
      setLoading(true);
      setAnalysis(null);
      setError(null);

      const analyze = async () => {
        const result = await getJobAnalysis({
          jobName: job.jobName,
          startTime: job.startTime,
          endTime: job.endTime,
          status: job.status,
          logDetails: job.logDetails,
        });

        if (result.success && result.data) {
          setAnalysis(result.data);
        } else {
          setError(result.error || "Failed to get analysis.");
        }
        setLoading(false);
      };

      analyze();
    }
  }, [job, isOpen]);
  
  const priorityStyles = {
    high: "bg-red-500/20 text-red-700",
    medium: "bg-yellow-500/20 text-yellow-700",
    low: "bg-blue-500/20 text-blue-700",
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">AI Job Run Analysis</DialogTitle>
          <DialogDescription>
            AI-powered insights for job: <span className="font-mono text-sm bg-muted px-1.5 py-0.5 rounded">{job?.jobName}</span>
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-6">
          {loading && (
            <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p>Analyzing job run, please wait...</p>
            </div>
          )}
          {error && <p className="text-destructive text-center">{error}</p>}
          {analysis && (
            <div className="space-y-4 text-sm">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    <span className="font-semibold">Priority:</span>
                  </div>
                  <Badge className={cn(priorityStyles[analysis.priority.toLowerCase() as keyof typeof priorityStyles], 'capitalize')}>
                    {analysis.priority}
                  </Badge>
                </div>

                 <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5" />
                    <span className="font-semibold">Escalation Required:</span>
                  </div>
                  <Badge variant={analysis.escalationRequired ? "destructive" : "secondary"}>
                    {analysis.escalationRequired ? "Yes" : "No"}
                  </Badge>
                </div>
              
              <div className="space-y-2">
                  <div className="flex items-center gap-2 font-semibold">
                    <HelpCircle className="h-5 w-5" />
                    <span>Reasoning</span>
                  </div>
                  <p className="p-3 bg-secondary/50 rounded-md border text-secondary-foreground">{analysis.reason}</p>
              </div>

               <div className="space-y-2">
                  <div className="flex items-center gap-2 font-semibold">
                    <ListTodo className="h-5 w-5" />
                    <span>Suggested Actions</span>
                  </div>
                  <p className="p-3 bg-secondary/50 rounded-md border text-secondary-foreground whitespace-pre-wrap">{analysis.suggestedActions}</p>
              </div>
               <div className="space-y-2">
                  <div className="flex items-center gap-2 font-semibold">
                    <FileText className="h-5 w-5" />
                    <span>Original Log Details</span>
                  </div>
                  <p className="p-3 bg-muted/30 rounded-md border text-muted-foreground font-mono text-xs">{job?.logDetails}</p>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
