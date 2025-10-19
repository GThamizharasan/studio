import PageHeader from "@/components/shared/page-header";
import { DbMetrics } from "@/components/dashboard/db-metrics";
import { UrlStatus } from "@/components/dashboard/url-status";
import { ErrorLogOverview } from "@/components/dashboard/error-log-overview";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Monitoring Dashboard"
        description="An overview of your application's health and performance."
      />
      <DbMetrics />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="lg:col-span-2">
          <UrlStatus />
        </div>
        <div className="lg:col-span-2">
          <ErrorLogOverview />
        </div>
      </div>
    </div>
  );
}
