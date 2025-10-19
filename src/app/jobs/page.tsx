import PageHeader from "@/components/shared/page-header";
import { jobRuns } from "@/lib/data";
import { JobsClient } from "@/components/jobs/jobs-client";

export default function JobsPage() {
  // In a real app, you would fetch this data from your database.
  const jobs = jobRuns;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Job Run Analysis"
        description="Analyze daily job runs, showing success/failure rates and execution durations."
      />
      <JobsClient jobs={jobs} />
    </div>
  );
}
