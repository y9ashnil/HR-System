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
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { CalendarIcon, Search } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { useEmployeeContext } from '@/context/employee-context';
import { useState, useMemo } from 'react';
import { format } from 'date-fns';

type Attendance = {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  status: 'Present' | 'Absent' | 'Late';
};

const getStatusBadgeVariant = (status: 'Present' | 'Absent' | 'Late') => {
  switch (status) {
    case 'Present':
      return 'default';
    case 'Late':
      return 'secondary';
    case 'Absent':
      return 'destructive';
  }
};

export default function AttendancePage() {
  const { employees } = useEmployeeContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();

  const attendanceData = useMemo(() => {
    const statuses: ('Present' | 'Absent' | 'Late')[] = ['Present', 'Late', 'Absent', 'Present', 'Present'];
    // Generate mock attendance for all employees
    return employees.map((employee, index) => ({
      id: `AT${employee.id}`,
      employeeId: employee.id,
      employeeName: employee.name,
      date: '2024-07-28', // Using a consistent mock date
      status: statuses[index % statuses.length],
    }));
  }, [employees]);

  const filteredAttendance = useMemo(() => {
    return attendanceData.filter(record => {
      const matchesSearch = record.employeeName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDate = !selectedDate || record.date === format(selectedDate, 'yyyy-MM-dd');
      return matchesSearch && matchesDate;
    });
  }, [attendanceData, searchQuery, selectedDate]);

  return (
    <>
      <PageHeader
        title="Attendance"
        description="Monitor and record employee attendance."
      >
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search employees..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="gap-2 w-40 justify-start">
                <CalendarIcon className="h-4 w-4" />
                <span>{selectedDate ? format(selectedDate, 'PPP') : 'Select Date'}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
           {selectedDate && (
             <Button variant="ghost" onClick={() => setSelectedDate(undefined)}>Clear</Button>
           )}
        </div>
      </PageHeader>
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAttendance.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="font-medium">
                    {record.employeeName}
                  </TableCell>
                  <TableCell>{record.date}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(record.status)} className={record.status === 'Present' ? 'bg-green-100 text-green-800' : ''}>
                      {record.status}
                    </Badge>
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
