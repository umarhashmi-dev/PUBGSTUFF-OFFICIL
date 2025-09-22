// src/app/admin/customers/page.tsx
'use client';
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Eye, Edit, Trash2, File } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

// Mock data representing customers
const customers = [
  {
    id: 'cus_1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatarUrl: 'https://picsum.photos/seed/1/40/40',
    registeredOn: '2023-10-26',
    totalOrders: 5,
    totalSpent: 150.75,
  },
  {
    id: 'cus_2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    avatarUrl: 'https://picsum.photos/seed/2/40/40',
    registeredOn: '2023-11-15',
    totalOrders: 2,
    totalSpent: 45.50,
  },
  {
    id: 'cus_3',
    name: 'Sam Wilson',
    email: 'sam.wilson@example.com',
    avatarUrl: 'https://picsum.photos/seed/3/40/40',
    registeredOn: '2023-12-01',
    totalOrders: 8,
    totalSpent: 320.00,
  },
  {
    id: 'cus_4',
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    avatarUrl: 'https://picsum.photos/seed/4/40/40',
    registeredOn: '2024-01-10',
    totalOrders: 1,
    totalSpent: 15.00,
  },
];

export default function AdminCustomersPage() {

    const handleExport = () => {
        const csvContent = [
            "Name,Email,Registered On", // CSV header
            ...customers.map(c => `${c.name},${c.email},${c.registeredOn}`)
        ].join("\n");

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute("href", url);
            link.setAttribute("download", "customers.csv");
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };


    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Customers</h2>
                    <p className="text-muted-foreground">Manage your customers and view their purchase history.</p>
                </div>
                <Button onClick={handleExport} variant="outline">
                    <File className="mr-2 h-4 w-4" />
                    Export Emails
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Customer List</CardTitle>
                    <CardDescription>A list of all registered users in your store.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Customer</TableHead>
                                <TableHead className="hidden sm:table-cell">Total Orders</TableHead>
                                <TableHead className="hidden sm:table-cell">Total Spent</TableHead>
                                <TableHead className="hidden md:table-cell">Registered On</TableHead>
                                <TableHead>
                                    <span className="sr-only">Actions</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {customers.length > 0 ? (
                                customers.map((customer) => (
                                    <TableRow key={customer.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-4">
                                                <Avatar className="hidden h-9 w-9 sm:flex">
                                                    <AvatarImage src={customer.avatarUrl} alt={customer.name} data-ai-hint="person portrait" />
                                                    <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div className="grid gap-1">
                                                    <p className="text-sm font-medium leading-none">{customer.name}</p>
                                                    <p className="text-sm text-muted-foreground">{customer.email}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="hidden sm:table-cell text-center">{customer.totalOrders}</TableCell>
                                        <TableCell className="hidden sm:table-cell">${customer.totalSpent.toFixed(2)}</TableCell>
                                        <TableCell className="hidden md:table-cell">{customer.registeredOn}</TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button aria-haspopup="true" size="icon" variant="ghost">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                        <span className="sr-only">Toggle menu</span>
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem>
                                                        <Eye className="mr-2 h-4 w-4" />
                                                        View Details
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem>
                                                        <Edit className="mr-2 h-4 w-4" />
                                                        Edit
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem className="text-red-600">
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        Delete
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center">No customers found.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}