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
import { cn } from "@/lib/utils";
import { urlStatuses } from "@/lib/data";

export function UrlStatus() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>URL Monitoring</CardTitle>
        <CardDescription>Real-time availability and performance of application URLs.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>URL</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-right">Response Time</TableHead>
              <TableHead className="text-right">Last Checked</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {urlStatuses.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.url}</TableCell>
                <TableCell className="text-center">
                  <Badge
                    className={cn({
                      "bg-green-500/20 text-green-700 hover:bg-green-500/30 dark:bg-green-500/10 dark:text-green-400": item.status === "Online",
                      "bg-red-500/20 text-red-700 hover:bg-red-500/30 dark:bg-red-500/10 dark:text-red-400": item.status === "Offline",
                      "bg-yellow-500/20 text-yellow-700 hover:bg-yellow-500/30 dark:bg-yellow-500/10 dark:text-yellow-400": item.status === "Pending",
                    })}
                    variant="secondary"
                  >
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  {item.status === 'Online' ? `${item.responseTime}ms` : 'N/A'}
                </TableCell>
                <TableCell className="text-right">{item.lastChecked}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
