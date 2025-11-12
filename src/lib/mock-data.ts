import { PlaceHolderImages } from "./placeholder-images";

export type Employee = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  department: 'Engineering' | 'HR' | 'Marketing' | 'Sales';
  role: string;
  status: 'Active' | 'On Leave';
  hireDate: string;
  salary: number;
};

export const employees: Employee[] = [
  {
    id: 'EMP001',
    name: 'Alice Johnson',
    email: 'alice.j@synergy.com',
    avatar: PlaceHolderImages[1].imageUrl,
    department: 'Engineering',
    role: 'Senior Frontend Developer',
    status: 'Active',
    hireDate: '2021-08-15',
    salary: 95000,
  },
  {
    id: 'EMP002',
    name: 'Bob Williams',
    email: 'bob.w@synergy.com',
    avatar: PlaceHolderImages[2].imageUrl,
    department: 'Marketing',
    role: 'Marketing Manager',
    status: 'Active',
    hireDate: '2020-03-10',
    salary: 82000,
  },
  {
    id: 'EMP003',
    name: 'Charlie Brown',
    email: 'charlie.b@synergy.com',
    avatar: PlaceHolderImages[3].imageUrl,
    department: 'Sales',
    role: 'Sales Executive',
    status: 'On Leave',
    hireDate: '2022-01-20',
    salary: 72000,
  },
  {
    id: 'EMP004',
    name: 'Diana Miller',
    email: 'diana.m@synergy.com',
    avatar: PlaceHolderImages[4].imageUrl,
    department: 'HR',
    role: 'HR Generalist',
    status: 'Active',
    hireDate: '2021-11-05',
    salary: 68000,
  },
  {
    id: 'EMP005',
    name: 'Ethan Davis',
    email: 'ethan.d@synergy.com',
    avatar: PlaceHolderImages[5].imageUrl,
    department: 'Engineering',
    role: 'DevOps Engineer',
    status: 'Active',
    hireDate: '2023-05-30',
    salary: 88000,
  },
];

export type LeaveRequest = {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: 'Vacation' | 'Sick' | 'Personal';
  startDate: string;
  endDate: string;
  status: 'Pending' | 'Approved' | 'Rejected';
};

export const leaveRequests: LeaveRequest[] = [
  {
    id: 'LR001',
    employeeId: 'EMP003',
    employeeName: 'Charlie Brown',
    leaveType: 'Vacation',
    startDate: '2024-08-01',
    endDate: '2024-08-10',
    status: 'Approved',
  },
  {
    id: 'LR002',
    employeeId: 'EMP001',
    employeeName: 'Alice Johnson',
    leaveType: 'Sick',
    startDate: '2024-07-22',
    endDate: '2024-07-22',
    status: 'Approved',
  },
  {
    id: 'LR003',
    employeeId: 'EMP005',
    employeeName: 'Ethan Davis',
    leaveType: 'Personal',
    startDate: '2024-08-05',
    endDate: '2024-08-07',
    status: 'Pending',
  },
  {
    id: 'LR004',
    employeeId: 'EMP002',
    employeeName: 'Bob Williams',
    leaveType: 'Vacation',
    startDate: '2024-09-10',
    endDate: '2024-09-15',
    status: 'Pending',
  },
];

export type Attendance = {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  status: 'Present' | 'Absent' | 'Late';
};

export const attendance: Attendance[] = [
  { id: 'AT001', employeeId: 'EMP001', employeeName: 'Alice Johnson', date: '2024-07-28', status: 'Present' },
  { id: 'AT002', employeeId: 'EMP002', employeeName: 'Bob Williams', date: '2024-07-28', status: 'Present' },
  { id: 'AT003', employeeId: 'EMP003', employeeName: 'Charlie Brown', date: '2024-07-28', status: 'Absent' },
  { id: 'AT004', employeeId: 'EMP004', employeeName: 'Diana Miller', date: '2024-07-28', status: 'Late' },
  { id: 'AT005', employeeId: 'EMP005', employeeName: 'Ethan Davis', date: '2024-07-28', status: 'Present' },
];

export type PerformanceReview = {
  id: string;
  employeeId: string;
  employeeName: string;
  reviewer: string;
  reviewDate: string;
  rating: number; // Out of 5
  summary: string;
};

export const performanceReviews: PerformanceReview[] = [
  {
    id: 'PR001',
    employeeId: 'EMP001',
    employeeName: 'Alice Johnson',
    reviewer: 'HR Manager',
    reviewDate: '2024-06-30',
    rating: 4.8,
    summary: 'Exceeds expectations in all areas. A key team player.',
  },
  {
    id: 'PR002',
    employeeId: 'EMP002',
    employeeName: 'Bob Williams',
    reviewer: 'HR Manager',
    reviewDate: '2024-06-28',
    rating: 4.2,
    summary: 'Strong performance, good campaign results. Can improve on cross-team collaboration.',
  },
  {
    id: 'PR003',
    employeeId: 'EMP004',
    employeeName: 'Diana Miller',
    reviewer: 'HR Manager',
    reviewDate: '2024-06-15',
    rating: 4.5,
    summary: 'Excellent organizational skills and employee relations.',
  },
];