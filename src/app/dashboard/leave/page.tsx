'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { PlusCircle, MoreHorizontal } from 'lucide-react';
import { LeaveRequest } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Card, CardContent } from '@/components/ui/card';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { AddLeaveRequestForm } from '@/components/add-leave-request-form';
import { useEmployeeContext } from '@/context/employee-context';
import { useLeaveRequestContext } from '@/context/leave-request-context';
import { useAuth } from '@/context/auth-context';

const getStatusBadgeVariant = (status: 'Pending' | 'Approved' | 'Rejected') => {
  switch (status) {
    case 'Approved':
      return 'default';
    case 'Pending':
      return 'secondary';
    case 'Rejected':
      return 'destructive';
  }
};

export default function LeavePage() {
  const { employees, setEmployees } = useEmployeeContext();
  const { leaveRequests, setLeaveRequests } = useLeaveRequestContext();
  const { user } = useAuth();
  const [isAddDialogOpen, setAddDialogOpen] = useState(false);
  const isAdmin = user?.role === 'admin';

  const handleUpdateRequestStatus = (id: string, status: 'Approved' | 'Rejected') => {
    let employeeIdToUpdate: string | undefined;

    const updatedRequests = leaveRequests.map(req => {
      if (req.id === id) {
        if (status === 'Approved') {
            employeeIdToUpdate = req.employeeId;
        }
        return { ...req, status };
      }
      return req;
    });
    setLeaveRequests(updatedRequests);

    if (status === 'Approved' && employeeIdToUpdate) {
        setEmployees(currentEmployees => currentEmployees.map(emp => emp.id === employeeIdToUpdate ? { ...emp, status: 'On Leave' } : emp));
    }
  };

  const handleAddLeaveRequest = (newRequestData: Omit<LeaveRequest, 'id' | 'status' | 'employeeName'>) => {
    const employee = employees.find(e => e.id === newRequestData.employeeId);
    if (!employee) return;

    const newRequest: LeaveRequest = {
      ...newRequestData,
      id: `LR${String(Date.now()).slice(-6)}`,
      employeeName: employee.name,
      status: 'Pending',
    };
    setLeaveRequests(currentRequests => [...currentRequests, newRequest]);
    setAddDialogOpen(false);
  };

  return (
    <>
      <PageHeader
        title="Leave Requests"
        description="Review and manage employee leave requests."
      >
        <Dialog open={isAddDialogOpen} onOpenChange={setAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              New Request
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Submit Leave Request</DialogTitle>
            </DialogHeader>
            <AddLeaveRequestForm onSubmit={handleAddLeaveRequest} employees={employees} />
          </DialogContent>
        </Dialog>
      </PageHeader>
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Leave Type</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaveRequests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell className="font-medium">
                    {request.employeeName}
                  </TableCell>
                  <TableCell>{request.leaveType}</TableCell>
                  <TableCell>
                    {request.startDate} to {request.endDate}
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(request.status)} className={request.status === 'Approved' ? 'bg-green-100 text-green-800' : ''}>
                      {request.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {isAdmin && (
                         <DropdownMenu>
                         <DropdownMenuTrigger asChild>
                           <Button
                             aria-haspopup="true"
                             size="icon"
                             variant="ghost"
                           >
                             <MoreHorizontal className="h-4 w-4" />
                             <span className="sr-only">Toggle menu</span>
                           </Button>
                         </DropdownMenuTrigger>
                         <DropdownMenuContent align="end">
                           <DropdownMenuLabel>Actions</DropdownMenuLabel>
                           <DropdownMenuItem disabled={request.status === 'Approved'} onClick={() => handleUpdateRequestStatus(request.id, 'Approved')}>Approve</DropdownMenuItem>
                           <DropdownMenuItem disabled={request.status === 'Rejected'} onClick={() => handleUpdateRequestStatus(request.id, 'Rejected')}>Reject</DropdownMenuItem>
                         </DropdownMenuContent>
                       </DropdownMenu>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
