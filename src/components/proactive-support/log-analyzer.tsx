"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Bug, Wrench } from "lucide-react";
import { getBugDetection } from "@/lib/actions";

const formSchema = z.object({
  oracleLog: z.string().min(10, {
    message: "Log must be at least 10 characters.",
  }),
});

type AnalysisResult = {
  potentialBugs: string[];
  remediationSteps: string[];
};

export function LogAnalyzer() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      oracleLog: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setAnalysis(null);
    setError(null);

    const result = await getBugDetection({ oracleLog: values.oracleLog });

    if (result.success && result.data) {
      setAnalysis(result.data);
    } else {
      setError(result.error || "Failed to get analysis.");
    }
    setLoading(false);
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Log Input</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="oracleLog"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Oracle Log Data</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste your Oracle log data here..."
                        className="min-h-[300px] font-mono text-xs"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Analyze Logs"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AI Analysis Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {loading && (
            <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground min-h-[300px]">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p>Parsing logs for potential bugs...</p>
            </div>
          )}
          {error && <p className="text-destructive text-center">{error}</p>}
          {!loading && !analysis && !error && (
            <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground min-h-[300px]">
                <p>Analysis results will appear here.</p>
            </div>
          )}
          {analysis && (
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold flex items-center mb-2"><Bug className="mr-2 h-5 w-5 text-destructive"/>Potential Bugs</h3>
                {analysis.potentialBugs.length > 0 ? (
                  <ul className="list-disc space-y-2 pl-5 text-sm">
                    {analysis.potentialBugs.map((bug, i) => <li key={i}>{bug}</li>)}
                  </ul>
                ) : <p className="text-sm text-muted-foreground">No potential bugs found.</p>}
              </div>
              <div>
                <h3 className="font-semibold flex items-center mb-2"><Wrench className="mr-2 h-5 w-5 text-primary"/>Remediation Steps</h3>
                {analysis.remediationSteps.length > 0 ? (
                  <ul className="list-disc space-y-2 pl-5 text-sm">
                    {analysis.remediationSteps.map((step, i) => <li key={i}>{step}</li>)}
                  </ul>
                ) : <p className="text-sm text-muted-foreground">No remediation steps suggested.</p>}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
