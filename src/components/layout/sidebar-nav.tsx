"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ListChecks, ShieldAlert, Bot } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/jobs", label: "Job Run Analysis", icon: ListChecks },
  { href: "/proactive-support", label: "Proactive Support", icon: ShieldAlert },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <div className="flex h-full max-h-screen flex-col gap-2">
      <div className="flex h-16 items-center border-b px-4 lg:h-[65px] lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-headline font-semibold text-lg">
          <Bot className="h-6 w-6 text-primary" />
          <span>Apex Insights</span>
        </Link>
      </div>
      <div className="flex-1">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4 gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={isActive ? "primary" : "ghost"}
                  className="w-full justify-start"
                  asChild
                >
                  <div>
                    <item.icon className="mr-2 h-4 w-4" />
                    {item.label}
                  </div>
                </Button>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
