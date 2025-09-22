// src/app/admin/reports/page.tsx
'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Eye, Trash2, Pencil, CheckCircle, Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

// Mock data for user reports
const initialReportsData = [
  {
    id: 'rep_1',
    user: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      avatarUrl: 'https://picsum.photos/seed/1/40/40',
    },
    subject: 'Issue with Order #ORD-101',
    description: 'I received the wrong item in my order. I ordered a Vnhax Month Key but got a Redeye Week Key instead. Please resolve this issue as soon as possible. Thank you.',
    date: '2024-05-20',
    status: 'New'
  },
  {
    id: 'rep_2',
    user: {
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      avatarUrl: 'https://picsum.photos/seed/2/40/40',
    },
    subject: 'Payment failed but amount deducted',
    description: 'My payment for the Anubis Week Key failed, but the amount was deducted from my bank account. The transaction ID is TXN123456789. Please check and refund the amount.',
    date: '2024-05-19',
    status: 'In Progress'
  },
  {
    id: 'rep_3',
    user: {
      name: 'Sam Wilson',
      email: 'sam.wilson@example.com',
      avatarUrl: 'https://picsum.photos/seed/3/40/40',
    },
    subject: 'Unable to login to my account',
    description: 'I am unable to login to my account. When I try to reset my password, I do not receive any email. My registered email is sam.wilson@example.com.',
    date: '2024-05-18',
    status: 'Resolved'
  },
];

type Report = typeof initialReportsData[0];

export default function AdminReportsPage() {
    const [reports, setReports] = useState<Report[]>(initialReportsData);
    const { toast } = useToast();

    const handleStatusChange = (id: string, newStatus: 'In Progress' | 'Resolved') => {
        setReports(prevReports =>
            prevReports.map(report =>
                report.id === id ? { ...report, status: newStatus } : report
            )
        );
        toast({
            title: "Status Updated",
            description: `Report ${id} has been marked as ${newStatus}.`,
        });
    };
    
    const handleDelete = (id: string) => {
        setReports(prevReports => prevReports.filter(report => report.id !== id));
        toast({
            title: "Report Deleted",
            description: `Report ${id} has been successfully deleted.`,
            variant: "destructive"
        });
    }

    return (
        <div>
            <div className="mb-4">
                <h2 className="text-2xl font-bold tracking-tight">Reports</h2>
                <p className="text-muted-foreground">View and manage user-submitted reports.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>User Reports</CardTitle>
                    <CardDescription>A list of all submitted reports from your users.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Subject</TableHead>
                                <TableHead className="hidden md:table-cell">Date</TableHead>
                                <TableHead className="hidden sm:table-cell">Status</TableHead>
                                <TableHead>
                                    <span className="sr-only">Actions</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {reports.length > 0 ? (
                                reports.map((report) => (
                                    <TableRow key={report.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="hidden h-9 w-9 sm:flex">
                                                    <AvatarImage src={report.user.avatarUrl} alt={report.user.name} data-ai-hint="person portrait" />
                                                    <AvatarFallback>{report.user.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-medium">{report.user.name}</p>
                                                    <p className="text-xs text-muted-foreground">{report.user.email}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-medium max-w-xs truncate">{report.subject}</TableCell>
                                        <TableCell className="hidden md:table-cell">{report.date}</TableCell>
                                        <TableCell className="hidden sm:table-cell">
                                            <Badge variant={
                                                report.status === 'Resolved' ? 'default' : report.status === 'In Progress' ? 'secondary' : 'destructive'
                                            } className={
                                                report.status === 'Resolved' ? 'bg-green-100 text-green-800' : report.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                                            }>
                                                {report.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Dialog>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button aria-haspopup="true" size="icon" variant="ghost">
                                                            <MoreHorizontal className="h-4 w-4" />
                                                            <span className="sr-only">Toggle menu</span>
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                        <DialogTrigger asChild>
                                                            <DropdownMenuItem>
                                                                <Eye className="mr-2 h-4 w-4" />
                                                                View Details
                                                            </DropdownMenuItem>
                                                        </DialogTrigger>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem>
                                                            <Star className="mr-2 h-4 w-4" />
                                                            Important
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => handleStatusChange(report.id, 'In Progress')}>
                                                            <Pencil className="mr-2 h-4 w-4" />
                                                            Process
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => handleStatusChange(report.id, 'Resolved')}>
                                                            <CheckCircle className="mr-2 h-4 w-4" />
                                                            Complete
                                                        </DropdownMenuItem>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(report.id)}>
                                                            <Trash2 className="mr-2 h-4 w-4" />
                                                            Delete
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                                <DialogContent>
                                                    <DialogHeader>
                                                        <DialogTitle>{report.subject}</DialogTitle>
                                                        <DialogDescription>
                                                            Full report details from {report.user.name}.
                                                        </DialogDescription>
                                                    </DialogHeader>
                                                    <div className="py-4 space-y-4">
                                                        <div className="flex items-center gap-4">
                                                            <Avatar>
                                                                <AvatarImage src={report.user.avatarUrl} alt={report.user.name} />
                                                                <AvatarFallback>{report.user.name.charAt(0)}</AvatarFallback>
                                                            </Avatar>
                                                            <div>
                                                                <p className="font-semibold">{report.user.name}</p>
                                                                <p className="text-sm text-muted-foreground">{report.user.email}</p>
                                                            </div>
                                                        </div>
                                                        <div className="text-sm text-muted-foreground">
                                                            <p><strong>Date:</strong> {report.date}</p>
                                                            <p><strong>Status:</strong> {report.status}</p>
                                                        </div>
                                                        <div className="p-4 bg-gray-50 rounded-md border">
                                                            <h4 className="font-semibold mb-2">Description</h4>
                                                            <p className="text-sm text-gray-700">{report.description}</p>
                                                        </div>
                                                    </div>
                                                </DialogContent>
                                            </Dialog>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center">No reports found.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
