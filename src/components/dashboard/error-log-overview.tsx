import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { errorLogs } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ErrorLogOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Error Log Aggregation</CardTitle>
        <CardDescription>A centralized view of the latest system errors and warnings.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Timestamp</TableHead>
              <TableHead>Level</TableHead>
              <TableHead>Code</TableHead>
              <TableHead>Message</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {errorLogs.map((log) => (
              <TableRow key={log.id}>
                <TableCell className="text-muted-foreground">{log.timestamp}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn({
                      "border-red-500/80 text-red-600": log.level === "ERROR",
                      "border-yellow-500/80 text-yellow-600": log.level === "WARN",
                      "border-blue-500/80 text-blue-600": log.level === "INFO",
                    })}
                  >
                    {log.level}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono text-xs">{log.code}</TableCell>
                <TableCell>{log.message}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
