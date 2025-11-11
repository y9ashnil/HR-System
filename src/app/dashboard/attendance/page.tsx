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
import { attendance as initialAttendance, Employee } from '@/lib/mock-data';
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
import { format, parseISO } from 'date-fns';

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

  const attendanceWithNames = useMemo(() => {
    const employeeMap = new Map(employees.map((e: Employee) => [e.id, e.name]));
    return initialAttendance.map(record => ({
      ...record,
      employeeName: employeeMap.get(record.employeeId) || 'Unknown Employee',
    }));
  }, [employees]);

  const filteredAttendance = useMemo(() => {
    return attendanceWithNames.filter(record => {
      const matchesSearch = record.employeeName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDate = !selectedDate || format(parseISO(record.date), 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
      return matchesSearch && matchesDate;
    });
  }, [attendanceWithNames, searchQuery, selectedDate]);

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
