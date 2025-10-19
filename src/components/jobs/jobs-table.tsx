import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { JobRun } from "@/lib/types";
import { Bot } from 'lucide-react';

interface JobsTableProps {
  jobs: JobRun[];
  onAnalyzeClick: (job: JobRun) => void;
}

export function JobsTable({ jobs, onAnalyzeClick }: JobsTableProps) {
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Job Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Start Time</TableHead>
              <TableHead>End Time</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {jobs.map((job) => (
              <TableRow key={job.id}>
                <TableCell className="font-medium font-mono text-xs">{job.jobName}</TableCell>
                <TableCell>
                  <Badge
                    variant={job.status === "Success" ? "secondary" : "destructive"}
                    className={cn({
                      "bg-green-500/20 text-green-700 hover:bg-green-500/30 dark:bg-green-500/10 dark:text-green-400": job.status === "Success",
                    })}
                  >
                    {job.status}
                  </Badge>
                </TableCell>
                <TableCell>{job.duration}</TableCell>
                <TableCell className="text-muted-foreground">{job.startTime}</TableCell>
                <TableCell className="text-muted-foreground">{job.endTime}</TableCell>
                <TableCell className="text-right">
                  {job.status === 'Failure' && (
                    <Button variant="outline" size="sm" onClick={() => onAnalyzeClick(job)}>
                      <Bot className="mr-2 h-4 w-4" />
                      Analyze
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
