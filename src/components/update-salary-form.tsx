'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Employee } from '@/lib/mock-data';
import { useEffect } from 'react';
import { useAuth } from '@/context/auth-context';

const formSchema = z.object({
  newSalary: z.coerce.number().min(0, { message: 'Salary must be a positive number.' }),
});

export type UpdateSalaryFormValues = z.infer<typeof formSchema>;

interface UpdateSalaryFormProps {
  onSubmit: (data: UpdateSalaryFormValues) => void;
  employee: Employee;
}

export function UpdateSalaryForm({ onSubmit, employee }: UpdateSalaryFormProps) {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  
  const form = useForm<UpdateSalaryFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      newSalary: employee.salary,
    },
  });

  useEffect(() => {
    form.reset({ newSalary: employee.salary });
  }, [employee, form]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-1">
            <p className="text-sm">Current Salary: <span className="font-semibold">${employee.salary.toLocaleString()}</span></p>
        </div>
        <FormField
          control={form.control}
          name="newSalary"
          render={({ field }) => (
            <FormItem>
              <FormLabel>New Salary (Annual)</FormLabel>
              <FormControl>
                <Input type="number" placeholder="e.g., 85000" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={!isAdmin}>
          Save New Salary
        </Button>
      </form>
    </Form>
  );
}
