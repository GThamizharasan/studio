import PageHeader from "@/components/shared/page-header";
import { LogAnalyzer } from "@/components/proactive-support/log-analyzer";

export default function ProactiveSupportPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Proactive Support Tool"
        description="Automatically parse Oracle logs for potential bugs and get concrete remediation steps."
      />
      <LogAnalyzer />
    </div>
  );
}
