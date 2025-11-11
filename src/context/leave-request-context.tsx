'use client';

import { createContext, useContext, useState, ReactNode, Dispatch, SetStateAction } from 'react';
import { LeaveRequest, leaveRequests as initialLeaveRequests } from '@/lib/mock-data';

interface LeaveRequestContextType {
  leaveRequests: LeaveRequest[];
  setLeaveRequests: Dispatch<SetStateAction<LeaveRequest[]>>;
}

const LeaveRequestContext = createContext<LeaveRequestContextType | undefined>(undefined);

export function LeaveRequestProvider({ children }: { children: ReactNode }) {
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(initialLeaveRequests);

  return (
    <LeaveRequestContext.Provider value={{ leaveRequests, setLeaveRequests }}>
      {children}
    </LeaveRequestContext.Provider>
  );
}

export function useLeaveRequestContext() {
  const context = useContext(LeaveRequestContext);
  if (context === undefined) {
    throw new Error('useLeaveRequestContext must be used within a LeaveRequestProvider');
  }
  return context;
}
