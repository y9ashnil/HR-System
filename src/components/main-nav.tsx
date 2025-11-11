"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BrainCircuit,
  CalendarCheck,
  FileText,
  LayoutDashboard,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

const links = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Employees", href: "/dashboard/employees", icon: Users },
  { name: "Leave Requests", href: "/dashboard/leave", icon: CalendarCheck },
  { name: "Attendance", href: "/dashboard/attendance", icon: FileText },
  { name: "Performance", href: "/dashboard/performance", icon: TrendingUp },
  { name: "Salaries", href: "/dashboard/salaries", icon: Wallet },
  { name: "AI Policies", href: "/dashboard/policies", icon: BrainCircuit },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {links.map((link) => (
        <SidebarMenuItem key={link.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === link.href}
            className="justify-start"
            tooltip={link.name}
          >
            <Link href={link.href}>
              <link.icon className="h-4 w-4" />
              <span>{link.name}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
