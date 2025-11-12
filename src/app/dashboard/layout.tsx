'use client';

import type { ReactNode } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { MainNav } from '@/components/main-nav';
import { UserNav } from '@/components/user-nav';
import { Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmployeeProvider } from '@/context/employee-context';
import { LeaveRequestProvider } from '@/context/leave-request-context';
import { AuthProvider } from '@/context/auth-context';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <EmployeeProvider>
        <LeaveRequestProvider>
          <SidebarProvider>
            <Sidebar collapsible="icon" className="border-r">
              <SidebarHeader className="p-4">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="shrink-0 text-primary hover:bg-primary/10">
                    <Leaf className="h-6 w-6" />
                  </Button>
                  <div className="overflow-hidden group-data-[collapsible=icon]:hidden">
                    <h2 className="text-lg font-semibold whitespace-nowrap">Synergy HR</h2>
                  </div>
                </div>
              </SidebarHeader>
              <SidebarContent>
                <MainNav />
              </SidebarContent>
            </Sidebar>
            <SidebarInset>
              <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
                <SidebarTrigger className="md:hidden" />
                <div className="flex items-center gap-4 ml-auto">
                  <UserNav />
                </div>
              </header>
              <main className="flex-1 p-4 sm:p-6 lg:p-8">
                {children}
              </main>
            </SidebarInset>
          </SidebarProvider>
        </LeaveRequestProvider>
      </EmployeeProvider>
    </AuthProvider>
  );
}
