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
import { PlusCircle, MoreHorizontal, Star } from 'lucide-react';
import {
  performanceReviews as initialPerformanceReviews,
  PerformanceReview,
} from '@/lib/mock-data';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Card, CardContent } from '@/components/ui/card';
import { useState } from 'react';
import { useEmployeeContext } from '@/context/employee-context';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { AddReviewForm, AddReviewFormValues } from '@/components/add-review-form';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useAuth } from '@/context/auth-context';

const Rating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? 'text-yellow-400 fill-yellow-400'
            : 'text-gray-300'
        }`}
      />
    ))}
    <span className="text-sm font-medium ml-1">{rating.toFixed(1)}</span>
  </div>
);

export default function PerformancePage() {
  const { employees } = useEmployeeContext();
  const { user } = useAuth();
  const [reviews, setReviews] = useState(initialPerformanceReviews);
  const [isAddEditDialogOpen, setAddEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setViewDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedReview, setSelectedReview] = useState<PerformanceReview | null>(null);
  const isAdmin = user?.role === 'admin';

  const handleSaveReview = (reviewData: AddReviewFormValues) => {
    const employee = employees.find(e => e.id === reviewData.employeeId);
    if (!employee) return;

    if (selectedReview) {
      // Editing
      setReviews(
        reviews.map(r =>
          r.id === selectedReview.id
            ? { ...r, ...reviewData, employeeName: employee.name }
            : r
        )
      );
    } else {
      // Adding
      const newReview: PerformanceReview = {
        ...reviewData,
        id: `PR${String(Date.now()).slice(-6)}`,
        employeeName: employee.name,
        reviewDate: new Date().toISOString().split('T')[0],
      };
      setReviews([...reviews, newReview]);
    }
    setAddEditDialogOpen(false);
    setSelectedReview(null);
  };

  const openViewDialog = (review: PerformanceReview) => {
    setSelectedReview(review);
    setViewDialogOpen(true);
  };

  const openEditDialog = (review: PerformanceReview) => {
    setSelectedReview(review);
    setAddEditDialogOpen(true);
  };
  
  const openAddDialog = () => {
    setSelectedReview(null);
    setAddEditDialogOpen(true);
  };
  
  const openDeleteDialog = (review: PerformanceReview) => {
    setSelectedReview(review);
    setDeleteDialogOpen(true);
  };

  const handleDeleteReview = () => {
    if (selectedReview) {
      setReviews(reviews.filter((r) => r.id !== selectedReview.id));
      setSelectedReview(null);
      setDeleteDialogOpen(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Performance Reviews"
        description="Track and manage employee performance."
      >
        {isAdmin && (
          <Button onClick={openAddDialog}>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Review
          </Button>
        )}
      </PageHeader>
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Review Date</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Reviewer</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reviews.map((review) => (
                <TableRow key={review.id}>
                  <TableCell className="font-medium">
                    {review.employeeName}
                  </TableCell>
                  <TableCell>{review.reviewDate}</TableCell>
                  <TableCell>
                    <Rating rating={review.rating} />
                  </TableCell>
                  <TableCell>{review.reviewer}</TableCell>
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
                        <DropdownMenuItem onClick={() => openViewDialog(review)}>View Details</DropdownMenuItem>
                        {isAdmin && (
                            <>
                                <DropdownMenuItem onClick={() => openEditDialog(review)}>Edit</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-red-600" onClick={() => openDeleteDialog(review)}>Delete</DropdownMenuItem>
                            </>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={isAddEditDialogOpen} onOpenChange={setAddEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedReview ? 'Edit Review' : 'Add New Review'}</DialogTitle>
          </DialogHeader>
          <AddReviewForm onSubmit={handleSaveReview} review={selectedReview} employees={employees} />
        </DialogContent>
      </Dialog>
      
      {/* View Details Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Review Details</DialogTitle>
          </DialogHeader>
          {selectedReview && (
            <div className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="font-semibold">Employee:</span> {selectedReview.employeeName}</div>
                <div><span className="font-semibold">Reviewer:</span> {selectedReview.reviewer}</div>
                <div><span className="font-semibold">Date:</span> {selectedReview.reviewDate}</div>
                <div><span className="font-semibold">Rating:</span> <Rating rating={selectedReview.rating} /></div>
              </div>
              <div>
                <h4 className="font-semibold text-sm">Summary</h4>
                <p className="text-sm text-muted-foreground mt-1">{selectedReview.summary}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      
      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the performance review for {selectedReview?.employeeName}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSelectedReview(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteReview}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
