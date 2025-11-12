'use client';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
import { Users, UserMinus, FileText } from 'lucide-react';
import { useEmployeeContext } from '@/context/employee-context';
import { useLeaveRequestContext } from '@/context/leave-request-context';
import { useEffect, useState } from 'react';

const generateChartData = () => [
  { name: 'Mon', total: Math.floor(Math.random() * 50) + 20 },
  { name: 'Tue', total: Math.floor(Math.random() * 50) + 20 },
  { name: 'Wed', total: Math.floor(Math.random() * 50) + 20 },
  { name: 'Thu', total: Math.floor(Math.random() * 50) + 20 },
  { name: 'Fri', total: Math.floor(Math.random() * 50) + 20 },
  { name: 'Sat', total: Math.floor(Math.random() * 10) },
  { name: 'Sun', total: Math.floor(Math.random() * 5) },
];


export default function DashboardPage() {
  const { employees } = useEmployeeContext();
  const { leaveRequests } = useLeaveRequestContext();
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    setChartData(generateChartData());
  }, []);
  
  const totalEmployees = employees.length;
  const onLeave = employees.filter((e) => e.status === 'On Leave').length;
  const pendingRequests = leaveRequests.filter((lr) => lr.status === 'Pending').length;

  return (
    <>
      <PageHeader title="Dashboard" description="Overview of your HR metrics." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Employees
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEmployees}</div>
            <p className="text-xs text-muted-foreground">
              +2 since last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Leave</CardTitle>
            <UserMinus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{onLeave}</div>
            <p className="text-xs text-muted-foreground">
              Employees currently on leave
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingRequests}</div>
            <p className="text-xs text-muted-foreground">
              Leave requests needing approval
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mt-8">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Attendance This Week</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={chartData}>
                <XAxis
                  dataKey="name"
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}`}
                />
                <Tooltip
                  cursor={{ fill: 'hsl(var(--background))' }}
                  contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))' }}
                />
                <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Leave Requests</CardTitle>
            <CardDescription>
              {pendingRequests} pending requests.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Dates</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leaveRequests.slice(0, 5).map((request) => (
                    <TableRow key={request.id}>
                      <TableCell>
                        <div className="font-medium">{request.employeeName}</div>
                        <div className="text-sm text-muted-foreground">{employees.find(e => e.id === request.employeeId)?.department}</div>
                      </TableCell>
                      <TableCell>
                        {request.startDate} - {request.endDate}
                      </TableCell>
                      <TableCell>
                         <Badge variant={request.status === 'Pending' ? 'secondary' : request.status === 'Approved' ? 'default' : 'destructive'} className={request.status === 'Approved' ? 'bg-green-100 text-green-800' : ''}>{request.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
