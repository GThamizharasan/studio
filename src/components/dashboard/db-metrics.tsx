import StatCard from "@/components/shared/stat-card";
import { dbMetrics } from "@/lib/data";
import { Server, Zap, Cpu, MemoryStick } from "lucide-react";

const iconMap = {
  uptime: <Server className="h-5 w-5" />,
  connections: <Zap className="h-5 w-5" />,
  cpu: <Cpu className="h-5 w-5" />,
  memory: <MemoryStick className="h-5 w-5" />,
};

export function DbMetrics() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {dbMetrics.map((metric) => (
        <StatCard
          key={metric.id}
          title={metric.name}
          value={metric.value}
          icon={iconMap[metric.id as keyof typeof iconMap]}
          change={metric.change}
          changeType={metric.changeType}
        />
      ))}
    </div>
  );
}
