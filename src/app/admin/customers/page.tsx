// src/app/admin/customers/page.tsx
'use client';
import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Eye, Edit, Trash2, File, Search, Calendar as CalendarIcon } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { useCurrency } from '@/hooks/use-currency';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format, parseISO } from 'date-fns';
import { cn } from '@/lib/utils';
import type { DateRange } from 'react-day-picker';


// Mock data representing customers with order history
const customersData = [
  {
    id: 'cus_1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatarUrl: 'https://picsum.photos/seed/1/40/40',
    registeredOn: '2023-10-26',
    orders: [
        { orderId: 'ORD-101', date: '2023-10-25', items: [{name: 'Vnhax Month Key', qty: 1}], total: 30.00, status: 'Completed' },
        { orderId: 'ORD-105', date: '2023-11-10', items: [{name: 'Redeye Week Key', qty: 2}], total: 30.00, status: 'Completed' },
    ],
  },
  {
    id: 'cus_2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    avatarUrl: 'https://picsum.photos/seed/2/40/40',
    registeredOn: '2023-11-15',
    orders: [
        { orderId: 'ORD-102', date: '2023-11-14', items: [{name: 'Anubis Week Key', qty: 1}], total: 20.00, status: 'Completed' },
    ],
  },
  {
    id: 'cus_3',
    name: 'Sam Wilson',
    email: 'sam.wilson@example.com',
    avatarUrl: 'https://picsum.photos/seed/3/40/40',
    registeredOn: '2023-12-01',
    orders: [
         { orderId: 'ORD-103', date: '2023-11-30', items: [{name: 'Vnhax Frozen Key', qty: 1}, {name: 'Redeye Frozen Key', qty: 1}], total: 10.00, status: 'Completed' },
         { orderId: 'ORD-108', date: '2023-12-15', items: [{name: 'Kernel Root Android Month Key', qty: 1}], total: 40.00, status: 'Pending' },
    ],
  },
  {
    id: 'cus_4',
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    avatarUrl: 'https://picsum.photos/seed/4/40/40',
    registeredOn: '2024-01-10',
    orders: [],
  },
];

type Order = {
    orderId: string;
    date: string;
    items: { name: string; qty: number }[];
    total: number;
    status: 'Completed' | 'Pending' | 'Cancelled';
};

type Customer = {
    id: string;
    name: string;
    email: string;
    avatarUrl: string;
    registeredOn: string;
    orders: Order[];
};

export default function AdminCustomersPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const { formatPrice } = useCurrency();
    const [dateRange, setDateRange] = React.useState<DateRange | undefined>();

    const filteredCustomers = useMemo(() => {
        let customers = customersData;

        // Filter by date range
        if (dateRange?.from) {
            customers = customers.filter(customer => {
                const registeredDate = parseISO(customer.registeredOn);
                const fromDate = dateRange.from!;
                const toDate = dateRange.to ?? fromDate; // If no 'to' date, use 'from' date for single day selection
                return registeredDate >= fromDate && registeredDate <= toDate;
            });
        }
        
        // Filter by search query
        if (searchQuery) {
            customers = customers.filter(customer =>
                customer.email.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        return customers;
    }, [searchQuery, dateRange]);

    const handleExport = () => {
        const csvContent = [
            "Name,Email,Registered On", // CSV header
            ...filteredCustomers.map(c => `${c.name},${c.email},${c.registeredOn}`)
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

    const getTotalSpent = (orders: Order[]) => {
        return orders.reduce((acc, order) => acc + order.total, 0);
    }
    
    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Customers</h2>
                    <p className="text-muted-foreground">Manage your customers and view their purchase history.</p>
                </div>
                 <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto items-center">
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                id="date"
                                variant={"outline"}
                                className={cn(
                                    "w-full sm:w-64 justify-start text-left font-normal",
                                    !dateRange && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {dateRange?.from ? (
                                    dateRange.to ? (
                                        <>
                                            {format(dateRange.from, "LLL dd, y")} -{" "}
                                            {format(dateRange.to, "LLL dd, y")}
                                        </>
                                    ) : (
                                        format(dateRange.from, "LLL dd, y")
                                    )
                                ) : (
                                    <span>Pick a date range</span>
                                )}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="end">
                            <Calendar
                                initialFocus
                                mode="range"
                                defaultMonth={dateRange?.from}
                                selected={dateRange}
                                onSelect={setDateRange}
                                numberOfMonths={2}
                            />
                        </PopoverContent>
                    </Popover>
                    <div className="relative w-full sm:w-auto">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search by email..."
                            className="w-full sm:w-64 pl-8"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Button onClick={handleExport} variant="outline" className="w-full sm:w-auto">
                        <File className="mr-2 h-4 w-4" />
                        Export
                    </Button>
                </div>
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
                            {filteredCustomers.length > 0 ? (
                                filteredCustomers.map((customer) => (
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
                                        <TableCell className="hidden sm:table-cell text-center">{customer.orders.length}</TableCell>
                                        <TableCell className="hidden sm:table-cell">{formatPrice(getTotalSpent(customer.orders))}</TableCell>
                                        <TableCell className="hidden md:table-cell">{customer.registeredOn}</TableCell>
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
                                                        <DropdownMenuSeparator />
                                                        <DialogTrigger asChild>
                                                            <DropdownMenuItem>
                                                                <Eye className="mr-2 h-4 w-4" />
                                                                View Details
                                                            </DropdownMenuItem>
                                                        </DialogTrigger>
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

                                                <DialogContent className="sm:max-w-3xl">
                                                    <DialogHeader>
                                                        <DialogTitle>Customer Details</DialogTitle>
                                                        <DialogDescription>
                                                            Viewing full details for {customer.name}.
                                                        </DialogDescription>
                                                    </DialogHeader>
                                                    <div className="grid gap-6 py-4">
                                                        <div className="flex items-center gap-4">
                                                            <Avatar className="h-16 w-16">
                                                                <AvatarImage src={customer.avatarUrl} alt={customer.name} />
                                                                <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                                                            </Avatar>
                                                            <div>
                                                                <h3 className="font-bold text-lg">{customer.name}</h3>
                                                                <p className="text-sm text-muted-foreground">{customer.email}</p>
                                                                <p className="text-xs text-muted-foreground">Registered on: {customer.registeredOn}</p>
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <h4 className="font-semibold mb-2">Purchase History</h4>
                                                            {customer.orders.length > 0 ? (
                                                                <Table>
                                                                    <TableHeader>
                                                                        <TableRow>
                                                                            <TableHead>Order ID</TableHead>
                                                                            <TableHead>Date</TableHead>
                                                                            <TableHead>Items</TableHead>
                                                                            <TableHead>Status</TableHead>
                                                                            <TableHead className="text-right">Total</TableHead>
                                                                        </TableRow>
                                                                    </TableHeader>
                                                                    <TableBody>
                                                                        {customer.orders.map(order => (
                                                                            <TableRow key={order.orderId}>
                                                                                <TableCell>{order.orderId}</TableCell>
                                                                                <TableCell>{order.date}</TableCell>
                                                                                <TableCell>{order.items.map(i => `${i.name} (x${i.qty})`).join(', ')}</TableCell>
                                                                                <TableCell>
                                                                                    <Badge variant={order.status === 'Completed' ? 'default' : 'secondary'}
                                                                                        className={order.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                                                                                        {order.status}
                                                                                    </Badge>
                                                                                </TableCell>
                                                                                <TableCell className="text-right">{formatPrice(order.total)}</TableCell>
                                                                            </TableRow>
                                                                        ))}
                                                                    </TableBody>
                                                                </Table>
                                                            ) : (
                                                                <p className="text-sm text-muted-foreground text-center py-4">No purchase history found.</p>
                                                            )}
                                                        </div>
                                                    </div>
                                                </DialogContent>
                                            </Dialog>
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
