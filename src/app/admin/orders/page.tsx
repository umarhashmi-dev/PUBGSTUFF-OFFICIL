// src/app/admin/orders/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { supabase } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import { useCurrency } from '@/hooks/use-currency';
import { format } from 'date-fns';
import { Loader2 } from 'lucide-react';

type Order = {
  id: string;
  order_number: string;
  customer_name: string;
  status: string;
  created_at: string;
  amount: number;
};

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    const { formatPrice } = useCurrency();

    useEffect(() => {
        const fetchOrders = async () => {
            setLoading(true);
            const { data, error } = await supabase
                .from('orders')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) {
                toast({ title: "Error fetching orders", description: error.message, variant: "destructive" });
            } else {
                setOrders(data);
            }
            setLoading(false);
        };

        fetchOrders();
    }, [toast]);

    return (
        <div>
            <div className="mb-4">
                <h2 className="text-2xl font-bold tracking-tight">Orders</h2>
                <p className="text-muted-foreground">Manage your customer orders here.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Order History</CardTitle>
                    <CardDescription>A list of all orders.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Order ID</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loading ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center py-10">
                                        <Loader2 className="mx-auto h-8 w-8 animate-spin text-muted-foreground" />
                                    </TableCell>
                                </TableRow>
                            ) : orders.length > 0 ? (
                                orders.map(order => (
                                    <TableRow key={order.id}>
                                        <TableCell className="font-medium">{order.order_number}</TableCell>
                                        <TableCell>{order.customer_name}</TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={order.status === 'COMPLETED' ? 'default' : 'secondary'}
                                                className={order.status === 'COMPLETED' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                                            >
                                                {order.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>{format(new Date(order.created_at), "dd LLL, yyyy")}</TableCell>
                                        <TableCell className="text-right">{formatPrice(order.amount)}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center">No orders found.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
