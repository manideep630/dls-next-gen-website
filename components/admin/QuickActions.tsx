import Link from "next/link";
import {
  Layers,
  Trophy,
  Images,
  Award,
  Mail,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const quickActions = [
  {
    label: "Add Event Category",
    href: "/admin/events",
    icon: Layers,
    variant: "primary" as const,
  },
  {
    label: "Manage Leaderboard",
    href: "/admin/leaderboard",
    icon: Trophy,
    variant: "secondary" as const,
  },
  {
    label: "Manage Gallery",
    href: "/admin/gallery",
    icon: Images,
    variant: "secondary" as const,
  },
  {
    label: "Manage Certificates",
    href: "/admin/certificates",
    icon: Award,
    variant: "secondary" as const,
  },
  {
    label: "View Enquiries",
    href: "/admin/enquiries",
    icon: Mail,
    variant: "outline" as const,
  },
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-bold uppercase tracking-wider">
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            const variantClasses: Record<string, string> = {
              primary:
                "bg-navy-900 text-white hover:bg-navy-800 shadow-sm hover:shadow",
              secondary:
                "bg-gray-50 text-navy-900 border border-gray-200 hover:bg-gray-100",
              outline:
                "border-2 border-navy-800 text-navy-900 bg-transparent hover:bg-navy-50",
            };
            return (
              <Link
                key={action.href}
                href={action.href}
                className={cn(
                  "group flex w-full items-center justify-between gap-3 rounded-md px-4 py-3 text-xs font-bold uppercase tracking-wider transition-colors",
                  variantClasses[action.variant]
                )}
              >
                <span className="flex items-center gap-2">
                  <Icon className="h-4 w-4 flex-shrink-0" />
                  <span>{action.label}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
