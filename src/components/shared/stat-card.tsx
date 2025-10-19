import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowDown, ArrowUp } from "lucide-react";
import type { FC } from "react";

type StatCardProps = {
  title: string;
  value: string;
  icon: React.ReactNode;
  change?: string;
  changeType?: "increase" | "decrease";
};

const StatCard: FC<StatCardProps> = ({ title, value, icon, change, changeType }) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change && (
          <p className="text-xs text-muted-foreground flex items-center">
            <span
              className={cn("flex items-center", {
                "text-emerald-500": changeType === "increase",
                "text-red-500": changeType === "decrease",
              })}
            >
              {changeType === "increase" ? (
                <ArrowUp className="h-3 w-3 mr-1" />
              ) : (
                <ArrowDown className="h-3 w-3 mr-1" />
              )}
              {change}
            </span>
            <span className="ml-1">from last period</span>
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;
