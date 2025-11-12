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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Employee, PerformanceReview } from '@/lib/mock-data';
import { useEffect } from 'react';
import { Textarea } from './ui/textarea';
import { Slider } from './ui/slider';
import { useAuth } from '@/context/auth-context';

const formSchema = z.object({
  employeeId: z.string().min(1, { message: 'Employee is required.' }),
  reviewer: z.string().min(1, { message: 'Reviewer is required.' }),
  rating: z.coerce.number().min(0).max(5),
  summary: z.string().min(10, { message: 'Summary must be at least 10 characters.' }),
});

export type AddReviewFormValues = z.infer<typeof formSchema>;

interface AddReviewFormProps {
  onSubmit: (data: AddReviewFormValues) => void;
  review?: PerformanceReview | null;
  employees: Employee[];
}

export function AddReviewForm({ onSubmit, review, employees }: AddReviewFormProps) {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const form = useForm<AddReviewFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: review || {
      employeeId: '',
      reviewer: 'HR Manager',
      rating: 3,
      summary: '',
    },
  });

  useEffect(() => {
    if (review) {
      form.reset(review);
    } else {
      form.reset({
        employeeId: '',
        reviewer: 'HR Manager',
        rating: 3,
        summary: '',
      });
    }
  }, [review, form]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="employeeId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Employee</FormLabel>
              <Select onValueChange={field.onChange} value={field.value} disabled={!!review}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an employee" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {employees.map(employee => (
                    <SelectItem key={employee.id} value={employee.id}>{employee.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="reviewer"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Reviewer</FormLabel>
              <FormControl>
                <Input placeholder="e.g., HR Manager" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="rating"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Rating: {field.value.toFixed(1)} / 5.0</FormLabel>
              <FormControl>
                <Slider
                  defaultValue={[field.value]}
                  max={5}
                  step={0.1}
                  onValueChange={(value) => field.onChange(value[0])}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="summary"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Summary</FormLabel>
              <FormControl>
                <Textarea placeholder="Write a summary of the performance review..." {...field} rows={5} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={!isAdmin}>
          {review ? 'Save Changes' : 'Submit Review'}
        </Button>
      </form>
    </Form>
  );
}
