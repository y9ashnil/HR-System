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
import { MoreHorizontal } from 'lucide-react';
import { Employee } from '@/lib/mock-data';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Card, CardContent } from '@/components/ui/card';
import { useEmployeeContext } from '@/context/employee-context';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { UpdateSalaryForm, UpdateSalaryFormValues } from '@/components/update-salary-form';
import { useAuth } from '@/context/auth-context';

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export default function SalariesPage() {
  const { employees, setEmployees } = useEmployeeContext();
  const { user } = useAuth();
  const [isUpdateDialogOpen, setUpdateDialogOpen] = useState(false);
  const [isHistoryDialogOpen, setHistoryDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const isAdmin = user?.role === 'admin';

  const handleOpenUpdateDialog = (employee: Employee) => {
    setSelectedEmployee(employee);
    setUpdateDialogOpen(true);
  };

  const handleOpenHistoryDialog = (employee: Employee) => {
    setSelectedEmployee(employee);
    setHistoryDialogOpen(true);
  };
  
  const handleUpdateSalary = (values: UpdateSalaryFormValues) => {
    if (selectedEmployee) {
      setEmployees(employees.map(e => e.id === selectedEmployee.id ? { ...e, salary: values.newSalary } : e));
      setUpdateDialogOpen(false);
      setSelectedEmployee(null);
    }
  };


  return (
    <>
      <PageHeader
        title="Employee Salaries"
        description="View and manage employee salary information."
      >
      </PageHeader>
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-right">Salary (Annual)</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell className="font-mono">{employee.id}</TableCell>
                  <TableCell className="font-medium">
                    {employee.name}
                  </TableCell>
                  <TableCell>{employee.department}</TableCell>
                  <TableCell>{employee.role}</TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(employee.salary)}
                  </TableCell>
                  <TableCell>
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
                        <DropdownMenuItem onClick={() => handleOpenHistoryDialog(employee)}>View History</DropdownMenuItem>
                        {isAdmin && <DropdownMenuItem onClick={() => handleOpenUpdateDialog(employee)}>Update Salary</DropdownMenuItem>}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {/* Update Salary Dialog */}
      <Dialog open={isUpdateDialogOpen} onOpenChange={setUpdateDialogOpen}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Update Salary for {selectedEmployee?.name}</DialogTitle>
            </DialogHeader>
            {selectedEmployee && <UpdateSalaryForm onSubmit={handleUpdateSalary} employee={selectedEmployee} />}
        </DialogContent>
      </Dialog>
      
      {/* View History Dialog */}
      <Dialog open={isHistoryDialogOpen} onOpenChange={setHistoryDialogOpen}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Salary History for {selectedEmployee?.name}</DialogTitle>
            </DialogHeader>
            {selectedEmployee && (
                <div className="pt-4">
                    <div className="mt-4 space-y-2">
                        <div className="flex justify-between items-center p-2 rounded-md bg-muted/50">
                           <span>{new Date(new Date(selectedEmployee.hireDate).setFullYear(new Date(selectedEmployee.hireDate).getFullYear() + 1)).toLocaleDateString()} - Present</span>
                           <span className="font-semibold">{formatCurrency(selectedEmployee.salary)}</span>
                        </div>
                         <div className="flex justify-between items-center p-2 rounded-md bg-muted/50">
                           <span>{new Date(selectedEmployee.hireDate).toLocaleDateString()} - {new Date(new Date(selectedEmployee.hireDate).setFullYear(new Date(selectedEmployee.hireDate).getFullYear() + 1)).toLocaleDateString()}</span>
                           <span className="font-semibold">{formatCurrency(selectedEmployee.salary * 0.9)}</span>
                        </div>
                    </div>
                </div>
            )}
        </DialogContent>
      </Dialog>

    </>
  );
}
