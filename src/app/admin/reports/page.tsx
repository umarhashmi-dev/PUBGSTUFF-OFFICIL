// src/app/admin/reports/page.tsx
'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Eye, Trash2, Pencil, CheckCircle, Star, Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabase';

type Report = {
  id: string;
  subject: string;
  description: string;
  created_at: string;
  status: 'New' | 'In Progress' | 'Resolved';
  user_id: string;
  user_full_name: string | null;
  user_avatar_url: string | null;
  user_email: string | null;
};

export default function AdminReportsPage() {
    const [reports, setReports] = useState<Report[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    const fetchReports = useCallback(async () => {
        setLoading(true);
        try {
            const { data, error } = await supabase
                .from('reports')
                .select(`
                    id,
                    subject,
                    description,
                    created_at,
                    status,
                    user_id,
                    profiles ( full_name, avatar_url ),
                    users:auth_users ( email )
                `)
                .order('created_at', { ascending: false });

            if (error) {
                throw error;
            }

            // Transform data to match the Report type
            const formattedData = data.map((report: any) => ({
                id: report.id,
                subject: report.subject,
                description: report.description,
                created_at: report.created_at,
                status: report.status,
                user_id: report.user_id,
                user_full_name: report.profiles?.full_name,
                user_avatar_url: report.profiles?.avatar_url,
                user_email: report.users?.email,
            }));

            setReports(formattedData);
        } catch (error: any) {
            console.error('Error fetching reports:', error);
            toast({
                title: "Error",
                description: "Could not fetch reports. " + error.message,
                variant: "destructive"
            });
        } finally {
            setLoading(false);
        }
    }, [toast]);


    useEffect(() => {
        fetchReports();
    }, [fetchReports]);

    const handleStatusChange = async (id: string, newStatus: 'In Progress' | 'Resolved') => {
        const { error } = await supabase
            .from('reports')
            .update({ status: newStatus })
            .eq('id', id);

        if (error) {
            toast({
                title: "Error Updating Status",
                description: error.message,
                variant: "destructive"
            });
        } else {
            setReports(prevReports =>
                prevReports.map(report =>
                    report.id === id ? { ...report, status: newStatus } : report
                )
            );
            toast({
                title: "Status Updated",
                description: `Report has been marked as ${newStatus}.`,
            });
        }
    };
    
    const handleDelete = async (id: string) => {
        const { error } = await supabase
            .from('reports')
            .delete()
            .eq('id', id);
        
        if (error) {
             toast({
                title: "Error Deleting Report",
                description: error.message,
                variant: "destructive"
            });
        } else {
            setReports(prevReports => prevReports.filter(report => report.id !== id));
            toast({
                title: "Report Deleted",
                description: `Report has been successfully deleted.`,
                variant: "destructive"
            });
        }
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
                            {loading ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center">
                                        <div className="flex justify-center items-center py-8">
                                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ) : reports.length > 0 ? (
                                reports.map((report) => {
                                    return (
                                        <TableRow key={report.id}>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <Avatar className="hidden h-9 w-9 sm:flex">
                                                        <AvatarImage src={report.user_avatar_url ?? undefined} alt={report.user_full_name ?? ''} data-ai-hint="person portrait" />
                                                        <AvatarFallback>{report.user_full_name?.charAt(0) ?? report.user_email?.charAt(0) ?? 'U'}</AvatarFallback>
                                                    </Avatar>
                                                    <div>
                                                        <p className="font-medium">{report.user_full_name ?? 'N/A'}</p>
                                                        <p className="text-xs text-muted-foreground">{report.user_email ?? 'No Email'}</p>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="font-medium max-w-xs truncate">{report.subject}</TableCell>
                                            <TableCell className="hidden md:table-cell">{new Date(report.created_at).toLocaleDateString()}</TableCell>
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
                                                                Full report details from {report.user_full_name}.
                                                            </DialogDescription>
                                                        </DialogHeader>
                                                        <div className="py-4 space-y-4">
                                                            <div className="flex items-center gap-4">
                                                                <Avatar>
                                                                    <AvatarImage src={report.user_avatar_url ?? undefined} alt={report.user_full_name ?? ''} />
                                                                    <AvatarFallback>{report.user_full_name?.charAt(0) ?? report.user_email?.charAt(0) ?? 'U'}</AvatarFallback>
                                                                </Avatar>
                                                                <div>
                                                                    <p className="font-semibold">{report.user_full_name}</p>
                                                                    <p className="text-sm text-muted-foreground">{report.user_email}</p>
                                                                </div>
                                                            </div>
                                                            <div className="text-sm text-muted-foreground">
                                                                <p><strong>Date:</strong> {new Date(report.created_at).toLocaleString()}</p>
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
                                    )
                                })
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
